import React from "react";
import { createRoot } from "react-dom/client";
import { Cles } from "./cles-widget.jsx";
import styles from "./cles.css";

// Sur le site : les clés de détermination dans chaque <div
// class="champis-cles">, que la page vienne du code court [champis-cles]
// ou du bloc « Clés de détermination champis.net » (son render.php). Leur
// data-language, la langue choisie d'abord, ou rien pour toutes. Voir
// cles-widget.jsx.

// cles.css, une fois par page.
function addStyles() {
    if (document.getElementById("champis-cles-styles")) return;
    const style = document.createElement("style");
    style.id = "champis-cles-styles";
    style.textContent = styles;
    document.head.appendChild(style);
}

document.querySelectorAll(".champis-cles").forEach((domContainer) => {
    addStyles();
    createRoot(domContainer).render(<Cles language={domContainer.getAttribute("data-language") ?? ""} />);
});
