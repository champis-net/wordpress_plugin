import React from "react";
import { createRoot } from "react-dom/client";
import { SpeciesSearch } from "./species-search-widget.jsx";
import styles from "./species-search.css";

// Sur le site : la recherche d'espèce dans chaque <div
// class="champis-species-search" data-species-url="…/taxon/{id}/{slug}/">
// (avec data-label, son libellé, et data-heading, le niveau de titre de ce
// libellé ou 0),
// que la page vienne du bloc « Recherche d'espèce champis.net » ou de la
// page porteuse des fiches (render.php des deux blocs, puis
// champis_net_species_search_html()). Voir species-search-widget.jsx.

function addStyles() {
    if (document.getElementById("champis-species-search-styles")) return;
    const style = document.createElement("style");
    style.id = "champis-species-search-styles";
    style.textContent = styles;
    document.head.appendChild(style);
}

document.querySelectorAll(".champis-species-search").forEach((domContainer) => {
    // Une page que le site garde en cache d'avant la version 4.2 donne
    // encore l'adresse des numéros de GBIF, /species/.
    const urlTemplate = domContainer.getAttribute("data-species-url")?.replace("/species/{id}", "/taxon/{id}");
    if (!urlTemplate) return;
    addStyles();
    createRoot(domContainer).render(
        <SpeciesSearch
            urlTemplate={urlTemplate}
            label={domContainer.getAttribute("data-label") || undefined}
            headingLevel={parseInt(domContainer.getAttribute("data-heading"), 10) || 0}
        />,
    );
});
