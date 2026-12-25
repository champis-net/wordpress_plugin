import React from "react";
import { createRoot } from "react-dom/client";
import { SpeciesSearch } from "./species-search-widget.jsx";
import styles from "./species-search.css";

// Sur le site : la recherche d'espèce dans chaque <div
// class="champis-species-search" data-species-url="…/species/{id}/{slug}/">
// (avec data-source, le référentiel du site, data-label, son libellé, et
// data-heading, le niveau de titre de ce libellé ou 0),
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
    const urlTemplate = domContainer.getAttribute("data-species-url");
    if (!urlTemplate) return;
    addStyles();
    createRoot(domContainer).render(
        <SpeciesSearch
            urlTemplate={urlTemplate}
            source={domContainer.getAttribute("data-source") || undefined}
            label={domContainer.getAttribute("data-label") || undefined}
            headingLevel={parseInt(domContainer.getAttribute("data-heading"), 10) || 0}
        />,
    );
});
