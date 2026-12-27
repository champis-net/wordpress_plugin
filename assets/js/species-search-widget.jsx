import React, { useEffect, useId, useRef, useState } from "react";
import { __ } from "@wordpress/i18n";
import { speciesUrl } from "./species-url.js";
import { format } from "./i18n-format.jsx";
import { rankLabel, statusLabel } from "./taxon-labels.js";

// Recherche d'une espèce sur champis.net, qui mène à sa fiche sur le site
// (/taxon/{numéro}/{nom}/) : bloc « Recherche d'espèce champis.net » et
// page porteuse des fiches (species-search.jsx, qui ajoute aussi
// species-search.css à la page), et leur aperçu dans l'éditeur.
//
// Les suggestions sont celles de champis.net (/api/col-autocomplete, les
// noms scientifiques de Catalogue of Life et les noms français des espèces
// courantes), demandées par le navigateur du visiteur : champis.net ouvre
// CORS aux sites que les sociétés ont autorisés. Une espèce trouvée par son
// nom français le porte (`frenchName`) ; quand rien ne correspond à ce qui
// est tapé, ce sont les noms les plus proches (`approximate`), annoncés
// comme tels. Comme sur champis.net : à partir de 3 lettres, 250 ms après la
// dernière frappe ; une réponse arrivée trop tard (la recherche a changé
// depuis) est ignorée. Le bouton « ? » ouvre la même aide que sa recherche
// (SpeciesSearchWidget, textes de champis-species).

const MIN_LENGTH = 3;
const DELAY = 250;

// Les mots ajoutés au nom (« var. », « f. », « subsp. »...) en romain, le
// reste en italique, comme sur la fiche (champis_net_species_name_html()).
const MARKERS = ["cf.", "aff.", "sp.", "spp.", "s.l.", "s.str.", "subsp.", "ssp.", "var.", "f."];

function ScientificName({ name }) {
    return (name ?? "").split(/\s+/).map((word, index) => (
        <React.Fragment key={index}>
            {index > 0 && " "}
            {MARKERS.includes(word.toLowerCase()) ? word : <i>{word}</i>}
        </React.Fragment>
    ));
}

// Material Symbols « help », en ligne comme les icônes de expo-widget.jsx.
const HELP_ICON =
    "M11.95 18q.525 0 .888-.363t.362-.887-.362-.888-.888-.362-.887.362-.363.888.363.887.887.363m-.9-3.85h1.85q0-.825.188-1.3t1.062-1.3q.65-.65 1.025-1.238T15.55 8.9q0-1.4-1.025-2.15T12.1 6q-1.425 0-2.312.75T8.55 8.55l1.65.65q.125-.45.563-.975T12.1 7.7q.8 0 1.2.438t.4.962q0 .5-.3.938t-.75.812q-1.1.975-1.35 1.475t-.25 1.825M12 22q-2.075 0-3.9-.788t-3.175-2.137T2.788 15.9 2 12t.788-3.9 2.137-3.175T8.1 2.788 12 2t3.9.788 3.175 2.137T21.213 8.1 22 12t-.788 3.9-2.137 3.175-3.175 2.138T12 22";

function Help({ id }) {
    return (
        <div id={id} className="champis-species-search-help">
            <p className="champis-species-search-help-title">{__("How to search for a species?", "champis-net")}</p>
            <p>{__("Type the first letters of the genus, then those of the species, separated by a space, then choose the species from the list.", "champis-net")}</p>
            <p>
                {format(
                    /* translators: 1: "Example:" in bold, 2: a species name, 3: what to type */
                    __("%1$s for %2$s, type %3$s.", "champis-net"),
                    <strong>{__("Example:", "champis-net")}</strong>,
                    <i>Amanita muscaria</i>,
                    <kbd>ama musca</kbd>,
                )}
            </p>
            <p>
                {format(
                    /* translators: 1: a variety name, 2: what to type */
                    __("For a variety or a subspecies, for example %1$s, type %2$s.", "champis-net"),
                    <><i>Amanita muscaria</i> var. <i>formosa</i></>,
                    <kbd>ama musc for</kbd>,
                )}
            </p>
            <p>
                {format(
                    /* translators: 1: "Note:" in bold */
                    __("%1$s the French names of common species also work, for example “cèpe de Bordeaux”. In case of a typing mistake, the closest names are suggested.", "champis-net"),
                    <strong>{__("Note:", "champis-net")}</strong>,
                )}
            </p>
        </div>
    );
}

function SearchLabel({ level, htmlFor, children }) {
    const labelElement = (
        <label className="champis-species-search-label" htmlFor={htmlFor}>
            {children}
        </label>
    );

    if (level >= 2 && level <= 6) {
        const Heading = `h${level}`;
        return <Heading className="champis-species-search-heading">{labelElement}</Heading>;
    }

    return labelElement;
}

function apiBase() {
    return (window.champisSpeciesConfig && window.champisSpeciesConfig.apiBase) || "https://champis.net";
}

// headingLevel : 0, le libellé en texte simple (en gras) ; 2 à 6, le libellé
// dans un titre de ce niveau (<h2>...), qui prend alors le style que le thème
// donne aux titres voisins - la fiche espèce y met un <h2>, comme ses autres
// parties, et le bloc de recherche le laisse choisir.
// urlTemplate : le modèle d'adresse des fiches (species-url.js).
// label : le libellé réglé dans le bloc ; vide, « Search for a species » traduit.
export function SpeciesSearch({ urlTemplate, label = "", headingLevel = 0 }) {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState([]);
    // idle | loading | ready | error
    const [status, setStatus] = useState("idle");
    const [open, setOpen] = useState(false);
    // La suggestion choisie au clavier, ou -1.
    const [active, setActive] = useState(-1);
    const [showHelp, setShowHelp] = useState(false);
    const id = useId();
    const closeTimer = useRef(null);

    useEffect(() => {
        const trimmed = query.trim();
        if (trimmed.length < MIN_LENGTH) {
            setResults([]);
            setStatus("idle");
            return undefined;
        }

        const controller = new AbortController();
        const timer = setTimeout(() => {
            setStatus("loading");
            fetch(`${apiBase()}/api/col-autocomplete?filter%5Bquery%5D=${encodeURIComponent(trimmed)}`, {
                signal: controller.signal,
            })
                .then((res) => {
                    if (!res.ok) throw new Error(`HTTP ${res.status}`);
                    return res.json();
                })
                .then((json) => {
                    setResults(json.data ?? []);
                    setStatus("ready");
                    setActive(-1);
                    setOpen(true);
                })
                .catch((error) => {
                    if (error.name !== "AbortError") setStatus("error");
                });
        }, DELAY);

        return () => {
            clearTimeout(timer);
            controller.abort();
        };
    }, [query]);

    useEffect(() => () => clearTimeout(closeTimer.current), []);

    const urlOf = (item) => speciesUrl(urlTemplate, item.id, item.attributes.pageSlug || item.attributes.canonicalName);
    const go = (item) => {
        window.location.href = urlOf(item);
    };
    const shown = open && results.length > 0;
    const approximate = results[0]?.attributes.approximate === true;

    function onKeyDown(event) {
        if (event.key === "ArrowDown" && results.length) {
            event.preventDefault();
            setOpen(true);
            setActive((index) => (index + 1) % results.length);
        } else if (event.key === "ArrowUp" && results.length) {
            event.preventDefault();
            setOpen(true);
            setActive((index) => (index <= 0 ? results.length - 1 : index - 1));
        } else if (event.key === "Escape") {
            setOpen(false);
            setActive(-1);
        }
    }

    function onSubmit(event) {
        event.preventDefault();
        if (status !== "ready") return;
        // Un nom seulement proche de ce qui est tapé : au visiteur de choisir.
        if (approximate && active < 0) {
            setOpen(true);
            return;
        }
        const item = results[active >= 0 ? active : 0];
        if (item) go(item);
    }

    let message = "";
    if (status === "loading") message = __("Searching…", "champis-net");
    else if (status === "error") message = __("The search is not responding right now. Please try again in a moment.", "champis-net");
    else if (status === "ready" && results.length === 0) message = __("No species found. Type the beginning of the genus and of the species, for example “ama musca”, or a French name, for example “cèpe de Bordeaux”.", "champis-net");
    else if (status === "ready" && approximate) message = __("No exact match: choose from the closest names.", "champis-net");

    return (
        <form className="champis-species-search-root" role="search" onSubmit={onSubmit}>
            <div className="champis-species-search-head">
                <SearchLabel level={headingLevel} htmlFor={`${id}-input`}>
                    {label || __("Search for a species", "champis-net")}
                </SearchLabel>
                <button
                    type="button"
                    className="champis-species-search-help-toggle"
                    aria-label={__("Search help", "champis-net")}
                    title={__("Search help", "champis-net")}
                    aria-expanded={showHelp}
                    aria-controls={`${id}-help`}
                    onClick={() => setShowHelp((value) => !value)}
                >
                    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                        <path d={HELP_ICON} />
                    </svg>
                </button>
            </div>
            {showHelp && <Help id={`${id}-help`} />}
            <div className="champis-species-search-field">
                <input
                    id={`${id}-input`}
                    type="search"
                    role="combobox"
                    aria-autocomplete="list"
                    aria-expanded={shown}
                    aria-controls={`${id}-list`}
                    aria-activedescendant={shown && active >= 0 ? `${id}-${active}` : undefined}
                    aria-describedby={`${id}-status`}
                    autoComplete="off"
                    spellCheck="false"
                    placeholder={__("E.g. ama musca", "champis-net")}
                    value={query}
                    onChange={(event) => {
                        setQuery(event.target.value);
                        setOpen(true);
                    }}
                    onKeyDown={onKeyDown}
                    onFocus={() => setOpen(true)}
                    onBlur={() => {
                        closeTimer.current = setTimeout(() => setOpen(false), 150);
                    }}
                />
                <ul id={`${id}-list`} role="listbox" aria-label={__("Species found", "champis-net")} hidden={!shown} className="champis-species-search-list">
                    {approximate && (
                        <li role="presentation" className="champis-species-search-approximate">
                            {__("No exact match. Did you mean:", "champis-net")}
                        </li>
                    )}
                    {results.map((item, index) => {
                        const { canonicalName, scientificName, author, rank, status: taxonStatus, frenchName } = item.attributes;
                        const extra = [rank && rank !== "Espèce" ? rankLabel(rank) : "", taxonStatus && taxonStatus !== "Valide" ? statusLabel(taxonStatus) : ""].filter(Boolean);
                        return (
                            <li
                                key={item.id}
                                id={`${id}-${index}`}
                                role="option"
                                aria-selected={index === active}
                                className={index === active ? "is-active" : undefined}
                                onMouseDown={(event) => event.preventDefault()}
                                onMouseEnter={() => setActive(index)}
                            >
                                <a href={urlOf(item)} tabIndex={-1}>
                                    {frenchName && <><span className="champis-species-search-french">{frenchName}</span>{" "}</>}
                                    <ScientificName name={canonicalName || scientificName} />
                                    {author?.trim() && ` ${author.trim()}`}
                                    {extra.length > 0 && <span className="champis-species-search-extra"> {extra.join(" · ")}</span>}
                                </a>
                            </li>
                        );
                    })}
                </ul>
            </div>
            <p id={`${id}-status`} className="champis-species-search-status" aria-live="polite">
                {message}
            </p>
        </form>
    );
}
