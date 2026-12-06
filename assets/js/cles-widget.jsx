import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { __, _n, sprintf } from "@wordpress/i18n";

// Clés de détermination Mycoclé (G. Fannechère), à parcourir choix après
// choix comme dans l'onglet Clés de l'application Champis : code court
// [champis-cles] (cles.jsx, qui ajoute aussi cles.css à la page) et aperçu
// du bloc « Clés de détermination champis.net » dans l'éditeur (src/cles,
// qui charge cles.css dans l'éditeur par block.json).
//
// Les clés viennent de l'API des clés Mycoclé (api.mycolim.fr, catalogue du
// dépôt github.com/Mycocle/cles), que champis-net.php donne dans
// window.champisClesConfig.apiBase. Trois requêtes :
// - /keys?format=source&properties[]=… : la liste des clés à parcourir,
//   réduite aux champs affichés (une vingtaine de Ko compressés) ;
// - /keys/{id} : une clé quand on l'ouvre (titre, auteurs, langue, fichier) ;
// - /keys/{id}/content : ses étapes (sections, et pour chacune ses étapes
//   par numéro : la liste de leurs choix - letter, text, note, target
//   {type, value, external, key, url}).
// Les adresses que l'API donne (fichier, figures, autres clés) sont
// relatives à son origine : apiUrl() les complète.
//
// La clé ouverte remplace la liste. Sur le site, son identifiant est dans
// l'adresse (#cle-aleuria-haffner-1993) : le bouton Précédent du navigateur
// revient à la clé ou à la liste d'avant, et l'adresse ouvre directement la
// clé.

// Clés affichées d'abord, puis à chaque clic sur « Afficher plus ».
const PAGE_SIZE = 20;

// La page de Mycoclé, le logiciel de G. Fannechère, pour « Source ».
const MYCOCLE_URL = "https://mycolim.fr/logiciels/mycocle/";

const HASH = /^#cle-([a-z0-9]+(?:-[a-z0-9]+)*)$/;

// Les champs de la liste : ce qu'elle affiche, et ce qui s'y cherche.
const LIST_FIELDS = ["id", "title", "authors", "year", "language", "languageName"];

// Comme le site et l'application : les langues les plus courantes d'abord,
// puis les autres dans l'ordre alphabétique.
const PINNED_LANGUAGES = ["Français", "Anglais", "Allemand", "Italien", "Espagnol"];

const IMAGE = /\.(jpe?g|png|gif|webp|svg)$/i;

function apiBase() {
    return (window.champisClesConfig && window.champisClesConfig.apiBase) || "https://api.mycolim.fr";
}

// Une adresse de l'API ("/keys/…") ou une adresse internet complète.
export function apiUrl(path) {
    return new URL(path, apiBase().replace(/\/*$/, "/")).href;
}

// Le JSON d'une adresse de l'API ; null pour une 404.
function getJson(path) {
    return fetch(apiUrl(path), { headers: { Accept: "application/json" } }).then((res) => {
        if (res.status === 404) return null;
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
    });
}

// Recherche insensible à la casse et aux accents : « cepe » trouve « Cèpe ».
function normalize(text) {
    return (text ?? "").toString().normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

// Le tri suit la langue du site (<html lang="fr-FR">).
const collator = new Intl.Collator((document.documentElement.lang || "fr").toLowerCase(), { numeric: true, sensitivity: "base" });

// Auteurs et année : « Antonín, Noordeloos, 2010 ».
function credits(key) {
    return [...(key.authors ?? []), key.year].filter(Boolean).join(", ");
}

// Une clé de la liste : language est le nom affiché (« Français »), code son
// code (« fr ») - le réglage du bloc ou du code court peut donner l'un ou
// l'autre.
function summary(key) {
    return {
        id: key.id,
        title: key.title,
        credits: credits(key),
        language: key.languageName ?? null,
        code: key.language ?? null,
    };
}

// La liste, demandée une fois par page : le bloc et son aperçu dans
// l'éditeur la partagent. Redemandée après une erreur.
let keysRequest = null;

export function loadKeys() {
    if (!keysRequest) {
        const query = ["format=source", "itemsPerPage=2000", ...LIST_FIELDS.map((field) => `properties[]=${field}`)].join("&");
        keysRequest = getJson(`/keys?${query}`)
            .then((list) => (list ?? []).map(summary).sort((a, b) => collator.compare(a.title, b.title)))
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

// La langue réglée, en nom affiché : « fr » devient « Français ».
function languageName(keys, language) {
    const key = language && keys.find((item) => item.code === language);
    return key ? key.language : language;
}

// Icônes (Material Symbols), en ligne : pas de police d'icônes à charger.
const ICONS = {
    back: "M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z",
    restart: "M12 5V1L7 6l5 5V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z",
    next: "M12.6 12 8 7.4 9.4 6l6 6-6 6L8 16.6z",
    more: "M12 15.4l-6-6L7.4 8l4.6 4.6L16.6 8 18 9.4z",
    flag: "M14.4 6 14 4H5v17h2v-7h5.6l.4 2h7V6z",
    external: "M19 19H5V5h7V3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z",
    download: "M5 20h14v-2H5v2zM19 9h-4V3H9v6H5l7 7 7-7z",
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
            {__("Source:", "champis-net")}{" "}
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

function leads(target) {
    return target.type === "step" || target.type === "section";
}

// Où mène un lien (target.type "link") : une autre clé (key), une figure ou
// un autre fichier joint servis par l'API, ou une adresse internet. Null
// quand le fichier qu'il nomme manque au dépôt des clés.
function linkOf(target) {
    if (target.type !== "link") return null;
    if (target.key) return { kind: "key", id: target.key };
    if (!target.url) return null;
    if (target.external) return /^https?:\/\//i.test(target.url) ? { kind: "web", href: target.url } : null;
    return { kind: IMAGE.test(target.url) ? "image" : "file", href: apiUrl(target.url) };
}

// Un choix vu dans le parcours : sa première ligne.
function firstLine(choice) {
    return paragraphs(choice.text)[0];
}

// L'identifiant de la clé dans l'adresse (#cle-…), ou null.
function hashId() {
    const match = window.location.hash.match(HASH);
    return match ? match[1] : null;
}

// Combien de clés ce widget a ouvertes depuis la liste : autant de pas à
// reculer dans l'historique pour y revenir.
function depth() {
    return (window.history.state && window.history.state.champisCles) || 0;
}

// Un clic à laisser au navigateur : nouvel onglet, nouvelle fenêtre…
function isModified(event) {
    return event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
}

export function Cles({ language = "", routing = true }) {
    const { keys, status, reload } = useKeys();
    const [search, setSearch] = useState("");
    // La langue réglée (bloc, code court), en nom affiché une fois la liste
    // chargée ; aussi quand le réglage change dans l'éditeur.
    const initialLanguage = useMemo(() => languageName(keys, language), [keys, language]);
    const [filter, setFilter] = useState(language);
    useEffect(() => setFilter(initialLanguage), [initialLanguage]);
    const [shownCount, setShownCount] = useState(PAGE_SIZE);

    const [openId, setOpenId] = useState(() => (routing ? hashId() : null));
    const rootRef = useRef(null);
    // « Toutes les clés » recule dans l'historique : vrai jusqu'à l'arrivée.
    const closing = useRef(false);

    // La liste, dans une nouvelle entrée de l'historique.
    const toList = () => {
        window.history.pushState(null, "", window.location.pathname + window.location.search);
        setOpenId(null);
    };

    useEffect(() => {
        if (!routing) return undefined;
        // Précédent, Suivant, ou une adresse en #cle-… tapée ou collée.
        const sync = () => {
            const id = hashId();
            // Arrivé sur la page par l'adresse d'une clé, puis une autre
            // ouverte depuis celle-ci : en reculant, on retombe sur la
            // première, pas sur la liste.
            if (closing.current) {
                closing.current = false;
                if (id !== null) {
                    toList();
                    return;
                }
            }
            setOpenId(id);
        };
        window.addEventListener("popstate", sync);
        window.addEventListener("hashchange", sync);
        return () => {
            window.removeEventListener("popstate", sync);
            window.removeEventListener("hashchange", sync);
        };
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

    // Depuis la liste ou depuis une clé qui en appelle une autre.
    const open = (event, id) => {
        if (event && isModified(event)) return;
        event?.preventDefault();
        if (routing) window.history.pushState({ champisCles: depth() + 1 }, "", `#cle-${id}`);
        setOpenId(id);
    };

    const close = () => {
        if (!routing) {
            setOpenId(null);
        } else if (depth() > 0) {
            // Revenir là d'où la première clé a été ouverte (popstate).
            closing.current = true;
            window.history.go(-depth());
        } else {
            // Arrivé directement sur la clé par son adresse.
            toList();
        }
    };

    const languages = useMemo(() => languagesOf(keys), [keys]);

    // Cherchée dans le titre, les auteurs, l'année et la langue, dans la
    // langue choisie.
    const list = useMemo(() => {
        const terms = normalize(search).split(/\s+/).filter(Boolean);
        return keys.filter((key) => {
            if (filter && key.language !== filter && key.code !== filter) return false;
            const text = normalize(`${key.title} ${key.credits} ${key.language ?? ""}`);
            return terms.every((term) => text.includes(term));
        });
    }, [keys, search, filter]);

    if (openId !== null) {
        return (
            <div className="champis-cles-root" ref={rootRef}>
                <KeyView key={openId} id={openId} onClose={close} onStep={toTop} onOpenKey={open} />
            </div>
        );
    }

    if (status === "loading") {
        return (
            <div className="champis-cles-root" ref={rootRef}>
                <Skeleton label={__("Loading the keys", "champis-net")} />
            </div>
        );
    }

    if (status === "error") {
        return (
            <div className="champis-cles-root" ref={rootRef}>
                <p>{__("The identification keys could not be loaded.", "champis-net")}</p>
                <button type="button" className="champis-cles-button" onClick={reload}>
                    {__("Try again", "champis-net")}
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
                    aria-label={__("Search for a key", "champis-net")}
                    placeholder={__("Search by title or author…", "champis-net")}
                    value={search}
                    onChange={(e) => {
                        setSearch(e.target.value);
                        setShownCount(PAGE_SIZE);
                    }}
                />
                <select
                    aria-label={__("Key language", "champis-net")}
                    value={filter}
                    onChange={(e) => {
                        setFilter(e.target.value);
                        setShownCount(PAGE_SIZE);
                    }}
                >
                    <option value="">{__("All languages", "champis-net")}</option>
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
                {filtered
                    ? /* translators: 1: keys shown, 2: all keys */ sprintf(_n("%1$d key of %2$d", "%1$d keys of %2$d", list.length, "champis-net"), list.length, keys.length)
                    : /* translators: %d: number of keys */ sprintf(_n("%d key", "%d keys", keys.length, "champis-net"), keys.length)}{" "}
                · <Source />
            </p>

            {list.length === 0 ? (
                <p>{__("No key matches this search.", "champis-net")}</p>
            ) : (
                <ul className="champis-cles-list">
                    {shown.map((key) => {
                        const details = [key.credits, key.language].filter(Boolean).join(" · ");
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
                        {/* translators: 1: keys shown, 2: keys in the list */ sprintf(__("%1$d of %2$d", "champis-net"), shown.length, list.length)}
                    </span>
                    <button type="button" className="champis-cles-button" onClick={() => setShownCount((count) => count + PAGE_SIZE)}>
                        <Icon name="more" />
                        {__("Show more", "champis-net")}
                    </button>
                </div>
            )}
        </div>
    );
}

// Les clés déjà ouvertes sur la page : revenir à une clé ne la redemande
// pas. { key, content }, content null pour une clé qui ne se parcourt pas.
const keyCache = new Map();

function start(loaded) {
    return loaded && loaded.content ? { section: loaded.content.startSection, step: "1" } : null;
}

// Une clé et ses étapes ; null si elle n'existe pas.
function loadKey(id) {
    return getJson(`/keys/${encodeURIComponent(id)}`).then((key) => {
        if (!key) return null;
        if (!key.readable) return { key, content: null };
        return getJson(`/keys/${encodeURIComponent(id)}/content`).then((content) => ({ key, content }));
    });
}

// Une clé, de sa première étape à un résultat. Une autre clé est un autre
// KeyView (key={openId} dans Cles).
function KeyView({ id, onClose, onStep, onOpenKey }) {
    const [loaded, setLoaded] = useState(() => keyCache.get(id) ?? null);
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
        loadKey(id)
            .then((result) => {
                if (!current) return;
                if (!result) {
                    setStatus("notFound");
                    return;
                }
                keyCache.set(id, result);
                setLoaded(result);
                setPosition(start(result));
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
        if (!loaded.content.sections[next.section]?.steps?.[next.step]) {
            setMissing(true);
            return;
        }
        moveTo(next, [...made, { position, choice }]);
    };

    const backTo = (index) => moveTo(made[index].position, made.slice(0, index));

    const back = (
        <button type="button" className="champis-cles-link" onClick={onClose}>
            <Icon name="back" />
            {__("All keys", "champis-net")}
        </button>
    );

    if (status === "loading") {
        return (
            <>
                {back}
                <Skeleton label={__("Loading the key", "champis-net")} />
            </>
        );
    }

    if (status === "notFound" || status === "error") {
        return (
            <>
                {back}
                <p>{status === "notFound" ? __("This key does not exist or is no longer published.", "champis-net") : __("This key could not be loaded.", "champis-net")}</p>
                {status === "error" && (
                    <button type="button" className="champis-cles-button" onClick={load}>
                        {__("Try again", "champis-net")}
                    </button>
                )}
            </>
        );
    }

    const { key, content } = loaded;
    const details = [credits(key), key.languageName].filter(Boolean).join(" · ");

    const header = (
        <>
            {back}
            <h3 className="champis-cles-title">{key.title}</h3>
            <p className="champis-cles-muted champis-cles-details">
                {details && `${details} · `}
                <a href={apiUrl(key.downloadUrl)} download={key.fileName}>
                    {__("Download for Mycoclé", "champis-net")}
                </a>
            </p>
        </>
    );

    // Une clé au format codé de Mycoclé (souvent appelée par une autre).
    if (!content) {
        return (
            <>
                {header}
                <p>{__("This key is in Mycoclé’s encoded format: it cannot be browsed here, but opens in the software.", "champis-net")}</p>
                <a className="champis-cles-button" href={apiUrl(key.downloadUrl)} download={key.fileName}>
                    <Icon name="download" />
                    {__("Download the key", "champis-net")}
                </a>
                <p className="champis-cles-muted champis-cles-source">
                    <Source />
                </p>
            </>
        );
    }

    const section = content.sections[position.section];
    const choices = section?.steps?.[position.step] ?? [];
    const sectionTitle = position.step === "1" ? section?.title : null;

    return (
        <>
            {header}
            {made.length === 0 && content.title && content.title !== key.title && <p className="champis-cles-muted">{content.title}</p>}

            {made.length > 0 && (
                <div className="champis-cles-nav">
                    <button type="button" className="champis-cles-button" onClick={() => backTo(made.length - 1)}>
                        <Icon name="back" />
                        {__("Back", "champis-net")}
                    </button>
                    <button type="button" className="champis-cles-button" onClick={() => backTo(0)}>
                        <Icon name="restart" />
                        {__("Start over", "champis-net")}
                    </button>
                    <details className="champis-cles-path">
                        <summary>{/* translators: %d: number of choices made */ sprintf(_n("%d choice made", "%d choices made", made.length, "champis-net"), made.length)}</summary>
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
                            <Choice choice={choice} onChoose={() => choose(choice)} onOpenKey={onOpenKey} />
                        </li>
                    ))}
                </ul>
                {missing && (
                    <p className="champis-cles-missing" role="alert">
                        {__("This step is missing from the original key.", "champis-net")}
                    </p>
                )}
                {choices.some((choice) => choice.target.type === "conclusion") && (
                    <p className="champis-cles-muted">{__("A result to be checked: never eat a mushroom on this basis alone.", "champis-net")}</p>
                )}
            </div>

            <p className="champis-cles-muted champis-cles-source">
                <Source />
            </p>
        </>
    );
}

function Choice({ choice, onChoose, onOpenKey }) {
    const { target } = choice;
    const texts = paragraphs(choice.text);
    const link = linkOf(target);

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
            {link?.kind === "key" && (
                <a href={`#cle-${link.id}`} onClick={(event) => onOpenKey(event, link.id)} className="champis-cles-open-link">
                    <Icon name="next" />
                    {__("Open this key", "champis-net")}
                </a>
            )}
            {link?.kind === "image" && (
                <a href={link.href} target="_blank" rel="noopener noreferrer" className="champis-cles-figure">
                    <img src={link.href} alt={target.value} loading="lazy" />
                </a>
            )}
            {link?.kind === "file" && (
                <a href={link.href} target="_blank" rel="noopener noreferrer" className="champis-cles-open-link" title={target.value}>
                    <Icon name="external" />
                    {__("Open the document", "champis-net")}
                </a>
            )}
            {link?.kind === "web" && (
                <a href={link.href} target="_blank" rel="noopener noreferrer" className="champis-cles-open-link">
                    <Icon name="external" />
                    {__("Open the link", "champis-net")}
                </a>
            )}
        </div>
    );
}
