(()=>{var R=Object.create;var O=Object.defineProperty;var ee=Object.getOwnPropertyDescriptor;var se=Object.getOwnPropertyNames;var te=Object.getPrototypeOf,ne=Object.prototype.hasOwnProperty;var _=(s,t)=>()=>(t||s((t={exports:{}}).exports,t),t.exports);var le=(s,t,l,a)=>{if(t&&typeof t=="object"||typeof t=="function")for(let c of se(t))!ne.call(s,c)&&c!==l&&O(s,c,{get:()=>t[c],enumerable:!(a=ee(t,c))||a.enumerable});return s};var I=(s,t,l)=>(l=s!=null?R(te(s)):{},le(t||!s||!s.__esModule?O(l,"default",{value:s,enumerable:!0}):l,s));var T=_((xe,j)=>{j.exports=window.React});var F=_((ye,q)=>{q.exports=window.ReactDOM});var Q=I(T()),X=I(F());var e=I(T()),E=20,ie="http://mycolim.free.fr/DOC_SML/mycoCLE/Charg_Mycocle.htm",P=/^#cle-(\d+)$/,D=["Fran\xE7ais","Anglais","Allemand","Italien","Espagnol"];function A(){return window.champisClesConfig&&window.champisClesConfig.apiBase||"https://champis.net"}function K(s){return(s??"").toString().normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase()}var G=new Intl.Collator("fr",{numeric:!0,sensitivity:"base"});function V(s,t,l){return`${s} ${s>1?l:t}`}var H=null;function ae(){return H||(H=fetch(`${A()}/api/champis-keys`).then(s=>{if(!s.ok)throw new Error(`HTTP ${s.status}`);return s.json()}).then(s=>[...s.data??[]].sort((t,l)=>G.compare(t.title,l.title))).catch(s=>{throw H=null,s})),H}function oe(){let[s,t]=(0,e.useState)([]),[l,a]=(0,e.useState)("loading"),c=(0,e.useCallback)(()=>{let r=!0;return a("loading"),ae().then(m=>{r&&(t(m),a("ready"))}).catch(()=>r&&a("error")),()=>{r=!1}},[]);return(0,e.useEffect)(()=>c(),[c]),{keys:s,status:l,reload:c}}function ce(s){let t=new Map;for(let a of s)a.language&&t.set(a.language,(t.get(a.language)??0)+1);let l=a=>{let c=D.indexOf(a);return c===-1?D.length:c};return[...t.entries()].map(([a,c])=>({language:a,count:c})).sort((a,c)=>l(a.language)-l(c.language)||G.compare(a.language,c.language))}var re={back:"M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z",restart:"M12 5V1L7 6l5 5V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z",next:"M12.6 12 8 7.4 9.4 6l6 6-6 6L8 16.6z",more:"M12 15.4l-6-6L7.4 8l4.6 4.6L16.6 8 18 9.4z",flag:"M14.4 6 14 4H5v17h2v-7h5.6l.4 2h7V6z",external:"M19 19H5V5h7V3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z"};function g({name:s}){return e.default.createElement("svg",{viewBox:"0 0 24 24","aria-hidden":"true",focusable:"false"},e.default.createElement("path",{d:re[s]}))}function W(){return e.default.createElement(e.default.Fragment,null,"Source\xA0:"," ",e.default.createElement("a",{href:ie,target:"_blank",rel:"noopener noreferrer"},"Mycocl\xE9, G. Fannech\xE8re"))}function Y({label:s}){return e.default.createElement("div",{className:"champis-cles-skeleton","aria-busy":"true","aria-label":s},[0,1,2,3,4,5].map(t=>e.default.createElement("span",{key:t})))}function B(s){let t=(s??"").split("///").map(l=>l.trim()).filter(Boolean);return t.length?t:[s??""]}function pe(s){return s.type==="link"&&s.external&&/^https?:\/\//i.test(s.value??"")}function me(s){return s.type==="step"||s.type==="section"}function ue(s){return B(s.text)[0]}function Z({language:s="",routing:t=!0}){let{keys:l,status:a,reload:c}=oe(),[r,m]=(0,e.useState)(""),[p,k]=(0,e.useState)(s),[u,C]=(0,e.useState)(E);(0,e.useEffect)(()=>k(s),[s]);let[x,f]=(0,e.useState)(()=>{let n=t&&window.location.hash.match(P);return n?Number(n[1]):null}),y=(0,e.useRef)(!1),h=(0,e.useRef)(null);(0,e.useEffect)(()=>{if(!t)return;let n=()=>{let i=window.location.hash.match(P);f(i?Number(i[1]):null)};return window.addEventListener("hashchange",n),()=>window.removeEventListener("hashchange",n)},[t]);let v=(0,e.useCallback)(()=>{let n=h.current;n&&n.getBoundingClientRect().top<0&&n.scrollIntoView({block:"start"})},[]),$=(0,e.useRef)(!1);(0,e.useEffect)(()=>{$.current&&v(),$.current=!0},[x,v]);let N=(n,i)=>{y.current=!0,t||(n.preventDefault(),f(i))},L=()=>{t?y.current?(y.current=!1,window.history.back()):(window.history.pushState(null,"",window.location.pathname+window.location.search),f(null)):f(null)},b=(0,e.useMemo)(()=>ce(l),[l]),d=(0,e.useMemo)(()=>{let n=K(r).split(/\s+/).filter(Boolean);return l.filter(i=>{if(p&&i.language!==p)return!1;let o=K(`${i.title} ${i.author??""} ${i.language??""}`);return n.every(z=>o.includes(z))})},[l,r,p]);if(x!==null)return e.default.createElement("div",{className:"champis-cles-root",ref:h},e.default.createElement(he,{key:x,id:x,onClose:L,onStep:v}));if(a==="loading")return e.default.createElement("div",{className:"champis-cles-root",ref:h},e.default.createElement(Y,{label:"Chargement des cl\xE9s"}));if(a==="error")return e.default.createElement("div",{className:"champis-cles-root",ref:h},e.default.createElement("p",null,"Les cl\xE9s de d\xE9termination n'ont pas pu \xEAtre charg\xE9es depuis champis.net."),e.default.createElement("button",{type:"button",className:"champis-cles-button",onClick:c},"R\xE9essayer"));let w=d.slice(0,u),M=d.length!==l.length;return e.default.createElement("div",{className:"champis-cles-root",ref:h},e.default.createElement("div",{className:"champis-cles-toolbar"},e.default.createElement("input",{type:"search","aria-label":"Chercher une cl\xE9",placeholder:"Chercher par titre ou auteur\u2026",value:r,onChange:n=>{m(n.target.value),C(E)}}),e.default.createElement("select",{"aria-label":"Langue des cl\xE9s",value:p,onChange:n=>{k(n.target.value),C(E)}},e.default.createElement("option",{value:""},"Toutes les langues"),p&&!b.some(n=>n.language===p)&&e.default.createElement("option",{value:p},p," (0)"),b.map(({language:n,count:i})=>e.default.createElement("option",{key:n,value:n},n," (",i,")")))),e.default.createElement("p",{className:"champis-cles-summary","aria-live":"polite"},M?`${V(d.length,"cl\xE9","cl\xE9s")} sur ${l.length}`:V(l.length,"cl\xE9","cl\xE9s")," \xB7 ",e.default.createElement(W,null)),d.length===0?e.default.createElement("p",null,"Aucune cl\xE9 ne correspond \xE0 cette recherche."):e.default.createElement("ul",{className:"champis-cles-list"},w.map(n=>{let i=[n.author,n.language].filter(Boolean).join(" \xB7 ");return e.default.createElement("li",{key:n.id},e.default.createElement("a",{href:`#cle-${n.id}`,onClick:o=>N(o,n.id)},e.default.createElement("span",{className:"champis-cles-list-text"},e.default.createElement("span",{className:"champis-cles-list-title"},n.title),i&&e.default.createElement("span",{className:"champis-cles-muted"},i)),e.default.createElement(g,{name:"next"})))})),w.length<d.length&&e.default.createElement("div",{className:"champis-cles-more"},e.default.createElement("span",null,w.length," sur ",d.length),e.default.createElement("button",{type:"button",className:"champis-cles-button",onClick:()=>C(n=>n+E)},e.default.createElement(g,{name:"more"}),"Afficher plus")))}var S=new Map;function U(s){return s?{section:s.content.startSection,step:"1"}:null}function he({id:s,onClose:t,onStep:l}){let[a,c]=(0,e.useState)(()=>S.get(s)??null),[r,m]=(0,e.useState)(()=>S.has(s)?"ready":"loading"),[p,k]=(0,e.useState)(()=>U(S.get(s))),[u,C]=(0,e.useState)([]),[x,f]=(0,e.useState)(!1),y=(0,e.useRef)(null),h=(0,e.useCallback)(()=>{if(S.has(s))return;let i=!0;return m("loading"),fetch(`${A()}/api/champis-keys/${s}`).then(o=>{if(o.status===404)return null;if(!o.ok)throw new Error(`HTTP ${o.status}`);return o.json()}).then(o=>{if(i){if(!o||!o.data){m("notFound");return}S.set(s,o.data),c(o.data),k(U(o.data)),m("ready")}}).catch(()=>i&&m("error")),()=>{i=!1}},[s]);(0,e.useEffect)(()=>h(),[h]);let v=(i,o)=>{k(i),C(o),f(!1),y.current?.focus({preventScroll:!0}),l()},$=i=>{let{target:o}=i,z=o.type==="section"?{section:o.value,step:"1"}:{section:p.section,step:o.value};if(!a.content.sections[z.section]?.steps?.[z.step]){f(!0);return}v(z,[...u,{position:p,choice:i}])},N=i=>v(u[i].position,u.slice(0,i)),L=e.default.createElement("button",{type:"button",className:"champis-cles-link",onClick:t},e.default.createElement(g,{name:"back"}),"Toutes les cl\xE9s");if(r==="loading")return e.default.createElement(e.default.Fragment,null,L,e.default.createElement(Y,{label:"Chargement de la cl\xE9"}));if(r==="notFound"||r==="error")return e.default.createElement(e.default.Fragment,null,L,e.default.createElement("p",null,r==="notFound"?"Cette cl\xE9 n'existe pas ou n'est pas en acc\xE8s libre sur champis.net.":"Cette cl\xE9 n'a pas pu \xEAtre charg\xE9e depuis champis.net."),r==="error"&&e.default.createElement("button",{type:"button",className:"champis-cles-button",onClick:h},"R\xE9essayer"));let{content:b}=a,d=b.sections[p.section],w=d?.steps?.[p.step]??[],M=[a.author,a.language].filter(Boolean).join(" \xB7 "),n=p.step==="1"?d?.title:null;return e.default.createElement(e.default.Fragment,null,L,e.default.createElement("h3",{className:"champis-cles-title"},a.title),e.default.createElement("p",{className:"champis-cles-muted champis-cles-details"},M&&`${M} \xB7 `,e.default.createElement("a",{href:`${A()}/d/${a.id}`,target:"_blank",rel:"noopener noreferrer"},"Voir sur champis.net")),u.length===0&&b.title&&b.title!==a.title&&e.default.createElement("p",{className:"champis-cles-muted"},b.title),u.length>0&&e.default.createElement("div",{className:"champis-cles-nav"},e.default.createElement("button",{type:"button",className:"champis-cles-button",onClick:()=>N(u.length-1)},e.default.createElement(g,{name:"back"}),"Retour"),e.default.createElement("button",{type:"button",className:"champis-cles-button",onClick:()=>N(0)},e.default.createElement(g,{name:"restart"}),"Recommencer"),e.default.createElement("details",{className:"champis-cles-path"},e.default.createElement("summary",null,V(u.length,"choix fait","choix faits")),e.default.createElement("ol",null,u.map((i,o)=>e.default.createElement("li",{key:o},e.default.createElement("button",{type:"button",className:"champis-cles-link",onClick:()=>N(o)},ue(i.choice))))))),e.default.createElement("div",{className:"champis-cles-step",ref:y,tabIndex:-1},n&&e.default.createElement("p",{className:"champis-cles-section"},n),e.default.createElement("ul",{className:"champis-cles-choices"},w.map((i,o)=>e.default.createElement("li",{key:`${p.section}-${p.step}-${o}`},e.default.createElement(de,{choice:i,onChoose:()=>$(i)})))),x&&e.default.createElement("p",{className:"champis-cles-missing",role:"alert"},"Cette \xE9tape manque dans la cl\xE9 d'origine."),w.some(i=>i.target.type==="conclusion")&&e.default.createElement("p",{className:"champis-cles-muted"},"Un r\xE9sultat \xE0 v\xE9rifier : ne consommez jamais un champignon sur cette seule base.")),e.default.createElement("p",{className:"champis-cles-muted champis-cles-source"},e.default.createElement(W,null)))}function de({choice:s,onChoose:t}){let{target:l}=s,a=B(s.text),c=e.default.createElement("span",{className:"champis-cles-choice-text"},a.map((r,m)=>e.default.createElement("span",{key:m,className:"champis-cles-paragraph"},m===0&&s.letter&&e.default.createElement("strong",null,s.letter,". "),r)),s.note&&B(s.note).map((r,m)=>e.default.createElement("span",{key:`note-${m}`,className:"champis-cles-paragraph champis-cles-muted"},r)),l.type==="conclusion"&&l.value&&e.default.createElement("span",{className:"champis-cles-result"},e.default.createElement(g,{name:"flag"}),l.value));return me(l)?e.default.createElement("button",{type:"button",className:"champis-cles-choice",onClick:t},c,e.default.createElement(g,{name:"next"})):e.default.createElement("div",{className:"champis-cles-choice champis-cles-choice--end"},c,pe(l)&&e.default.createElement("a",{href:l.value,target:"_blank",rel:"noopener noreferrer",className:"champis-cles-open-link"},e.default.createElement(g,{name:"external"}),"Ouvrir le lien"))}var J=`/*
 * Styles du widget [champis-cles] (cles-widget.jsx), embarqu\xE9s dans cles.js
 * et ajout\xE9s une fois \xE0 la page ; dans l'\xE9diteur, l'editorStyle du bloc. Les
 * m\xEAmes choix que expo.css (voir son en-t\xEAte) : le th\xE8me donne la police et
 * les couleurs, le widget fixe la taille du texte, les champs, les boutons
 * et les listes, que tous les th\xE8mes ne r\xE8glent pas ou r\xE8glent pour autre
 * chose. La couleur du texte plut\xF4t que celle des liens pour les boutons et
 * les choix : celle des liens peut \xEAtre illisible en grand (jaune sur blanc
 * sur vesnalpes.ch).
 */

.champis-cles-root {
    container-type: inline-size;
    font-size: clamp(14px, 1em, 18px);
    font-weight: normal;
    line-height: 1.5;
    text-align: left;
}

.champis-cles-root p {
    margin: 0 0 1em;
    padding: 0;
}

.champis-cles-muted {
    opacity: 0.8;
    font-size: 0.92em;
}

.champis-cles-toolbar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.5em 1em;
    margin: 0 0 0.75em;
}

/* Pas de couleur de texte ni de fond : ceux du navigateur restent lisibles
   l'un sur l'autre, y compris sur un th\xE8me sombre. */
.champis-cles-toolbar input[type="search"],
.champis-cles-toolbar select {
    box-sizing: border-box;
    height: auto;
    min-height: 2.5em;
    margin: 0;
    padding: 0.35em 0.6em;
    border: 1px solid rgba(128, 128, 128, 0.5);
    border-radius: 4px;
    font: inherit;
}

.champis-cles-toolbar input[type="search"] {
    flex: 1 1 16em;
    max-width: 25em;
}

.champis-cles-toolbar select {
    width: auto;
    max-width: 100%;
}

.champis-cles-root .champis-cles-summary {
    font-size: 0.9em;
}

.champis-cles-root button.champis-cles-button {
    all: unset;
    box-sizing: border-box;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.35em;
    min-height: 2.5em;
    padding: 0.35em 0.8em;
    border: 1px solid rgba(128, 128, 128, 0.5);
    border-radius: 4px;
    cursor: pointer;
}

.champis-cles-root button.champis-cles-button:hover {
    background: rgba(128, 128, 128, 0.15);
}

/* \xAB Toutes les cl\xE9s \xBB et les \xE9tapes du parcours : des liens, en apparence. */
.champis-cles-root button.champis-cles-link {
    all: unset;
    box-sizing: border-box;
    display: inline-flex;
    align-items: center;
    gap: 0.3em;
    cursor: pointer;
    text-decoration: underline;
    text-underline-offset: 0.15em;
}

.champis-cles-root button:focus-visible,
.champis-cles-root .champis-cles-list a:focus-visible {
    outline: 2px solid currentColor;
    outline-offset: 2px;
}

.champis-cles-root svg {
    flex: none;
    width: 1.25em;
    height: 1.25em;
    fill: currentColor;
}

/* La liste des cl\xE9s : des lignes s\xE9par\xE9es d'un trait, chacune un lien. */
.champis-cles-root ul.champis-cles-list,
.champis-cles-root ul.champis-cles-choices,
.champis-cles-path ol {
    margin: 0 0 1em;
    padding: 0;
    list-style: none;
}

.champis-cles-root .champis-cles-list li,
.champis-cles-root .champis-cles-choices li {
    margin: 0;
    padding: 0;
}

.champis-cles-root .champis-cles-list li::before,
.champis-cles-root .champis-cles-choices li::before {
    content: none;
}

.champis-cles-root .champis-cles-list a {
    display: flex;
    align-items: center;
    gap: 0.5em;
    padding: 0.55em 0.3em;
    border-bottom: 1px solid rgba(128, 128, 128, 0.35);
    color: inherit;
    text-decoration: none;
    box-shadow: none;
}

.champis-cles-root .champis-cles-list li:first-child a {
    border-top: 1px solid rgba(128, 128, 128, 0.35);
}

.champis-cles-root .champis-cles-list a:hover {
    background: rgba(128, 128, 128, 0.1);
}

.champis-cles-list-text {
    flex: 1;
    min-width: 0;
}

.champis-cles-list-title {
    display: block;
    font-weight: bold;
}

.champis-cles-list-text .champis-cles-muted {
    display: block;
}

.champis-cles-list svg {
    opacity: 0.6;
}

.champis-cles-more {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 0.5em 1em;
    margin: 0 0 1em;
}

.champis-cles-more span {
    opacity: 0.8;
    font-size: 0.9em;
}

/* Une cl\xE9 ouverte. */

.champis-cles-root h3.champis-cles-title {
    margin: 0.75em 0 0.15em;
    padding: 0;
    font-size: 1.25em;
    line-height: 1.3;
    text-transform: none;
    letter-spacing: normal;
}

.champis-cles-root .champis-cles-details {
    margin-bottom: 0.5em;
}

.champis-cles-nav {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.5em;
    margin: 0 0 1em;
}

/* Les choix faits, sous les boutons : d\xE9pli\xE9, il ne les d\xE9place pas. */
.champis-cles-path {
    flex-basis: 100%;
    font-size: 0.92em;
}

.champis-cles-path summary {
    cursor: pointer;
    opacity: 0.8;
}

.champis-cles-path ol {
    margin: 0.4em 0 0;
    padding-left: 1.6em;
    list-style: decimal;
}

.champis-cles-path li {
    margin: 0.2em 0;
}

.champis-cles-step:focus {
    outline: none;
}

.champis-cles-root .champis-cles-section {
    margin-bottom: 0.5em;
    font-weight: bold;
}

/* Un choix : une carte au contour fin, un bouton s'il m\xE8ne plus loin. */
.champis-cles-root .champis-cles-choice {
    all: unset;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    gap: 0.75em;
    width: 100%;
    margin: 0 0 0.5em;
    padding: 0.7em 0.8em 0.7em 1em;
    border: 1px solid rgba(128, 128, 128, 0.5);
    border-radius: 6px;
    line-height: 1.5;
    text-align: left;
    overflow-wrap: anywhere;
}

.champis-cles-root button.champis-cles-choice {
    cursor: pointer;
}

.champis-cles-root button.champis-cles-choice:hover {
    background: rgba(128, 128, 128, 0.12);
}

.champis-cles-root .champis-cles-choice--end {
    flex-direction: column;
    align-items: flex-start;
    background: rgba(128, 128, 128, 0.07);
}

.champis-cles-choice-text {
    flex: 1;
    min-width: 0;
}

.champis-cles-paragraph {
    display: block;
}

.champis-cles-paragraph + .champis-cles-paragraph {
    margin-top: 0.5em;
}

.champis-cles-result {
    display: flex;
    align-items: flex-start;
    gap: 0.35em;
    margin-top: 0.5em;
    font-weight: bold;
    font-style: italic;
}

.champis-cles-result svg {
    margin-top: 0.1em;
}

.champis-cles-open-link {
    display: inline-flex;
    align-items: center;
    gap: 0.3em;
}

.champis-cles-root .champis-cles-missing {
    font-weight: bold;
}

.champis-cles-root .champis-cles-source {
    margin-top: 1.5em;
}

.champis-cles-skeleton span {
    display: block;
    height: 1.4em;
    margin: 0.7em 0;
    border-radius: 4px;
    background: linear-gradient(90deg, rgba(128, 128, 128, 0.12), rgba(128, 128, 128, 0.28), rgba(128, 128, 128, 0.12));
    background-size: 200% 100%;
    animation: champis-cles-shimmer 1.2s linear infinite;
}

.champis-cles-skeleton span:first-child {
    width: 55%;
}

@keyframes champis-cles-shimmer {
    from { background-position: 100% 0; }
    to { background-position: -100% 0; }
}
`;function fe(){if(document.getElementById("champis-cles-styles"))return;let s=document.createElement("style");s.id="champis-cles-styles",s.textContent=J,document.head.appendChild(s)}document.querySelectorAll(".champis-cles").forEach(s=>{fe(),(0,X.createRoot)(s).render(Q.default.createElement(Z,{language:s.getAttribute("data-language")??""}))});})();
