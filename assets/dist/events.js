(()=>{var L=Object.create;var y=Object.defineProperty;var M=Object.getOwnPropertyDescriptor;var B=Object.getOwnPropertyNames;var A=Object.getPrototypeOf,Y=Object.prototype.hasOwnProperty;var u=(t,e)=>()=>(e||t((e={exports:{}}).exports,e),e.exports);var _=(t,e,s,m)=>{if(e&&typeof e=="object"||typeof e=="function")for(let a of B(e))!Y.call(t,a)&&a!==s&&y(t,a,{get:()=>e[a],enumerable:!(m=M(e,a))||m.enumerable});return t};var l=(t,e,s)=>(s=t!=null?L(A(t)):{},_(e||!t||!t.__esModule?y(s,"default",{value:t,enumerable:!0}):s,t));var d=u((K,w)=>{w.exports=window.React});var x=u((Q,b)=>{b.exports=window.ReactDOM});var N=u((V,D)=>{D.exports=window.wp.i18n});var k=l(d()),z=l(x());var n=l(d()),r=l(N());function T(){return window.champisEventsConfig&&window.champisEventsConfig.apiBase||"https://champis.net"}function H(t){let e=(t??"").trim();if(!e)return null;if(/^[^\s@/:]+@[^\s@/]+\.[^\s@/]+$/.test(e))return{href:`mailto:${e}`,label:e};try{let s=new URL(/^[a-z][a-z0-9+.-]*:/i.test(e)?e:`https://${e}`);if(s.protocol==="http:"||s.protocol==="https:")return{href:s.href,label:s.hostname.replace(/^www\./,"")}}catch{}return null}function C(t){let e=/^(\d{4})-(\d{2})-(\d{2})/.exec(t??"");return e?new Date(Date.UTC(Number(e[1]),Number(e[2])-1,Number(e[3]))):null}function $(t){let e={...t,timeZone:"UTC"};try{return new Intl.DateTimeFormat(document.documentElement.lang||void 0,e)}catch{return new Intl.DateTimeFormat(void 0,e)}}function O(t,e){let s=$({weekday:"long",day:"numeric",month:"long",year:"numeric"});return e?s.formatRange?s.formatRange(t,e):`${s.format(t)} \u2013 ${s.format(e)}`:s.format(t)}function h(t){return $({month:"short"}).format(t).replace(/\.$/,"")}function P({start:t,end:e}){let s=e&&t.getUTCMonth()===e.getUTCMonth()&&t.getUTCFullYear()===e.getUTCFullYear();return e&&!s?n.default.createElement("div",{className:"champis-event-date champis-event-date-months","aria-hidden":"true"},n.default.createElement("span",{className:"champis-event-month"},t.getUTCDate()," ",h(t)),n.default.createElement("span",{className:"champis-event-month"},e.getUTCDate()," ",h(e))):n.default.createElement("div",{className:`champis-event-date${e?" champis-event-date-days":""}`,"aria-hidden":"true"},n.default.createElement("span",{className:"champis-event-day"},e?`${t.getUTCDate()}\u2013${e.getUTCDate()}`:t.getUTCDate()),n.default.createElement("span",{className:"champis-event-month"},h(t)))}function U({limit:t}){let[e,s]=(0,n.useState)([]),[m,a]=(0,n.useState)("loading"),c=(0,n.useCallback)(()=>{a("loading"),fetch(`${T()}/api/upcoming-events?filter[limit]=${t}`).then(i=>{if(!i.ok)throw new Error(`HTTP ${i.status}`);return i.json()}).then(i=>{s(i.data??[]),a("ready")}).catch(()=>a("error"))},[t]);return(0,n.useEffect)(()=>{c()},[c]),m==="loading"?n.default.createElement("p",null,(0,r.__)("Loading\u2026","champis-net")):m==="error"?n.default.createElement("div",{className:"champis-events-root"},n.default.createElement("p",null,(0,r.__)("The events could not be loaded.","champis-net")),n.default.createElement("button",{type:"button",onClick:c},(0,r.__)("Try again","champis-net"))):e.length===0?n.default.createElement("p",null,(0,r.__)("No upcoming events for now.","champis-net")):n.default.createElement("ul",{className:"champis-events-root champis-events-list",style:{listStyle:"none",padding:0}},e.map(i=>{let{discussionId:j,title:S,startDate:q,endDate:F,location:v,url:I}=i.attributes,p=H(I),o=C(q),g=C(F),f=o&&g>o?g:null;return n.default.createElement("li",{key:i.id,className:"champis-event"},o&&n.default.createElement(P,{start:o,end:f}),n.default.createElement("div",{className:"champis-event-body"},n.default.createElement("div",{className:"champis-event-title"},n.default.createElement("a",{href:`${T()}/d/${j}`},S)),o&&n.default.createElement("div",{className:"champis-event-when"},O(o,f)),v&&n.default.createElement("div",{className:"champis-event-place"},v),p&&n.default.createElement("div",{className:"champis-event-link"},n.default.createElement("a",{href:p.href},p.label))))}))}var E=`/*
 * Styles des prochains \xE9v\xE9nements (events-list.jsx), embarqu\xE9s dans events.js
 * et ajout\xE9s une fois \xE0 la page. Le th\xE8me donne sa police et ses couleurs,
 * celle des liens comprise. La pastille de date est un gris transparent, avec
 * la couleur du texte : lisible sur un th\xE8me clair ou sombre. Un th\xE8me peut
 * lui donner les siennes par .champis-event-date, avec un s\xE9lecteur plus
 * pr\xE9cis (.mon-contenu .champis-event-date).
 */

/* Aussi pr\xE9cises que les r\xE8gles de th\xE8mes comme Divi (.entry-content ul), qui
   l'emporteraient sinon. */
.champis-events-root.champis-events-list {
    /* Deux colonnes communes \xE0 toutes les cartes (subgrid) : la plus large
       des pastilles, quelle que soit la police du th\xE8me, puis le texte. */
    display: grid;
    grid-template-columns: max-content minmax(0, 1fr);
    gap: 0.6em 0.9em;
    margin: 0 0 1em;
    font-size: clamp(14px, 1em, 18px);
    font-weight: normal;
    line-height: 1.5;
    text-align: left;
}

.champis-events-list .champis-event {
    display: grid;
    grid-column: 1 / -1;
    grid-template-columns: max-content minmax(0, 1fr);
    column-gap: 0.9em;
    align-items: center;
    margin: 0;
    padding: 0.75em 0.9em 0.75em 0.75em;
    border: 1px solid rgba(128, 128, 128, 0.35);
    border-radius: 8px;
    list-style: none;
    overflow-wrap: anywhere;
}

@supports (grid-template-columns: subgrid) {
    .champis-events-list .champis-event {
        grid-template-columns: subgrid;
    }
}

.champis-event-date {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    min-width: 3.4em;
    min-height: 3.4em;
    padding: 0.25em;
    border-radius: 6px;
    background: rgba(128, 128, 128, 0.18);
    font-weight: 600;
    line-height: 1;
    white-space: nowrap;
}

.champis-event-day {
    font-size: 1.4em;
}

.champis-event-month {
    margin-top: 0.2em;
    font-size: 0.7em;
    letter-spacing: 0.06em;
    text-transform: uppercase;
}

/* Sur plusieurs jours : \xAB 16\u201317 \xBB, ou une ligne par date \xE0 cheval sur deux
   mois (\xAB 28 sept \xBB, \xAB 3 oct \xBB). */
.champis-event-date-days .champis-event-day {
    font-size: 0.95em;
    letter-spacing: -0.04em;
}

.champis-event-date-months .champis-event-month {
    margin: 0;
    letter-spacing: 0.02em;
}

.champis-event-date-months .champis-event-month + .champis-event-month {
    margin-top: 0.4em;
    padding-top: 0.4em;
    border-top: 1px solid;
}

.champis-event-body {
    grid-column: 2;
    min-width: 0;
}

.champis-event-title {
    font-weight: 600;
    line-height: 1.35;
}

/* \xAB samedi 16 \u2013 dimanche 17 octobre 2027 \xBB : la majuscule du d\xE9but. */
.champis-event-when::first-letter {
    text-transform: uppercase;
}

.champis-event-when,
.champis-event-place,
.champis-event-link {
    font-size: 0.9em;
}

.champis-event-place {
    opacity: 0.8;
}
`;function G(){if(document.getElementById("champis-events-styles"))return;let t=document.createElement("style");t.id="champis-events-styles",t.textContent=E,document.head.appendChild(t)}document.querySelectorAll(".champis-events-flarum").forEach(t=>{G();let e=parseInt(t.getAttribute("data-limit"),10)||10;(0,z.createRoot)(t).render(k.default.createElement(U,{limit:e}))});})();
