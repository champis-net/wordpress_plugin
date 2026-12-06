import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { __ } from "@wordpress/i18n";
import { Viewer } from "./expo-widget.jsx";
import viewerStyles from "./viewer.css";

// Diaporama des photos d'une fiche espèce (champis_net_render_species_gallery(),
// includes/species.php). La page contient déjà toutes les photos, dans une
// rangée qui défile du doigt, une photo par cran (scroll-snap, sans script).
// Ce script y ajoute :
// - les flèches, le compteur « 2 / 6 » et les flèches du clavier ; après la
//   dernière photo, la flèche suivante revient à la première ;
// - le plein écran : un clic sur une photo, ou le bouton du coin, l'ouvre
//   dans la visionneuse des listes d'espèces (Viewer, expo-widget.jsx), avec
//   la légende de la fiche ; en la fermant, la rangée montre la dernière
//   photo vue. Elle remplace la visionneuse du thème, s'il en a une : la
//   même partout. Cmd/Ctrl+clic ouvre toujours la photo dans un onglet.

function addStyles() {
    if (document.getElementById("champis-viewer-styles")) return;
    const style = document.createElement("style");
    style.id = "champis-viewer-styles";
    style.textContent = viewerStyles;
    document.head.appendChild(style);
}

function ViewerHost({ slides, start, onClose }) {
    const [index, setIndex] = useState(start);
    return <Viewer slides={slides} index={index} onIndex={setIndex} onClose={() => onClose(index)} title={__("Species photos", "champis-net")} />;
}

function setup(gallery) {
    const track = gallery.querySelector(".champis-species-gallery-track");
    const items = track ? Array.from(track.children) : [];
    if (!items.length) return;

    const prev = gallery.querySelector(".champis-species-gallery-prev");
    const next = gallery.querySelector(".champis-species-gallery-next");
    const count = gallery.querySelector(".champis-species-gallery-count");
    const expand = gallery.querySelector(".champis-species-gallery-expand");

    let index = 0;
    let frame = 0;

    // La photo la plus visible, d'après la position de la rangée.
    const update = () => {
        index = Math.min(items.length - 1, Math.max(0, Math.round(track.scrollLeft / track.clientWidth)));
        if (count) count.textContent = `${index + 1} / ${items.length}`;
    };

    const show = (target, behavior = "smooth") => {
        const i = (target + items.length) % items.length;
        track.scrollTo({ left: items[i].offsetLeft, behavior });
    };

    track.addEventListener(
        "scroll",
        () => {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(update);
        },
        { passive: true },
    );
    track.addEventListener("keydown", (event) => {
        if (event.key === "ArrowLeft") {
            event.preventDefault();
            show(index - 1);
        } else if (event.key === "ArrowRight") {
            event.preventDefault();
            show(index + 1);
        }
    });

    if (items.length > 1 && prev && next && count) {
        prev.addEventListener("click", () => show(index - 1));
        next.addEventListener("click", () => show(index + 1));
        prev.hidden = false;
        next.hidden = false;
        count.hidden = false;
    }

    // Le plein écran.
    const slides = items.map((item) => {
        const link = item.querySelector(".champis-species-gallery-photo");
        const img = link.querySelector("img");
        return {
            url: link.href,
            width: parseInt(img.getAttribute("width"), 10) || undefined,
            height: parseInt(img.getAttribute("height"), 10) || undefined,
            alt: img.alt,
            captionHtml: item.querySelector("figcaption")?.innerHTML ?? "",
        };
    });
    const host = document.createElement("div");
    gallery.appendChild(host);
    const root = createRoot(host);
    const open = (start) => {
        addStyles();
        root.render(
            <ViewerHost
                slides={slides}
                start={start}
                onClose={(last) => {
                    root.render(null);
                    show(last, "auto");
                }}
            />,
        );
    };

    items.forEach((item, i) => {
        item.querySelector(".champis-species-gallery-photo").addEventListener("click", (event) => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
            event.preventDefault();
            // Avant la visionneuse du thème, qui écoute les clics de la page.
            event.stopPropagation();
            open(i);
        });
    });
    if (expand) {
        expand.addEventListener("click", () => open(index));
        expand.hidden = false;
    }

    gallery.classList.add("is-ready");
    update();
}

document.querySelectorAll(".champis-species-gallery").forEach(setup);
