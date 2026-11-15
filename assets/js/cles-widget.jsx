import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";

// Clés de détermination libres de champis.net, à parcourir choix après choix
// comme dans l'onglet Clés de l'application Champis : code court
// [champis-cles] (cles.jsx, qui ajoute aussi cles.css à la page) et aperçu
// du bloc « Clés de détermination champis.net » dans l'éditeur (src/cles,
// qui charge cles.css dans l'éditeur par block.json).
//
// Les clés libres sont celles que l'application emporte : les fichiers
// Mycoclé .cle lisibles du forum, sans les clés codées ni les PDF. Leur
// source, Mycoclé de G. Fannechère, est citée sous la liste et sous chaque
// clé, avec le même lien que champis.net/keys.
//
// Deux requêtes à champis.net (Champis\Keys\Http\Controller côté
// champis-flarum) :
// - /api/champis-keys : la liste, sans les étapes (quelque 11 Ko
//   compressés pour 576 clés) - id, title, author, language ;
// - /api/champis-keys/{id} : une clé, quand on l'ouvre - la même chose
//   avec content : title, startSection et sections, chacune avec son titre
//   et ses étapes (steps, par numéro : la liste de ses choix - letter,
//   text, note, target {type, value, external}).
//
// La clé ouverte remplace la liste. Sur le site, son numéro est dans
// l'adresse (#cle-N) : le bouton Précédent du navigateur revient à la
// liste, et l'adresse ouvre directement la clé.

// Clés affichées d'abord, puis à chaque clic sur « Afficher plus ».
const PAGE_SIZE = 20;

// Le lien de champis.net/keys et de l'application pour « Mycoclé, G.
// Fannechère ».
const MYCOCLE_URL = "http://mycolim.free.fr/DOC_SML/mycoCLE/Charg_Mycocle.htm";

const HASH = /^#cle-(\d+)$/;

// Comme le site et l'application (languages.ts de champis-keys) : les
// langues les plus courantes d'abord, puis les autres dans l'ordre
// alphabétique.
const PINNED_LANGUAGES = ["Français", "Anglais", "Allemand", "Italien", "Espagnol"];

function apiBase() {
    return (window.champisClesConfig && window.champisClesConfig.apiBase) || "https://champis.net";
}

// Recherche insensible à la casse et aux accents : « cepe » trouve « Cèpe ».
function normalize(text) {
    return (text ?? "").toString().normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

const collator = new Intl.Collator("fr", { numeric: true, sensitivity: "base" });

function plural(count, one, many) {
    return `${count} ${count > 1 ? many : one}`;
}

// La liste, demandée une fois par page : le bloc et son aperçu dans
// l'éditeur la partagent. Redemandée après une erreur.
let keysRequest = null;

export function loadKeys() {
    if (!keysRequest) {
        keysRequest = fetch(`${apiBase()}/api/champis-keys`)
            .then((res) => {
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                return res.json();
            })
            .then((json) => [...(json.data ?? [])].sort((a, b) => collator.compare(a.title, b.title)))
            .catch((error) => {
                keysRequest = null;
                throw error;
            });
    }
    return keysRequest;
}

// Les clés, avec leur état : loading | ready | error.
export function useKeys() {
    const [keys, setKeys] = useState([]);
    const [status, setStatus] = useState("loading");

    const load = useCallback(() => {
        let current = true;
        setStatus("loading");
        loadKeys()
            .then((list) => {
                if (!current) return;
                setKeys(list);
                setStatus("ready");
            })
            .catch(() => current && setStatus("error"));
        return () => {
            current = false;
        };
    }, []);

    useEffect(() => load(), [load]);

    return { keys, status, reload: load };
}

// Les langues des clés, chacune avec son nombre de clés, dans l'ordre du
// menu.
export function languagesOf(keys) {
    const counts = new Map();
    for (const key of keys) {
        if (key.language) counts.set(key.language, (counts.get(key.language) ?? 0) + 1);
    }
    const rank = (language) => {
        const index = PINNED_LANGUAGES.indexOf(language);
        return index === -1 ? PINNED_LANGUAGES.length : index;
    };
    return [...counts.entries()]
        .map(([language, count]) => ({ language, count }))
        .sort((a, b) => rank(a.language) - rank(b.language) || collator.compare(a.language, b.language));
}

// Icônes (Material Symbols), en ligne : pas de police d'icônes à charger.
const ICONS = {
    back: "M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z",
    restart: "M12 5V1L7 6l5 5V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z",
    next: "M12.6 12 8 7.4 9.4 6l6 6-6 6L8 16.6z",
    more: "M12 15.4l-6-6L7.4 8l4.6 4.6L16.6 8 18 9.4z",
    flag: "M14.4 6 14 4H5v17h2v-7h5.6l.4 2h7V6z",
    external: "M19 19H5V5h7V3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z",
};

function Icon({ name }) {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d={ICONS[name]} />
        </svg>
    );
}

function Source() {
    return (
        <>
            Source&nbsp;:{" "}
            <a href={MYCOCLE_URL} target="_blank" rel="noopener noreferrer">
                Mycoclé, G. Fannechère
            </a>
        </>
    );
}

function Skeleton({ label }) {
    return (
        <div className="champis-cles-skeleton" aria-busy="true" aria-label={label}>
            {[0, 1, 2, 3, 4, 5].map((i) => (
                <span key={i} />
            ))}
        </div>
    );
}

// Les auteurs de clés séparent leurs paragraphes par « /// ».
function paragraphs(text) {
    const parts = (text ?? "")
        .split("///")
        .map((part) => part.trim())
        .filter(Boolean);
    return parts.length ? parts : [text ?? ""];
}

// Un lien ouvrable : une adresse internet. Les clés .cle nomment parfois un
// fichier qui les accompagnait, absent ici.
function isWebLink(target) {
    return target.type === "link" && target.external && /^https?:\/\//i.test(target.value ?? "");
}

function leads(target) {
    return target.type === "step" || target.type === "section";
}

// Un choix vu dans le parcours : sa première ligne.
function firstLine(choice) {
    return paragraphs(choice.text)[0];
}

export function Cles({ language = "", routing = true }) {
    const { keys, status, reload } = useKeys();
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState(language);
    const [shownCount, setShownCount] = useState(PAGE_SIZE);
    // Le réglage changé dans l'éditeur (aperçu du bloc).
    useEffect(() => setFilter(language), [language]);

    const [openId, setOpenId] = useState(() => {
        const match = routing && window.location.hash.match(HASH);
        return match ? Number(match[1]) : null;
    });
    // Ouverte depuis la liste (une entrée de l'historique à retirer en
    // revenant), plutôt qu'arrivée par une adresse en #cle-N.
    const openedHere = useRef(false);
    const rootRef = useRef(null);

    useEffect(() => {
        if (!routing) return undefined;
        const onHashChange = () => {
            const match = window.location.hash.match(HASH);
            setOpenId(match ? Number(match[1]) : null);
        };
        window.addEventListener("hashchange", onHashChange);
        return () => window.removeEventListener("hashchange", onHashChange);
    }, [routing]);

    // Le haut du widget à l'écran quand la clé s'ouvre ou change d'étape, si
    // la page l'avait fait défiler plus bas.
    const toTop = useCallback(() => {
        const root = rootRef.current;
        if (root && root.getBoundingClientRect().top < 0) root.scrollIntoView({ block: "start" });
    }, []);

    // Pas au chargement de la page : seulement quand une clé s'ouvre ou se
    // ferme.
    const mounted = useRef(false);
    useEffect(() => {
        if (mounted.current) toTop();
        mounted.current = true;
    }, [openId, toTop]);

    const open = (event, id) => {
        openedHere.current = true;
        // Sur le site, le lien #cle-N fait le reste (hashchange).
        if (!routing) {
            event.preventDefault();
            setOpenId(id);
        }
    };

    const close = () => {
        if (!routing) {
            setOpenId(null);
        } else if (openedHere.current) {
            openedHere.current = false;
            window.history.back();
        } else {
            window.history.pushState(null, "", window.location.pathname + window.location.search);
            setOpenId(null);
        }
    };

    const languages = useMemo(() => languagesOf(keys), [keys]);

    // Cherchée dans le titre, l'auteur et la langue, dans la langue choisie.
    const list = useMemo(() => {
        const terms = normalize(search).split(/\s+/).filter(Boolean);
        return keys.filter((key) => {
            if (filter && key.language !== filter) return false;
            const text = normalize(`${key.title} ${key.author ?? ""} ${key.language ?? ""}`);
            return terms.every((term) => text.includes(term));
        });
    }, [keys, search, filter]);

    if (openId !== null) {
        return (
            <div className="champis-cles-root" ref={rootRef}>
                <KeyView key={openId} id={openId} onClose={close} onStep={toTop} />
            </div>
        );
    }

    if (status === "loading") {
        return (
            <div className="champis-cles-root" ref={rootRef}>
                <Skeleton label="Chargement des clés" />
            </div>
        );
    }

    if (status === "error") {
        return (
            <div className="champis-cles-root" ref={rootRef}>
                <p>Les clés de détermination n'ont pas pu être chargées depuis champis.net.</p>
                <button type="button" className="champis-cles-button" onClick={reload}>
                    Réessayer
                </button>
            </div>
        );
    }

    const shown = list.slice(0, shownCount);
    const filtered = list.length !== keys.length;

    return (
        <div className="champis-cles-root" ref={rootRef}>
            <div className="champis-cles-toolbar">
                <input
                    type="search"
                    aria-label="Chercher une clé"
                    placeholder="Chercher par titre ou auteur…"
                    value={search}
                    onChange={(e) => {
                        setSearch(e.target.value);
                        setShownCount(PAGE_SIZE);
                    }}
                />
                <select
                    aria-label="Langue des clés"
                    value={filter}
                    onChange={(e) => {
                        setFilter(e.target.value);
                        setShownCount(PAGE_SIZE);
                    }}
                >
                    <option value="">Toutes les langues</option>
                    {/* Une langue réglée dans le bloc ou le code court, même
                        si aucune clé ne l'a. */}
                    {filter && !languages.some((item) => item.language === filter) && <option value={filter}>{filter} (0)</option>}
                    {languages.map(({ language: name, count }) => (
                        <option key={name} value={name}>
                            {name} ({count})
                        </option>
                    ))}
                </select>
            </div>

            <p className="champis-cles-summary" aria-live="polite">
                {filtered ? `${plural(list.length, "clé", "clés")} sur ${keys.length}` : plural(keys.length, "clé", "clés")} · <Source />
            </p>

            {list.length === 0 ? (
                <p>Aucune clé ne correspond à cette recherche.</p>
            ) : (
                <ul className="champis-cles-list">
                    {shown.map((key) => {
                        const details = [key.author, key.language].filter(Boolean).join(" · ");
                        return (
                            <li key={key.id}>
                                <a href={`#cle-${key.id}`} onClick={(event) => open(event, key.id)}>
                                    <span className="champis-cles-list-text">
                                        <span className="champis-cles-list-title">{key.title}</span>
                                        {details && <span className="champis-cles-muted">{details}</span>}
                                    </span>
                                    <Icon name="next" />
                                </a>
                            </li>
                        );
                    })}
                </ul>
            )}

            {shown.length < list.length && (
                <div className="champis-cles-more">
                    <span>
                        {shown.length} sur {list.length}
                    </span>
                    <button type="button" className="champis-cles-button" onClick={() => setShownCount((count) => count + PAGE_SIZE)}>
                        <Icon name="more" />
                        Afficher plus
                    </button>
                </div>
            )}
        </div>
    );
}

// Les clés déjà ouvertes sur la page : revenir à une clé ne la redemande pas.
const keyCache = new Map();

function start(key) {
    return key ? { section: key.content.startSection, step: "1" } : null;
}

// Une clé, de sa première étape à un résultat. Une autre clé est un autre
// KeyView (key={openId} dans Cles).
function KeyView({ id, onClose, onStep }) {
    const [key, setKey] = useState(() => keyCache.get(id) ?? null);
    // loading | ready | notFound | error
    const [status, setStatus] = useState(() => (keyCache.has(id) ? "ready" : "loading"));
    // Où on en est : { section, step }.
    const [position, setPosition] = useState(() => start(keyCache.get(id)));
    // Les choix faits jusqu'ici, du premier au dernier : { position, choice }.
    const [made, setMade] = useState([]);
    const [missing, setMissing] = useState(false);
    const stepRef = useRef(null);

    const load = useCallback(() => {
        if (keyCache.has(id)) return undefined;
        let current = true;
        setStatus("loading");
        fetch(`${apiBase()}/api/champis-keys/${id}`)
            .then((res) => {
                // 404 : pas une clé libre de champis.net.
                if (res.status === 404) return null;
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                return res.json();
            })
            .then((json) => {
                if (!current) return;
                if (!json || !json.data) {
                    setStatus("notFound");
                    return;
                }
                keyCache.set(id, json.data);
                setKey(json.data);
                setPosition(start(json.data));
                setStatus("ready");
            })
            .catch(() => current && setStatus("error"));
        return () => {
            current = false;
        };
    }, [id]);

    useEffect(() => load(), [load]);

    const moveTo = (next, newMade) => {
        setPosition(next);
        setMade(newMade);
        setMissing(false);
        // Le lecteur d'écran et le clavier repartent du haut de l'étape.
        stepRef.current?.focus({ preventScroll: true });
        onStep();
    };

    const choose = (choice) => {
        const { target } = choice;
        const next = target.type === "section" ? { section: target.value, step: "1" } : { section: position.section, step: target.value };
        // Quelques clés renvoient à une étape qui n'existe pas.
        if (!key.content.sections[next.section]?.steps?.[next.step]) {
            setMissing(true);
            return;
        }
        moveTo(next, [...made, { position, choice }]);
    };

    const backTo = (index) => moveTo(made[index].position, made.slice(0, index));

    const back = (
        <button type="button" className="champis-cles-link" onClick={onClose}>
            <Icon name="back" />
            Toutes les clés
        </button>
    );

    if (status === "loading") {
        return (
            <>
                {back}
                <Skeleton label="Chargement de la clé" />
            </>
        );
    }

    if (status === "notFound" || status === "error") {
        return (
            <>
                {back}
                <p>
                    {status === "notFound"
                        ? "Cette clé n'existe pas ou n'est pas en accès libre sur champis.net."
                        : "Cette clé n'a pas pu être chargée depuis champis.net."}
                </p>
                {status === "error" && (
                    <button type="button" className="champis-cles-button" onClick={load}>
                        Réessayer
                    </button>
                )}
            </>
        );
    }

    const { content } = key;
    const section = content.sections[position.section];
    const choices = section?.steps?.[position.step] ?? [];
    const details = [key.author, key.language].filter(Boolean).join(" · ");
    const sectionTitle = position.step === "1" ? section?.title : null;

    return (
        <>
            {back}
            <h3 className="champis-cles-title">{key.title}</h3>
            <p className="champis-cles-muted champis-cles-details">
                {details && `${details} · `}
                <a href={`${apiBase()}/d/${key.id}`} target="_blank" rel="noopener noreferrer">
                    Voir sur champis.net
                </a>
            </p>
            {made.length === 0 && content.title && content.title !== key.title && <p className="champis-cles-muted">{content.title}</p>}

            {made.length > 0 && (
                <div className="champis-cles-nav">
                    <button type="button" className="champis-cles-button" onClick={() => backTo(made.length - 1)}>
                        <Icon name="back" />
                        Retour
                    </button>
                    <button type="button" className="champis-cles-button" onClick={() => backTo(0)}>
                        <Icon name="restart" />
                        Recommencer
                    </button>
                    <details className="champis-cles-path">
                        <summary>{plural(made.length, "choix fait", "choix faits")}</summary>
                        <ol>
                            {made.map((step, index) => (
                                <li key={index}>
                                    <button type="button" className="champis-cles-link" onClick={() => backTo(index)}>
                                        {firstLine(step.choice)}
                                    </button>
                                </li>
                            ))}
                        </ol>
                    </details>
                </div>
            )}

            <div className="champis-cles-step" ref={stepRef} tabIndex={-1}>
                {sectionTitle && <p className="champis-cles-section">{sectionTitle}</p>}
                <ul className="champis-cles-choices">
                    {choices.map((choice, index) => (
                        <li key={`${position.section}-${position.step}-${index}`}>
                            <Choice choice={choice} onChoose={() => choose(choice)} />
                        </li>
                    ))}
                </ul>
                {missing && (
                    <p className="champis-cles-missing" role="alert">
                        Cette étape manque dans la clé d'origine.
                    </p>
                )}
                {choices.some((choice) => choice.target.type === "conclusion") && (
                    <p className="champis-cles-muted">Un résultat à vérifier : ne consommez jamais un champignon sur cette seule base.</p>
                )}
            </div>

            <p className="champis-cles-muted champis-cles-source">
                <Source />
            </p>
        </>
    );
}

function Choice({ choice, onChoose }) {
    const { target } = choice;
    const texts = paragraphs(choice.text);

    const body = (
        <span className="champis-cles-choice-text">
            {texts.map((text, index) => (
                <span key={index} className="champis-cles-paragraph">
                    {index === 0 && choice.letter && <strong>{choice.letter}. </strong>}
                    {text}
                </span>
            ))}
            {choice.note &&
                paragraphs(choice.note).map((note, index) => (
                    <span key={`note-${index}`} className="champis-cles-paragraph champis-cles-muted">
                        {note}
                    </span>
                ))}
            {target.type === "conclusion" && target.value && (
                <span className="champis-cles-result">
                    <Icon name="flag" />
                    {target.value}
                </span>
            )}
        </span>
    );

    if (leads(target)) {
        return (
            <button type="button" className="champis-cles-choice" onClick={onChoose}>
                {body}
                <Icon name="next" />
            </button>
        );
    }

    return (
        <div className="champis-cles-choice champis-cles-choice--end">
            {body}
            {isWebLink(target) && (
                <a href={target.value} target="_blank" rel="noopener noreferrer" className="champis-cles-open-link">
                    <Icon name="external" />
                    Ouvrir le lien
                </a>
            )}
        </div>
    );
}
