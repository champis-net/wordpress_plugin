(()=>{var se=Object.create;var I=Object.defineProperty;var ae=Object.getOwnPropertyDescriptor;var ie=Object.getOwnPropertyNames;var te=Object.getPrototypeOf,re=Object.prototype.hasOwnProperty;var q=(s,a)=>()=>(a||s((a={exports:{}}).exports,a),a.exports);var ce=(s,a,r,c)=>{if(a&&typeof a=="object"||typeof a=="function")for(let p of ie(a))!re.call(s,p)&&p!==r&&I(s,p,{get:()=>a[p],enumerable:!(c=ae(a,p))||c.enumerable});return s};var g=(s,a,r)=>(r=s!=null?se(te(s)):{},ce(a||!s||!s.__esModule?I(r,"default",{value:s,enumerable:!0}):r,s));var w=q((ye,M)=>{M.exports=window.React});var O=q((we,j)=>{j.exports=window.ReactDOM});var E=q((ve,P)=>{P.exports=window.wp.i18n});var Q=g(w()),Y=g(O());var e=g(w()),t=g(E());function ne(s){return(s??"").toString().normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")}function _(s,a,r){let c=ne(r);return s.replace("{id}",encodeURIComponent(a)).replace("{slug}/",c?`${c}/`:"").replace("{slug}",c)}var L=g(w());function v(s,...a){return s.split(/(%\d+\$s)/).map((r,c)=>{let p=/^%(\d+)\$s$/.exec(r);return p?L.default.createElement(L.default.Fragment,{key:c},a[Number(p[1])-1]):r})}var o=g(E());function U(s){return{Esp\u00E8ce:(0,o.__)("Species","champis-net"),Genre:(0,o.__)("Genus","champis-net"),Famille:(0,o.__)("Family","champis-net"),Ordre:(0,o.__)("Order","champis-net"),Classe:(0,o.__)("Class","champis-net"),Embranchement:(0,o.__)("Phylum","champis-net"),R\u00E8gne:(0,o.__)("Kingdom","champis-net"),"Sous-esp\xE8ce":(0,o.__)("Subspecies","champis-net"),Vari\u00E9t\u00E9:(0,o.__)("Variety","champis-net"),Forme:(0,o.__)("Form","champis-net")}[s]??s}function K(s){return{Valide:(0,o.__)("Accepted","champis-net"),Synonyme:(0,o.__)("Synonym","champis-net")}[s]??s}var oe=3,pe=250,le=["cf.","aff.","sp.","spp.","s.l.","s.str.","subsp.","ssp.","var.","f."];function he({name:s}){return(s??"").split(/\s+/).map((a,r)=>e.default.createElement(e.default.Fragment,{key:r},r>0&&" ",le.includes(a.toLowerCase())?a:e.default.createElement("i",null,a)))}var me="M11.95 18q.525 0 .888-.363t.362-.887-.362-.888-.888-.362-.887.362-.363.888.363.887.887.363m-.9-3.85h1.85q0-.825.188-1.3t1.062-1.3q.65-.65 1.025-1.238T15.55 8.9q0-1.4-1.025-2.15T12.1 6q-1.425 0-2.312.75T8.55 8.55l1.65.65q.125-.45.563-.975T12.1 7.7q.8 0 1.2.438t.4.962q0 .5-.3.938t-.75.812q-1.1.975-1.35 1.475t-.25 1.825M12 22q-2.075 0-3.9-.788t-3.175-2.137T2.788 15.9 2 12t.788-3.9 2.137-3.175T8.1 2.788 12 2t3.9.788 3.175 2.137T21.213 8.1 22 12t-.788 3.9-2.137 3.175-3.175 2.138T12 22";function ue({id:s}){return e.default.createElement("div",{id:s,className:"champis-species-search-help"},e.default.createElement("p",{className:"champis-species-search-help-title"},(0,t.__)("How to search for a species?","champis-net")),e.default.createElement("p",null,(0,t.__)("Type the first letters of the genus, then those of the species, separated by a space, then choose the species from the list.","champis-net")),e.default.createElement("p",null,v((0,t.__)("%1$s for %2$s, type %3$s.","champis-net"),e.default.createElement("strong",null,(0,t.__)("Example:","champis-net")),e.default.createElement("i",null,"Amanita muscaria"),e.default.createElement("kbd",null,"ama musca"))),e.default.createElement("p",null,v((0,t.__)("For a variety or a subspecies, for example %1$s, type %2$s.","champis-net"),e.default.createElement(e.default.Fragment,null,e.default.createElement("i",null,"Amanita muscaria")," var. ",e.default.createElement("i",null,"formosa")),e.default.createElement("kbd",null,"ama musc for"))),e.default.createElement("p",null,v((0,t.__)("%1$s the French names of common species also work, for example \u201Cc\xE8pe de Bordeaux\u201D. In case of a typing mistake, the closest names are suggested.","champis-net"),e.default.createElement("strong",null,(0,t.__)("Note:","champis-net")))))}function de({level:s,htmlFor:a,children:r}){let c=e.default.createElement("label",{className:"champis-species-search-label",htmlFor:a},r);if(s>=2&&s<=6){let p=`h${s}`;return e.default.createElement(p,{className:"champis-species-search-heading"},c)}return c}function ge(){return window.champisSpeciesConfig&&window.champisSpeciesConfig.apiBase||"https://champis.net"}function V({urlTemplate:s,label:a="",headingLevel:r=0}){let[c,p]=(0,e.useState)(""),[h,C]=(0,e.useState)([]),[f,y]=(0,e.useState)("idle"),[J,u]=(0,e.useState)(!1),[d,b]=(0,e.useState)(-1),[A,W]=(0,e.useState)(!1),l=(0,e.useId)(),F=(0,e.useRef)(null);(0,e.useEffect)(()=>{let i=c.trim();if(i.length<oe){C([]),y("idle");return}let n=new AbortController,$=setTimeout(()=>{y("loading"),fetch(`${ge()}/api/col-autocomplete?filter%5Bquery%5D=${encodeURIComponent(i)}`,{signal:n.signal}).then(m=>{if(!m.ok)throw new Error(`HTTP ${m.status}`);return m.json()}).then(m=>{C(m.data??[]),y("ready"),b(-1),u(!0)}).catch(m=>{m.name!=="AbortError"&&y("error")})},pe);return()=>{clearTimeout($),n.abort()}},[c]),(0,e.useEffect)(()=>()=>clearTimeout(F.current),[]);let D=i=>_(s,i.id,i.attributes.pageSlug||i.attributes.canonicalName),X=i=>{window.location.href=D(i)},S=J&&h.length>0,N=h[0]?.attributes.approximate===!0;function Z(i){i.key==="ArrowDown"&&h.length?(i.preventDefault(),u(!0),b(n=>(n+1)%h.length)):i.key==="ArrowUp"&&h.length?(i.preventDefault(),u(!0),b(n=>n<=0?h.length-1:n-1)):i.key==="Escape"&&(u(!1),b(-1))}function R(i){if(i.preventDefault(),f!=="ready")return;if(N&&d<0){u(!0);return}let n=h[d>=0?d:0];n&&X(n)}let x="";return f==="loading"?x=(0,t.__)("Searching\u2026","champis-net"):f==="error"?x=(0,t.__)("The search is not responding right now. Please try again in a moment.","champis-net"):f==="ready"&&h.length===0?x=(0,t.__)("No species found. Type the beginning of the genus and of the species, for example \u201Cama musca\u201D, or a French name, for example \u201Cc\xE8pe de Bordeaux\u201D.","champis-net"):f==="ready"&&N&&(x=(0,t.__)("No exact match: choose from the closest names.","champis-net")),e.default.createElement("form",{className:"champis-species-search-root",role:"search",onSubmit:R},e.default.createElement("div",{className:"champis-species-search-head"},e.default.createElement(de,{level:r,htmlFor:`${l}-input`},a||(0,t.__)("Search for a species","champis-net")),e.default.createElement("button",{type:"button",className:"champis-species-search-help-toggle","aria-label":(0,t.__)("Search help","champis-net"),title:(0,t.__)("Search help","champis-net"),"aria-expanded":A,"aria-controls":`${l}-help`,onClick:()=>W(i=>!i)},e.default.createElement("svg",{viewBox:"0 0 24 24","aria-hidden":"true",focusable:"false"},e.default.createElement("path",{d:me})))),A&&e.default.createElement(ue,{id:`${l}-help`}),e.default.createElement("div",{className:"champis-species-search-field"},e.default.createElement("input",{id:`${l}-input`,type:"search",role:"combobox","aria-autocomplete":"list","aria-expanded":S,"aria-controls":`${l}-list`,"aria-activedescendant":S&&d>=0?`${l}-${d}`:void 0,"aria-describedby":`${l}-status`,autoComplete:"off",spellCheck:"false",placeholder:(0,t.__)("E.g. ama musca","champis-net"),value:c,onChange:i=>{p(i.target.value),u(!0)},onKeyDown:Z,onFocus:()=>u(!0),onBlur:()=>{F.current=setTimeout(()=>u(!1),150)}}),e.default.createElement("ul",{id:`${l}-list`,role:"listbox","aria-label":(0,t.__)("Species found","champis-net"),hidden:!S,className:"champis-species-search-list"},N&&e.default.createElement("li",{role:"presentation",className:"champis-species-search-approximate"},(0,t.__)("No exact match. Did you mean:","champis-net")),h.map((i,n)=>{let{canonicalName:$,scientificName:m,author:z,rank:k,status:T,frenchName:B}=i.attributes,H=[k&&k!=="Esp\xE8ce"?U(k):"",T&&T!=="Valide"?K(T):""].filter(Boolean);return e.default.createElement("li",{key:i.id,id:`${l}-${n}`,role:"option","aria-selected":n===d,className:n===d?"is-active":void 0,onMouseDown:ee=>ee.preventDefault(),onMouseEnter:()=>b(n)},e.default.createElement("a",{href:D(i),tabIndex:-1},B&&e.default.createElement(e.default.Fragment,null,e.default.createElement("span",{className:"champis-species-search-french"},B)," "),e.default.createElement(he,{name:$||m}),z?.trim()&&` ${z.trim()}`,H.length>0&&e.default.createElement("span",{className:"champis-species-search-extra"}," ",H.join(" \xB7 "))))}))),e.default.createElement("p",{id:`${l}-status`,className:"champis-species-search-status","aria-live":"polite"},x))}var G=`/*
 * Styles de la recherche d'esp\xE8ce (species-search.jsx), embarqu\xE9s dans
 * species-search.js et ajout\xE9s une fois \xE0 la page. Le th\xE8me donne sa police
 * et ses couleurs ; le champ et la liste des suggestions sont fix\xE9s ici,
 * comme ceux de la liste d'une exposition (expo.css) : tous les th\xE8mes ne
 * s'en chargent pas.
 */

.champis-species-search-root {
    font-size: clamp(14px, 1em, 18px);
    line-height: 1.5;
    text-align: left;
    margin: 0;
}

/* Le libell\xE9, suivi du bouton \xAB ? \xBB de l'aide. */
.champis-species-search-head {
    display: flex;
    align-items: center;
    gap: 0.35em;
    margin: 0 0 0.35em;
}

.champis-species-search-label {
    margin: 0;
    font-weight: 600;
}

/* Le libell\xE9 dans un titre (<h2>...) : celui-ci donne la taille, la police
   et la graisse, comme aux autres titres du th\xE8me ; seules ses marges sont
   retir\xE9es, l'en-t\xEAte de la recherche s'en charge. */
.champis-species-search-root .champis-species-search-heading {
    margin: 0;
}

.champis-species-search-heading .champis-species-search-label {
    font: inherit;
    letter-spacing: inherit;
    text-transform: inherit;
}

.champis-species-search-root .champis-species-search-help-toggle {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 1.75em;
    height: 1.75em;
    margin: 0;
    padding: 0;
    border: 0;
    border-radius: 50%;
    background: none;
    color: inherit;
    opacity: 0.7;
    cursor: pointer;
}

.champis-species-search-root .champis-species-search-help-toggle:hover,
.champis-species-search-root .champis-species-search-help-toggle[aria-expanded="true"] {
    opacity: 1;
}

.champis-species-search-help-toggle svg {
    width: 1.25em;
    height: 1.25em;
    fill: currentColor;
}

.champis-species-search-help {
    max-width: 32em;
    margin: 0 0 0.6em;
    padding: 0.6em 0.9em;
    border: 1px solid rgba(128, 128, 128, 0.35);
    border-radius: 4px;
    font-size: 0.9em;
}

.champis-species-search-root .champis-species-search-help p {
    margin: 0.35em 0;
}

.champis-species-search-root .champis-species-search-help .champis-species-search-help-title {
    margin-top: 0;
    font-weight: 600;
}

.champis-species-search-help kbd {
    padding: 0.05em 0.35em;
    border: 1px solid rgba(128, 128, 128, 0.5);
    border-radius: 3px;
    font-family: inherit;
    font-size: 0.95em;
    background: rgba(128, 128, 128, 0.1);
}

/* La liste des suggestions sous le champ, par-dessus la suite de la page. */
.champis-species-search-field {
    position: relative;
    max-width: 32em;
}

/* Pas de couleur de texte ni de fond pour le champ : ceux du navigateur
   restent lisibles l'un sur l'autre, y compris sur un th\xE8me sombre. */
.champis-species-search-field input[type="search"] {
    box-sizing: border-box;
    width: 100%;
    height: auto;
    min-height: 2.75em;
    margin: 0;
    padding: 0.45em 0.75em;
    border: 1px solid rgba(128, 128, 128, 0.6);
    border-radius: 4px;
    font: inherit;
}

/* Plus pr\xE9cis que les listes du th\xE8me (retrait, puces, marges). */
.champis-species-search-root .champis-species-search-list {
    position: absolute;
    z-index: 50;
    top: calc(100% + 2px);
    left: 0;
    right: 0;
    max-height: min(22em, 60vh);
    overflow-y: auto;
    margin: 0;
    padding: 0.25em 0;
    padding-inline-start: 0;
    list-style: none;
    background: Canvas;
    color: CanvasText;
    border: 1px solid rgba(128, 128, 128, 0.5);
    border-radius: 4px;
    box-shadow: 0 6px 18px rgba(0, 0, 0, 0.15);
}

.champis-species-search-root .champis-species-search-list[hidden] {
    display: none;
}

.champis-species-search-root .champis-species-search-list li {
    margin: 0;
    padding: 0;
}

.champis-species-search-list a {
    display: block;
    padding: 0.4em 0.75em;
    color: inherit;
    text-decoration: none;
}

.champis-species-search-list li.is-active a,
.champis-species-search-list a:hover {
    background: rgba(128, 128, 128, 0.15);
}

/* Le nom fran\xE7ais par lequel l'esp\xE8ce a \xE9t\xE9 trouv\xE9e, avant le scientifique. */
.champis-species-search-french {
    font-weight: 600;
}

/* Au-dessus des noms les plus proches, quand rien ne correspond. */
.champis-species-search-root .champis-species-search-list .champis-species-search-approximate {
    /* 0.75em des noms, dans cette taille-ci. */
    padding: 0.4em 0.83em;
    opacity: 0.8;
    font-size: 0.9em;
}

.champis-species-search-extra {
    opacity: 0.7;
    font-size: 0.85em;
}

.champis-species-search-root .champis-species-search-status {
    min-height: 1.5em;
    margin: 0.35em 0 0;
    opacity: 0.8;
    font-size: 0.9em;
}

.champis-species-search-root .champis-species-search-status:empty {
    min-height: 0;
}
`;function be(){if(document.getElementById("champis-species-search-styles"))return;let s=document.createElement("style");s.id="champis-species-search-styles",s.textContent=G,document.head.appendChild(s)}document.querySelectorAll(".champis-species-search").forEach(s=>{let a=s.getAttribute("data-species-url")?.replace("/species/{id}","/taxon/{id}");a&&(be(),(0,Y.createRoot)(s).render(Q.default.createElement(V,{urlTemplate:a,label:s.getAttribute("data-label")||void 0,headingLevel:parseInt(s.getAttribute("data-heading"),10)||0})))});})();
