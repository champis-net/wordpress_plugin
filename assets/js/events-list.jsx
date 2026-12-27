import React, { useCallback, useEffect, useState } from "react";
import { __ } from "@wordpress/i18n";

// Prochains événements du forum champis.net : code court
// [champis-evenements] (events.jsx) et bloc « Événements champis.net »
// (src/evenements, dont c'est aussi l'aperçu dans l'éditeur). Une carte par
// événement, sa date en pastille ; les styles sont dans events.css.
//
// Champs utilisés (voir UpcomingEventsResource côté champis-flarum) :
// discussionId, title, startDate, endDate, location, url - url est le
// lien externe propre à l'événement (inscription, page de la société...),
// distinct du lien vers le sujet du forum construit ici à partir de
// discussionId.

function apiBase() {
    return (window.champisEventsConfig && window.champisEventsConfig.apiBase) || "https://champis.net";
}

// Lien externe propre à l'événement. Le forum n'accepte plus que des URL
// http(s), mais d'anciens événements migrés de phpBB contiennent une adresse
// e-mail ou une URL sans « http » : l'e-mail devient un lien mailto:,
// l'URL sans schéma reçoit https://, et tout le reste (javascript:...) est
// ignoré - le React de WordPress (18) ne bloque pas ces liens-là lui-même.
// Le texte affiché est le domaine (« amfb.eu »), pas l'URL complète, qui
// peut être très longue et déborder sur téléphone.
function eventLink(url) {
    const value = (url ?? "").trim();
    if (!value) return null;

    if (/^[^\s@/:]+@[^\s@/]+\.[^\s@/]+$/.test(value)) {
        return { href: `mailto:${value}`, label: value };
    }

    try {
        const parsed = new URL(/^[a-z][a-z0-9+.-]*:/i.test(value) ? value : `https://${value}`);
        if (parsed.protocol === "http:" || parsed.protocol === "https:") {
            return { href: parsed.href, label: parsed.hostname.replace(/^www\./, "") };
        }
    } catch {
        // pas une URL
    }
    return null;
}

// Les dates (« 2027-10-16 ») sont des jours, sans heure ni fuseau : lues et
// écrites en UTC, elles ne changent pas de jour selon le visiteur.
function parseDate(isoDate) {
    const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(isoDate ?? "");
    return match ? new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]))) : null;
}

// Les noms des jours et des mois viennent du navigateur, dans la langue de la
// page (<html lang>), ou celle du navigateur si elle manque ou est mal écrite.
function dateFormat(options) {
    const utc = { ...options, timeZone: "UTC" };
    try {
        return new Intl.DateTimeFormat(document.documentElement.lang || undefined, utc);
    } catch {
        return new Intl.DateTimeFormat(undefined, utc);
    }
}

// « samedi 16 – dimanche 17 octobre 2027 »
function fullDate(start, end) {
    const format = dateFormat({ weekday: "long", day: "numeric", month: "long", year: "numeric" });
    if (!end) return format.format(start);
    // formatRange() manque aux navigateurs d'avant 2021.
    return format.formatRange ? format.formatRange(start, end) : `${format.format(start)} – ${format.format(end)}`;
}

// « oct. » sans son point
function shortMonth(date) {
    return dateFormat({ month: "short" }).format(date).replace(/\.$/, "");
}

// La pastille : le jour et le mois ; sur plusieurs jours, « 16–17 » et le
// mois, ou une ligne par date à cheval sur deux mois. La date entière est
// écrite à côté : un lecteur d'écran ne lit que celle-là.
function DateBadge({ start, end }) {
    const sameMonth = end && start.getUTCMonth() === end.getUTCMonth() && start.getUTCFullYear() === end.getUTCFullYear();

    if (end && !sameMonth) {
        return (
            <div className="champis-event-date champis-event-date-months" aria-hidden="true">
                <span className="champis-event-month">{start.getUTCDate()} {shortMonth(start)}</span>
                <span className="champis-event-month">{end.getUTCDate()} {shortMonth(end)}</span>
            </div>
        );
    }

    return (
        <div className={`champis-event-date${end ? " champis-event-date-days" : ""}`} aria-hidden="true">
            <span className="champis-event-day">
                {end ? `${start.getUTCDate()}–${end.getUTCDate()}` : start.getUTCDate()}
            </span>
            <span className="champis-event-month">{shortMonth(start)}</span>
        </div>
    );
}

export function Events({ limit }) {
    const [events, setEvents] = useState([]);
    // loading | ready | error
    const [status, setStatus] = useState("loading");

    const load = useCallback(() => {
        setStatus("loading");
        fetch(`${apiBase()}/api/upcoming-events?filter[limit]=${limit}`)
            .then(res => {
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                return res.json();
            })
            .then(json => {
                setEvents(json.data ?? []);
                setStatus("ready");
            })
            // Une panne n'est pas « aucun événement » : message distinct.
            .catch(() => setStatus("error"));
    }, [limit]);

    useEffect(() => { load(); }, [load]);

    if (status === "loading") return <p>{__("Loading…", "champis-net")}</p>;
    if (status === "error") {
        return (
            <div className="champis-events-root">
                <p>{__("The events could not be loaded.", "champis-net")}</p>
                <button type="button" onClick={load}>{__("Try again", "champis-net")}</button>
            </div>
        );
    }
    if (events.length === 0) return <p>{__("No upcoming events for now.", "champis-net")}</p>;

    return (
        <ul className="champis-events-root champis-events-list" style={{ listStyle: "none", padding: 0 }}>
            {events.map(event => {
                const { discussionId, title, startDate, endDate, location, url } = event.attributes;
                const link = eventLink(url);
                const start = parseDate(startDate);
                const lastDay = parseDate(endDate);
                const end = start && lastDay > start ? lastDay : null;

                return (
                    <li key={event.id} className="champis-event">
                        {start && <DateBadge start={start} end={end} />}
                        <div className="champis-event-body">
                            <div className="champis-event-title">
                                <a href={`${apiBase()}/d/${discussionId}`}>{title}</a>
                            </div>
                            {start && <div className="champis-event-when">{fullDate(start, end)}</div>}
                            {location && <div className="champis-event-place">{location}</div>}
                            {link && <div className="champis-event-link"><a href={link.href}>{link.label}</a></div>}
                        </div>
                    </li>
                );
            })}
        </ul>
    );
}
