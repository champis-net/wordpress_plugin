(()=>{var V=Object.create;var C=Object.defineProperty;var Y=Object.getOwnPropertyDescriptor;var J=Object.getOwnPropertyNames;var W=Object.getPrototypeOf,X=Object.prototype.hasOwnProperty;var E=(s,i)=>()=>(i||s((i={exports:{}}).exports,i),i.exports);var Z=(s,i,r,c)=>{if(i&&typeof i=="object"||typeof i=="function")for(let p of J(i))!X.call(s,p)&&p!==r&&C(s,p,{get:()=>i[p],enumerable:!(c=Y(i,p))||c.enumerable});return s};var w=(s,i,r)=>(r=s!=null?V(W(s)):{},Z(i||!s||!s.__esModule?C(r,"default",{value:s,enumerable:!0}):r,s));var S=E((he,z)=>{z.exports=window.React});var D=E((me,L)=>{L.exports=window.ReactDOM});var U=w(S()),F=w(D());var e=w(S());function R(s){return(s??"").toString().normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")}function I(s,i,r){let c=R(r);return s.replace("{id}",encodeURIComponent(i)).replace("{slug}/",c?`${c}/`:"").replace("{slug}",c)}var ee=3,se=250,ie=["cf.","aff.","sp.","spp.","s.l.","s.str.","subsp.","ssp.","var.","f."];function ae({name:s}){return(s??"").split(/\s+/).map((i,r)=>e.default.createElement(e.default.Fragment,{key:r},r>0&&" ",ie.includes(i.toLowerCase())?i:e.default.createElement("i",null,i)))}var te="M11.95 18q.525 0 .888-.363t.362-.887-.362-.888-.888-.362-.887.362-.363.888.363.887.887.363m-.9-3.85h1.85q0-.825.188-1.3t1.062-1.3q.65-.65 1.025-1.238T15.55 8.9q0-1.4-1.025-2.15T12.1 6q-1.425 0-2.312.75T8.55 8.55l1.65.65q.125-.45.563-.975T12.1 7.7q.8 0 1.2.438t.4.962q0 .5-.3.938t-.75.812q-1.1.975-1.35 1.475t-.25 1.825M12 22q-2.075 0-3.9-.788t-3.175-2.137T2.788 15.9 2 12t.788-3.9 2.137-3.175T8.1 2.788 12 2t3.9.788 3.175 2.137T21.213 8.1 22 12t-.788 3.9-2.137 3.175-3.175 2.138T12 22";function re({id:s}){return e.default.createElement("div",{id:s,className:"champis-species-search-help"},e.default.createElement("p",{className:"champis-species-search-help-title"},"Comment chercher une esp\xE8ce ?"),e.default.createElement("p",null,"Tapez les premi\xE8res lettres du genre, puis celles de l\u2019esp\xE8ce, s\xE9par\xE9es par une espace, puis choisissez l\u2019esp\xE8ce dans la liste."),e.default.createElement("p",null,e.default.createElement("strong",null,"Exemple :")," pour ",e.default.createElement("i",null,"Amanita muscaria"),", tapez ",e.default.createElement("kbd",null,"ama musca"),"."),e.default.createElement("p",null,"Pour une vari\xE9t\xE9 ou une sous-esp\xE8ce, par exemple ",e.default.createElement("i",null,"Amanita muscaria")," var. ",e.default.createElement("i",null,"formosa"),", tapez ",e.default.createElement("kbd",null,"ama musc for"),"."),e.default.createElement("p",null,e.default.createElement("strong",null,"Remarque :")," la recherche ne fonctionne qu\u2019avec les noms scientifiques, pas avec les noms fran\xE7ais (\xAB c\xE8pe \xBB, \xAB girolle \xBB\u2026)."))}function ce({level:s,htmlFor:i,children:r}){let c=e.default.createElement("label",{className:"champis-species-search-label",htmlFor:i},r);if(s>=2&&s<=6){let p=`h${s}`;return e.default.createElement(p,{className:"champis-species-search-heading"},c)}return c}function ne(){return window.champisSpeciesConfig&&window.champisSpeciesConfig.apiBase||"https://champis.net"}function B({urlTemplate:s,label:i="Chercher une esp\xE8ce",headingLevel:r=0}){let[c,p]=(0,e.useState)(""),[l,T]=(0,e.useState)([]),[u,f]=(0,e.useState)("idle"),[M,h]=(0,e.useState)(!1),[m,d]=(0,e.useState)(-1),[N,j]=(0,e.useState)(!1),[P,O]=(0,e.useState)(!1),n=(0,e.useId)(),k=(0,e.useRef)(null);(0,e.useEffect)(()=>{let a=c.trim();if(a.length<ee){T([]),f("idle");return}let t=new AbortController,x=setTimeout(()=>{f("loading"),fetch(`${ne()}/api/species-autocomplete?filter%5Bquery%5D=${encodeURIComponent(a)}`,{signal:t.signal}).then(o=>{if(!o.ok)throw new Error(`HTTP ${o.status}`);return o.json()}).then(o=>{T(o.data??[]),O(!!o.meta?.gbifUnavailable),f("ready"),d(-1),h(!0)}).catch(o=>{o.name!=="AbortError"&&f("error")})},se);return()=>{clearTimeout(x),t.abort()}},[c]),(0,e.useEffect)(()=>()=>clearTimeout(k.current),[]);let q=a=>I(s,a.id,a.attributes.pageSlug||a.attributes.canonicalName),G=a=>{window.location.href=q(a)},b=M&&l.length>0;function K(a){a.key==="ArrowDown"&&l.length?(a.preventDefault(),h(!0),d(t=>(t+1)%l.length)):a.key==="ArrowUp"&&l.length?(a.preventDefault(),h(!0),d(t=>t<=0?l.length-1:t-1)):a.key==="Escape"&&(h(!1),d(-1))}function _(a){a.preventDefault();let t=l[m>=0?m:0];t&&u==="ready"&&G(t)}let g="";return u==="loading"?g="Recherche\u2026":u==="error"?g="La recherche ne r\xE9pond pas pour l\u2019instant. R\xE9essayez dans un moment.":u==="ready"&&l.length===0?g="Aucune esp\xE8ce trouv\xE9e. Tapez le d\xE9but du genre et de l\u2019esp\xE8ce d\u2019un nom scientifique, par exemple \xAB ama musca \xBB.":u==="ready"&&P&&(g="GBIF ne r\xE9pond pas : seules les esp\xE8ces d\xE9j\xE0 pr\xE9sentes sur champis.net sont propos\xE9es."),e.default.createElement("form",{className:"champis-species-search-root",role:"search",onSubmit:_},e.default.createElement("div",{className:"champis-species-search-head"},e.default.createElement(ce,{level:r,htmlFor:`${n}-input`},i),e.default.createElement("button",{type:"button",className:"champis-species-search-help-toggle","aria-label":"Aide pour la recherche",title:"Aide pour la recherche","aria-expanded":N,"aria-controls":`${n}-help`,onClick:()=>j(a=>!a)},e.default.createElement("svg",{viewBox:"0 0 24 24","aria-hidden":"true",focusable:"false"},e.default.createElement("path",{d:te})))),N&&e.default.createElement(re,{id:`${n}-help`}),e.default.createElement("div",{className:"champis-species-search-field"},e.default.createElement("input",{id:`${n}-input`,type:"search",role:"combobox","aria-autocomplete":"list","aria-expanded":b,"aria-controls":`${n}-list`,"aria-activedescendant":b&&m>=0?`${n}-${m}`:void 0,"aria-describedby":`${n}-status`,autoComplete:"off",spellCheck:"false",placeholder:"Par ex. : ama musca",value:c,onChange:a=>{p(a.target.value),h(!0)},onKeyDown:K,onFocus:()=>h(!0),onBlur:()=>{k.current=setTimeout(()=>h(!1),150)}}),e.default.createElement("ul",{id:`${n}-list`,role:"listbox","aria-label":"Esp\xE8ces trouv\xE9es",hidden:!b,className:"champis-species-search-list"},l.map((a,t)=>{let{canonicalName:x,scientificName:o,author:$,rank:y,status:v}=a.attributes,A=[y&&y!=="Esp\xE8ce"?y:"",v&&v!=="Valide"?v:""].filter(Boolean);return e.default.createElement("li",{key:a.id,id:`${n}-${t}`,role:"option","aria-selected":t===m,className:t===m?"is-active":void 0,onMouseDown:Q=>Q.preventDefault(),onMouseEnter:()=>d(t)},e.default.createElement("a",{href:q(a),tabIndex:-1},e.default.createElement(ae,{name:x||o}),$?.trim()&&` ${$.trim()}`,A.length>0&&e.default.createElement("span",{className:"champis-species-search-extra"}," ",A.join(" \xB7 "))))}))),e.default.createElement("p",{id:`${n}-status`,className:"champis-species-search-status","aria-live":"polite"},g))}var H=`/*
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
`;function pe(){if(document.getElementById("champis-species-search-styles"))return;let s=document.createElement("style");s.id="champis-species-search-styles",s.textContent=H,document.head.appendChild(s)}document.querySelectorAll(".champis-species-search").forEach(s=>{let i=s.getAttribute("data-species-url");i&&(pe(),(0,F.createRoot)(s).render(U.default.createElement(B,{urlTemplate:i,label:s.getAttribute("data-label")||void 0,headingLevel:parseInt(s.getAttribute("data-heading"),10)||0})))});})();
