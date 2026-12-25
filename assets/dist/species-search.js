(()=>{var ie=Object.create;var H=Object.defineProperty;var ae=Object.getOwnPropertyDescriptor;var te=Object.getOwnPropertyNames;var re=Object.getPrototypeOf,ce=Object.prototype.hasOwnProperty;var T=(s,i)=>()=>(i||s((i={exports:{}}).exports,i),i.exports);var ne=(s,i,t,o)=>{if(i&&typeof i=="object"||typeof i=="function")for(let n of te(i))!ce.call(s,n)&&n!==t&&H(s,n,{get:()=>i[n],enumerable:!(o=ae(i,n))||o.enumerable});return s};var g=(s,i,t)=>(t=s!=null?ie(re(s)):{},ne(i||!s||!s.__esModule?H(t,"default",{value:s,enumerable:!0}):t,s));var w=T((we,I)=>{I.exports=window.React});var U=T((ve,B)=>{B.exports=window.ReactDOM});var E=T((Se,M)=>{M.exports=window.wp.i18n});var K=g(w()),V=g(U());var e=g(w()),r=g(E());function oe(s){return(s??"").toString().normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")}function O(s,i,t){let o=oe(t);return s.replace("{id}",encodeURIComponent(i)).replace("{slug}/",o?`${o}/`:"").replace("{slug}",o)}var L=g(w());function v(s,...i){return s.split(/(%\d+\$s)/).map((t,o)=>{let n=/^%(\d+)\$s$/.exec(t);return n?L.default.createElement(L.default.Fragment,{key:o},i[Number(n[1])-1]):t})}var p=g(E());function P(s){return{Esp\u00E8ce:(0,p.__)("Species","champis-net"),Genre:(0,p.__)("Genus","champis-net"),Famille:(0,p.__)("Family","champis-net"),Ordre:(0,p.__)("Order","champis-net"),Classe:(0,p.__)("Class","champis-net"),Embranchement:(0,p.__)("Phylum","champis-net"),R\u00E8gne:(0,p.__)("Kingdom","champis-net"),"Sous-esp\xE8ce":(0,p.__)("Subspecies","champis-net"),Vari\u00E9t\u00E9:(0,p.__)("Variety","champis-net"),Forme:(0,p.__)("Form","champis-net")}[s]??s}function _(s){return{Valide:(0,p.__)("Accepted","champis-net"),Synonyme:(0,p.__)("Synonym","champis-net")}[s]??s}var pe=3,le=250,he=["cf.","aff.","sp.","spp.","s.l.","s.str.","subsp.","ssp.","var.","f."];function me({name:s}){return(s??"").split(/\s+/).map((i,t)=>e.default.createElement(e.default.Fragment,{key:t},t>0&&" ",he.includes(i.toLowerCase())?i:e.default.createElement("i",null,i)))}var ue="M11.95 18q.525 0 .888-.363t.362-.887-.362-.888-.888-.362-.887.362-.363.888.363.887.887.363m-.9-3.85h1.85q0-.825.188-1.3t1.062-1.3q.65-.65 1.025-1.238T15.55 8.9q0-1.4-1.025-2.15T12.1 6q-1.425 0-2.312.75T8.55 8.55l1.65.65q.125-.45.563-.975T12.1 7.7q.8 0 1.2.438t.4.962q0 .5-.3.938t-.75.812q-1.1.975-1.35 1.475t-.25 1.825M12 22q-2.075 0-3.9-.788t-3.175-2.137T2.788 15.9 2 12t.788-3.9 2.137-3.175T8.1 2.788 12 2t3.9.788 3.175 2.137T21.213 8.1 22 12t-.788 3.9-2.137 3.175-3.175 2.138T12 22";function de({id:s}){return e.default.createElement("div",{id:s,className:"champis-species-search-help"},e.default.createElement("p",{className:"champis-species-search-help-title"},(0,r.__)("How to search for a species?","champis-net")),e.default.createElement("p",null,(0,r.__)("Type the first letters of the genus, then those of the species, separated by a space, then choose the species from the list.","champis-net")),e.default.createElement("p",null,v((0,r.__)("%1$s for %2$s, type %3$s.","champis-net"),e.default.createElement("strong",null,(0,r.__)("Example:","champis-net")),e.default.createElement("i",null,"Amanita muscaria"),e.default.createElement("kbd",null,"ama musca"))),e.default.createElement("p",null,v((0,r.__)("For a variety or a subspecies, for example %1$s, type %2$s.","champis-net"),e.default.createElement(e.default.Fragment,null,e.default.createElement("i",null,"Amanita muscaria")," var. ",e.default.createElement("i",null,"formosa")),e.default.createElement("kbd",null,"ama musc for"))),e.default.createElement("p",null,v((0,r.__)("%1$s the search only works with scientific names, not with common names.","champis-net"),e.default.createElement("strong",null,(0,r.__)("Note:","champis-net")))))}function ge({level:s,htmlFor:i,children:t}){let o=e.default.createElement("label",{className:"champis-species-search-label",htmlFor:i},t);if(s>=2&&s<=6){let n=`h${s}`;return e.default.createElement(n,{className:"champis-species-search-heading"},o)}return o}function fe(){return window.champisSpeciesConfig&&window.champisSpeciesConfig.apiBase||"https://champis.net"}function j({urlTemplate:s,source:i="gbif",label:t="",headingLevel:o=0}){let[n,Q]=(0,e.useState)(""),[m,q]=(0,e.useState)([]),[f,x]=(0,e.useState)("idle"),[Y,u]=(0,e.useState)(!1),[d,b]=(0,e.useState)(-1),[A,J]=(0,e.useState)(!1),[W,X]=(0,e.useState)(!1),l=(0,e.useId)(),C=(0,e.useRef)(null);(0,e.useEffect)(()=>{let a=n.trim();if(a.length<pe){q([]),x("idle");return}let c=new AbortController,$=setTimeout(()=>{x("loading"),fetch(`${fe()}/api/${i==="col"?"col":"species"}-autocomplete?filter%5Bquery%5D=${encodeURIComponent(a)}`,{signal:c.signal}).then(h=>{if(!h.ok)throw new Error(`HTTP ${h.status}`);return h.json()}).then(h=>{q(h.data??[]),X(!!h.meta?.gbifUnavailable),x("ready"),b(-1),u(!0)}).catch(h=>{h.name!=="AbortError"&&x("error")})},le);return()=>{clearTimeout($),c.abort()}},[n,i]),(0,e.useEffect)(()=>()=>clearTimeout(C.current),[]);let F=a=>O(s,a.id,a.attributes.pageSlug||a.attributes.canonicalName),Z=a=>{window.location.href=F(a)},S=Y&&m.length>0;function R(a){a.key==="ArrowDown"&&m.length?(a.preventDefault(),u(!0),b(c=>(c+1)%m.length)):a.key==="ArrowUp"&&m.length?(a.preventDefault(),u(!0),b(c=>c<=0?m.length-1:c-1)):a.key==="Escape"&&(u(!1),b(-1))}function ee(a){a.preventDefault();let c=m[d>=0?d:0];c&&f==="ready"&&Z(c)}let y="";return f==="loading"?y=(0,r.__)("Searching\u2026","champis-net"):f==="error"?y=(0,r.__)("The search is not responding right now. Please try again in a moment.","champis-net"):f==="ready"&&m.length===0?y=(0,r.__)("No species found. Type the beginning of the genus and of the species of a scientific name, for example \u201Cama musca\u201D.","champis-net"):f==="ready"&&W&&(y=(0,r.__)("GBIF is not responding: only the species already on champis.net are suggested.","champis-net")),e.default.createElement("form",{className:"champis-species-search-root",role:"search",onSubmit:ee},e.default.createElement("div",{className:"champis-species-search-head"},e.default.createElement(ge,{level:o,htmlFor:`${l}-input`},t||(0,r.__)("Search for a species","champis-net")),e.default.createElement("button",{type:"button",className:"champis-species-search-help-toggle","aria-label":(0,r.__)("Search help","champis-net"),title:(0,r.__)("Search help","champis-net"),"aria-expanded":A,"aria-controls":`${l}-help`,onClick:()=>J(a=>!a)},e.default.createElement("svg",{viewBox:"0 0 24 24","aria-hidden":"true",focusable:"false"},e.default.createElement("path",{d:ue})))),A&&e.default.createElement(de,{id:`${l}-help`}),e.default.createElement("div",{className:"champis-species-search-field"},e.default.createElement("input",{id:`${l}-input`,type:"search",role:"combobox","aria-autocomplete":"list","aria-expanded":S,"aria-controls":`${l}-list`,"aria-activedescendant":S&&d>=0?`${l}-${d}`:void 0,"aria-describedby":`${l}-status`,autoComplete:"off",spellCheck:"false",placeholder:(0,r.__)("E.g. ama musca","champis-net"),value:n,onChange:a=>{Q(a.target.value),u(!0)},onKeyDown:R,onFocus:()=>u(!0),onBlur:()=>{C.current=setTimeout(()=>u(!1),150)}}),e.default.createElement("ul",{id:`${l}-list`,role:"listbox","aria-label":(0,r.__)("Species found","champis-net"),hidden:!S,className:"champis-species-search-list"},m.map((a,c)=>{let{canonicalName:$,scientificName:h,author:D,rank:N,status:k}=a.attributes,z=[N&&N!=="Esp\xE8ce"?P(N):"",k&&k!=="Valide"?_(k):""].filter(Boolean);return e.default.createElement("li",{key:a.id,id:`${l}-${c}`,role:"option","aria-selected":c===d,className:c===d?"is-active":void 0,onMouseDown:se=>se.preventDefault(),onMouseEnter:()=>b(c)},e.default.createElement("a",{href:F(a),tabIndex:-1},e.default.createElement(me,{name:$||h}),D?.trim()&&` ${D.trim()}`,z.length>0&&e.default.createElement("span",{className:"champis-species-search-extra"}," ",z.join(" \xB7 "))))}))),e.default.createElement("p",{id:`${l}-status`,className:"champis-species-search-status","aria-live":"polite"},y))}var G=`/*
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
`;function ye(){if(document.getElementById("champis-species-search-styles"))return;let s=document.createElement("style");s.id="champis-species-search-styles",s.textContent=G,document.head.appendChild(s)}document.querySelectorAll(".champis-species-search").forEach(s=>{let i=s.getAttribute("data-species-url");i&&(ye(),(0,V.createRoot)(s).render(K.default.createElement(j,{urlTemplate:i,source:s.getAttribute("data-source")||void 0,label:s.getAttribute("data-label")||void 0,headingLevel:parseInt(s.getAttribute("data-heading"),10)||0})))});})();
