import React from "react";
import { createRoot } from "react-dom/client";
import { Events } from "./events-list.jsx";
import styles from "./events.css";

// Sur le site : les prochains événements dans chaque <div
// class="champis-events-flarum" data-limit="N">, que la page vienne du code
// court [champis-evenements] ou du bloc « Événements champis.net » (son
// render.php). Voir events-list.jsx.

// events.css, une fois par page.
function addStyles() {
    if (document.getElementById("champis-events-styles")) return;
    const style = document.createElement("style");
    style.id = "champis-events-styles";
    style.textContent = styles;
    document.head.appendChild(style);
}

document.querySelectorAll(".champis-events-flarum").forEach(domContainer => {
    addStyles();
    const limit = parseInt(domContainer.getAttribute("data-limit"), 10) || 10;
    const root = createRoot(domContainer);
    root.render(<Events limit={limit} />);
});
