(()=>{var Q=Object.create;var C=Object.defineProperty;var V=Object.getOwnPropertyDescriptor;var Y=Object.getOwnPropertyNames;var J=Object.getPrototypeOf,W=Object.prototype.hasOwnProperty;var z=(s,i)=>()=>(i||s((i={exports:{}}).exports,i),i.exports);var X=(s,i,r,n)=>{if(i&&typeof i=="object"||typeof i=="function")for(let c of Y(i))!W.call(s,c)&&c!==r&&C(s,c,{get:()=>i[c],enumerable:!(n=V(i,c))||n.enumerable});return s};var v=(s,i,r)=>(r=s!=null?Q(J(s)):{},X(i||!s||!s.__esModule?C(r,"default",{value:s,enumerable:!0}):r,s));var w=z((ne,A)=>{A.exports=window.React});var D=z((le,E)=>{E.exports=window.ReactDOM});var U=v(w()),M=v(D());var e=v(w());function Z(s){return(s??"").toString().normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")}function L(s,i,r){let n=Z(r);return s.replace("{id}",encodeURIComponent(i)).replace("{slug}/",n?`${n}/`:"").replace("{slug}",n)}var R=3,ee=250,se=["cf.","aff.","sp.","spp.","s.l.","s.str.","subsp.","ssp.","var.","f."];function ie({name:s}){return(s??"").split(/\s+/).map((i,r)=>e.default.createElement(e.default.Fragment,{key:r},r>0&&" ",se.includes(i.toLowerCase())?i:e.default.createElement("i",null,i)))}var ae="M11.95 18q.525 0 .888-.363t.362-.887-.362-.888-.888-.362-.887.362-.363.888.363.887.887.363m-.9-3.85h1.85q0-.825.188-1.3t1.062-1.3q.65-.65 1.025-1.238T15.55 8.9q0-1.4-1.025-2.15T12.1 6q-1.425 0-2.312.75T8.55 8.55l1.65.65q.125-.45.563-.975T12.1 7.7q.8 0 1.2.438t.4.962q0 .5-.3.938t-.75.812q-1.1.975-1.35 1.475t-.25 1.825M12 22q-2.075 0-3.9-.788t-3.175-2.137T2.788 15.9 2 12t.788-3.9 2.137-3.175T8.1 2.788 12 2t3.9.788 3.175 2.137T21.213 8.1 22 12t-.788 3.9-2.137 3.175-3.175 2.138T12 22";function te({id:s}){return e.default.createElement("div",{id:s,className:"champis-species-search-help"},e.default.createElement("p",{className:"champis-species-search-help-title"},"Comment chercher une esp\xE8ce ?"),e.default.createElement("p",null,"Tapez les premi\xE8res lettres du genre, puis celles de l\u2019esp\xE8ce, s\xE9par\xE9es par une espace, puis choisissez l\u2019esp\xE8ce dans la liste."),e.default.createElement("p",null,e.default.createElement("strong",null,"Exemple :")," pour ",e.default.createElement("i",null,"Amanita muscaria"),", tapez ",e.default.createElement("kbd",null,"ama musca"),"."),e.default.createElement("p",null,"Pour une vari\xE9t\xE9 ou une sous-esp\xE8ce, par exemple ",e.default.createElement("i",null,"Amanita muscaria")," var. ",e.default.createElement("i",null,"formosa"),", tapez ",e.default.createElement("kbd",null,"ama musc for"),"."),e.default.createElement("p",null,e.default.createElement("strong",null,"Remarque :")," la recherche ne fonctionne qu\u2019avec les noms scientifiques, pas avec les noms fran\xE7ais (\xAB c\xE8pe \xBB, \xAB girolle \xBB\u2026)."))}function re(){return window.champisSpeciesConfig&&window.champisSpeciesConfig.apiBase||"https://champis.net"}function B({urlTemplate:s,label:i="Chercher une esp\xE8ce"}){let[r,n]=(0,e.useState)(""),[c,T]=(0,e.useState)([]),[m,g]=(0,e.useState)("idle"),[j,l]=(0,e.useState)(!1),[h,u]=(0,e.useState)(-1),[k,F]=(0,e.useState)(!1),[H,P]=(0,e.useState)(!1),o=(0,e.useId)(),q=(0,e.useRef)(null);(0,e.useEffect)(()=>{let a=r.trim();if(a.length<R){T([]),g("idle");return}let t=new AbortController,b=setTimeout(()=>{g("loading"),fetch(`${re()}/api/species-autocomplete?filter%5Bquery%5D=${encodeURIComponent(a)}`,{signal:t.signal}).then(p=>{if(!p.ok)throw new Error(`HTTP ${p.status}`);return p.json()}).then(p=>{T(p.data??[]),P(!!p.meta?.gbifUnavailable),g("ready"),u(-1),l(!0)}).catch(p=>{p.name!=="AbortError"&&g("error")})},ee);return()=>{clearTimeout(b),t.abort()}},[r]),(0,e.useEffect)(()=>()=>clearTimeout(q.current),[]);let N=a=>L(s,a.id,a.attributes.pageSlug||a.attributes.canonicalName),O=a=>{window.location.href=N(a)},f=j&&c.length>0;function G(a){a.key==="ArrowDown"&&c.length?(a.preventDefault(),l(!0),u(t=>(t+1)%c.length)):a.key==="ArrowUp"&&c.length?(a.preventDefault(),l(!0),u(t=>t<=0?c.length-1:t-1)):a.key==="Escape"&&(l(!1),u(-1))}function K(a){a.preventDefault();let t=c[h>=0?h:0];t&&m==="ready"&&O(t)}let d="";return m==="loading"?d="Recherche\u2026":m==="error"?d="La recherche ne r\xE9pond pas pour l\u2019instant. R\xE9essayez dans un moment.":m==="ready"&&c.length===0?d="Aucune esp\xE8ce trouv\xE9e. Tapez le d\xE9but du genre et de l\u2019esp\xE8ce d\u2019un nom scientifique, par exemple \xAB ama musca \xBB.":m==="ready"&&H&&(d="GBIF ne r\xE9pond pas : seules les esp\xE8ces d\xE9j\xE0 pr\xE9sentes sur champis.net sont propos\xE9es."),e.default.createElement("form",{className:"champis-species-search-root",role:"search",onSubmit:K},e.default.createElement("div",{className:"champis-species-search-head"},e.default.createElement("label",{className:"champis-species-search-label",htmlFor:`${o}-input`},i),e.default.createElement("button",{type:"button",className:"champis-species-search-help-toggle","aria-label":"Aide pour la recherche",title:"Aide pour la recherche","aria-expanded":k,"aria-controls":`${o}-help`,onClick:()=>F(a=>!a)},e.default.createElement("svg",{viewBox:"0 0 24 24","aria-hidden":"true",focusable:"false"},e.default.createElement("path",{d:ae})))),k&&e.default.createElement(te,{id:`${o}-help`}),e.default.createElement("div",{className:"champis-species-search-field"},e.default.createElement("input",{id:`${o}-input`,type:"search",role:"combobox","aria-autocomplete":"list","aria-expanded":f,"aria-controls":`${o}-list`,"aria-activedescendant":f&&h>=0?`${o}-${h}`:void 0,"aria-describedby":`${o}-status`,autoComplete:"off",spellCheck:"false",placeholder:"Par ex. : ama musca",value:r,onChange:a=>{n(a.target.value),l(!0)},onKeyDown:G,onFocus:()=>l(!0),onBlur:()=>{q.current=setTimeout(()=>l(!1),150)}}),e.default.createElement("ul",{id:`${o}-list`,role:"listbox","aria-label":"Esp\xE8ces trouv\xE9es",hidden:!f,className:"champis-species-search-list"},c.map((a,t)=>{let{canonicalName:b,scientificName:p,author:S,rank:x,status:y}=a.attributes,$=[x&&x!=="Esp\xE8ce"?x:"",y&&y!=="Valide"?y:""].filter(Boolean);return e.default.createElement("li",{key:a.id,id:`${o}-${t}`,role:"option","aria-selected":t===h,className:t===h?"is-active":void 0,onMouseDown:_=>_.preventDefault(),onMouseEnter:()=>u(t)},e.default.createElement("a",{href:N(a),tabIndex:-1},e.default.createElement(ie,{name:b||p}),S?.trim()&&` ${S.trim()}`,$.length>0&&e.default.createElement("span",{className:"champis-species-search-extra"}," ",$.join(" \xB7 "))))}))),e.default.createElement("p",{id:`${o}-status`,className:"champis-species-search-status","aria-live":"polite"},d))}var I=`/*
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
`;function oe(){if(document.getElementById("champis-species-search-styles"))return;let s=document.createElement("style");s.id="champis-species-search-styles",s.textContent=I,document.head.appendChild(s)}document.querySelectorAll(".champis-species-search").forEach(s=>{let i=s.getAttribute("data-species-url");i&&(oe(),(0,M.createRoot)(s).render(U.default.createElement(B,{urlTemplate:i,label:s.getAttribute("data-label")||void 0})))});})();
