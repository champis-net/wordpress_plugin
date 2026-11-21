(()=>{var ie=Object.create;var _=Object.defineProperty;var oe=Object.getOwnPropertyDescriptor;var ae=Object.getOwnPropertyNames;var re=Object.getPrototypeOf,ce=Object.prototype.hasOwnProperty;var P=(s,t)=>()=>(t||s((t={exports:{}}).exports,t),t.exports);var pe=(s,t,l,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of ae(t))!ce.call(s,o)&&o!==l&&_(s,o,{get:()=>t[o],enumerable:!(i=oe(t,o))||i.enumerable});return s};var T=(s,t,l)=>(l=s!=null?ie(re(s)):{},pe(t||!s||!s.__esModule?_(l,"default",{value:s,enumerable:!0}):l,s));var U=P((je,D)=>{D.exports=window.React});var J=P((Ae,G)=>{G.exports=window.ReactDOM});var ne=T(U()),le=T(J());var e=T(U()),j=20,me="https://mycolim.fr/logiciels/mycocle/",ue=/^#cle-([a-z0-9]+(?:-[a-z0-9]+)*)$/,he=["id","title","authors","year","language","languageName"],Y=["Fran\xE7ais","Anglais","Allemand","Italien","Espagnol"],de=/\.(jpe?g|png|gif|webp|svg)$/i;function ge(){return window.champisClesConfig&&window.champisClesConfig.apiBase||"https://api.mycolim.fr"}function H(s){return new URL(s,ge().replace(/\/*$/,"/")).href}function B(s){return fetch(H(s),{headers:{Accept:"application/json"}}).then(t=>{if(t.status===404)return null;if(!t.ok)throw new Error(`HTTP ${t.status}`);return t.json()})}function Z(s){return(s??"").toString().normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase()}var X=new Intl.Collator("fr",{numeric:!0,sensitivity:"base"});function V(s,t,l){return`${s} ${s>1?l:t}`}function R(s){return[...s.authors??[],s.year].filter(Boolean).join(", ")}function fe(s){return{id:s.id,title:s.title,credits:R(s),language:s.languageName??null,code:s.language??null}}var A=null;function be(){if(!A){let s=["format=source","itemsPerPage=2000",...he.map(t=>`properties[]=${t}`)].join("&");A=B(`/keys?${s}`).then(t=>(t??[]).map(fe).sort((l,i)=>X.compare(l.title,i.title))).catch(t=>{throw A=null,t})}return A}function ye(){let[s,t]=(0,e.useState)([]),[l,i]=(0,e.useState)("loading"),o=(0,e.useCallback)(()=>{let c=!0;return i("loading"),be().then(h=>{c&&(t(h),i("ready"))}).catch(()=>c&&i("error")),()=>{c=!1}},[]);return(0,e.useEffect)(()=>o(),[o]),{keys:s,status:l,reload:o}}function xe(s){let t=new Map;for(let i of s)i.language&&t.set(i.language,(t.get(i.language)??0)+1);let l=i=>{let o=Y.indexOf(i);return o===-1?Y.length:o};return[...t.entries()].map(([i,o])=>({language:i,count:o})).sort((i,o)=>l(i.language)-l(o.language)||X.compare(i.language,o.language))}function we(s,t){let l=t&&s.find(i=>i.code===t);return l?l.language:t}var ve={back:"M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z",restart:"M12 5V1L7 6l5 5V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z",next:"M12.6 12 8 7.4 9.4 6l6 6-6 6L8 16.6z",more:"M12 15.4l-6-6L7.4 8l4.6 4.6L16.6 8 18 9.4z",flag:"M14.4 6 14 4H5v17h2v-7h5.6l.4 2h7V6z",external:"M19 19H5V5h7V3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z",download:"M5 20h14v-2H5v2zM19 9h-4V3H9v6H5l7 7 7-7z"};function d({name:s}){return e.default.createElement("svg",{viewBox:"0 0 24 24","aria-hidden":"true",focusable:"false"},e.default.createElement("path",{d:ve[s]}))}function q(){return e.default.createElement(e.default.Fragment,null,"Source\xA0:"," ",e.default.createElement("a",{href:me,target:"_blank",rel:"noopener noreferrer"},"Mycocl\xE9, G. Fannech\xE8re"))}function ee({label:s}){return e.default.createElement("div",{className:"champis-cles-skeleton","aria-busy":"true","aria-label":s},[0,1,2,3,4,5].map(t=>e.default.createElement("span",{key:t})))}function F(s){let t=(s??"").split("///").map(l=>l.trim()).filter(Boolean);return t.length?t:[s??""]}function ke(s){return s.type==="step"||s.type==="section"}function Ne(s){return s.type!=="link"?null:s.key?{kind:"key",id:s.key}:s.url?s.external?/^https?:\/\//i.test(s.url)?{kind:"web",href:s.url}:null:{kind:de.test(s.url)?"image":"file",href:H(s.url)}:null}function Ce(s){return F(s.text)[0]}function Q(){let s=window.location.hash.match(ue);return s?s[1]:null}function K(){return window.history.state&&window.history.state.champisCles||0}function Le(s){return s.button!==0||s.metaKey||s.ctrlKey||s.shiftKey||s.altKey}function se({language:s="",routing:t=!0}){let{keys:l,status:i,reload:o}=ye(),[c,h]=(0,e.useState)(""),u=(0,e.useMemo)(()=>we(l,s),[l,s]),[a,z]=(0,e.useState)(s);(0,e.useEffect)(()=>z(u),[u]);let[g,S]=(0,e.useState)(j),[k,w]=(0,e.useState)(()=>t?Q():null),y=(0,e.useRef)(null),v=(0,e.useRef)(!1),$=()=>{window.history.pushState(null,"",window.location.pathname+window.location.search),w(null)};(0,e.useEffect)(()=>{if(!t)return;let n=()=>{let p=Q();if(v.current&&(v.current=!1,p!==null)){$();return}w(p)};return window.addEventListener("popstate",n),window.addEventListener("hashchange",n),()=>{window.removeEventListener("popstate",n),window.removeEventListener("hashchange",n)}},[t]);let M=(0,e.useCallback)(()=>{let n=y.current;n&&n.getBoundingClientRect().top<0&&n.scrollIntoView({block:"start"})},[]),N=(0,e.useRef)(!1);(0,e.useEffect)(()=>{N.current&&M(),N.current=!0},[k,M]);let C=(n,p)=>{n&&Le(n)||(n?.preventDefault(),t&&window.history.pushState({champisCles:K()+1},"",`#cle-${p}`),w(p))},f=()=>{t?K()>0?(v.current=!0,window.history.go(-K())):$():w(null)},x=(0,e.useMemo)(()=>xe(l),[l]),b=(0,e.useMemo)(()=>{let n=Z(c).split(/\s+/).filter(Boolean);return l.filter(p=>{if(a&&p.language!==a&&p.code!==a)return!1;let r=Z(`${p.title} ${p.credits} ${p.language??""}`);return n.every(m=>r.includes(m))})},[l,c,a]);if(k!==null)return e.default.createElement("div",{className:"champis-cles-root",ref:y},e.default.createElement(Se,{key:k,id:k,onClose:f,onStep:M,onOpenKey:C}));if(i==="loading")return e.default.createElement("div",{className:"champis-cles-root",ref:y},e.default.createElement(ee,{label:"Chargement des cl\xE9s"}));if(i==="error")return e.default.createElement("div",{className:"champis-cles-root",ref:y},e.default.createElement("p",null,"Les cl\xE9s de d\xE9termination n'ont pas pu \xEAtre charg\xE9es."),e.default.createElement("button",{type:"button",className:"champis-cles-button",onClick:o},"R\xE9essayer"));let L=b.slice(0,g),I=b.length!==l.length;return e.default.createElement("div",{className:"champis-cles-root",ref:y},e.default.createElement("div",{className:"champis-cles-toolbar"},e.default.createElement("input",{type:"search","aria-label":"Chercher une cl\xE9",placeholder:"Chercher par titre ou auteur\u2026",value:c,onChange:n=>{h(n.target.value),S(j)}}),e.default.createElement("select",{"aria-label":"Langue des cl\xE9s",value:a,onChange:n=>{z(n.target.value),S(j)}},e.default.createElement("option",{value:""},"Toutes les langues"),a&&!x.some(n=>n.language===a)&&e.default.createElement("option",{value:a},a," (0)"),x.map(({language:n,count:p})=>e.default.createElement("option",{key:n,value:n},n," (",p,")")))),e.default.createElement("p",{className:"champis-cles-summary","aria-live":"polite"},I?`${V(b.length,"cl\xE9","cl\xE9s")} sur ${l.length}`:V(l.length,"cl\xE9","cl\xE9s")," \xB7 ",e.default.createElement(q,null)),b.length===0?e.default.createElement("p",null,"Aucune cl\xE9 ne correspond \xE0 cette recherche."):e.default.createElement("ul",{className:"champis-cles-list"},L.map(n=>{let p=[n.credits,n.language].filter(Boolean).join(" \xB7 ");return e.default.createElement("li",{key:n.id},e.default.createElement("a",{href:`#cle-${n.id}`,onClick:r=>C(r,n.id)},e.default.createElement("span",{className:"champis-cles-list-text"},e.default.createElement("span",{className:"champis-cles-list-title"},n.title),p&&e.default.createElement("span",{className:"champis-cles-muted"},p)),e.default.createElement(d,{name:"next"})))})),L.length<b.length&&e.default.createElement("div",{className:"champis-cles-more"},e.default.createElement("span",null,L.length," sur ",b.length),e.default.createElement("button",{type:"button",className:"champis-cles-button",onClick:()=>S(n=>n+j)},e.default.createElement(d,{name:"more"}),"Afficher plus")))}var E=new Map;function W(s){return s&&s.content?{section:s.content.startSection,step:"1"}:null}function ze(s){return B(`/keys/${encodeURIComponent(s)}`).then(t=>t?t.readable?B(`/keys/${encodeURIComponent(s)}/content`).then(l=>({key:t,content:l})):{key:t,content:null}:null)}function Se({id:s,onClose:t,onStep:l,onOpenKey:i}){let[o,c]=(0,e.useState)(()=>E.get(s)??null),[h,u]=(0,e.useState)(()=>E.has(s)?"ready":"loading"),[a,z]=(0,e.useState)(()=>W(E.get(s))),[g,S]=(0,e.useState)([]),[k,w]=(0,e.useState)(!1),y=(0,e.useRef)(null),v=(0,e.useCallback)(()=>{if(E.has(s))return;let r=!0;return u("loading"),ze(s).then(m=>{if(r){if(!m){u("notFound");return}E.set(s,m),c(m),z(W(m)),u("ready")}}).catch(()=>r&&u("error")),()=>{r=!1}},[s]);(0,e.useEffect)(()=>v(),[v]);let $=(r,m)=>{z(r),S(m),w(!1),y.current?.focus({preventScroll:!0}),l()},M=r=>{let{target:m}=r,O=m.type==="section"?{section:m.value,step:"1"}:{section:a.section,step:m.value};if(!o.content.sections[O.section]?.steps?.[O.step]){w(!0);return}$(O,[...g,{position:a,choice:r}])},N=r=>$(g[r].position,g.slice(0,r)),C=e.default.createElement("button",{type:"button",className:"champis-cles-link",onClick:t},e.default.createElement(d,{name:"back"}),"Toutes les cl\xE9s");if(h==="loading")return e.default.createElement(e.default.Fragment,null,C,e.default.createElement(ee,{label:"Chargement de la cl\xE9"}));if(h==="notFound"||h==="error")return e.default.createElement(e.default.Fragment,null,C,e.default.createElement("p",null,h==="notFound"?"Cette cl\xE9 n'existe pas ou n'est plus publi\xE9e.":"Cette cl\xE9 n'a pas pu \xEAtre charg\xE9e."),h==="error"&&e.default.createElement("button",{type:"button",className:"champis-cles-button",onClick:v},"R\xE9essayer"));let{key:f,content:x}=o,b=[R(f),f.languageName].filter(Boolean).join(" \xB7 "),L=e.default.createElement(e.default.Fragment,null,C,e.default.createElement("h3",{className:"champis-cles-title"},f.title),e.default.createElement("p",{className:"champis-cles-muted champis-cles-details"},b&&`${b} \xB7 `,e.default.createElement("a",{href:H(f.downloadUrl),download:f.fileName},"T\xE9l\xE9charger pour Mycocl\xE9")));if(!x)return e.default.createElement(e.default.Fragment,null,L,e.default.createElement("p",null,"Cette cl\xE9 est au format cod\xE9 de Mycocl\xE9 : elle ne se parcourt pas ici, mais s'ouvre dans le logiciel."),e.default.createElement("a",{className:"champis-cles-button",href:H(f.downloadUrl),download:f.fileName},e.default.createElement(d,{name:"download"}),"T\xE9l\xE9charger la cl\xE9"),e.default.createElement("p",{className:"champis-cles-muted champis-cles-source"},e.default.createElement(q,null)));let I=x.sections[a.section],n=I?.steps?.[a.step]??[],p=a.step==="1"?I?.title:null;return e.default.createElement(e.default.Fragment,null,L,g.length===0&&x.title&&x.title!==f.title&&e.default.createElement("p",{className:"champis-cles-muted"},x.title),g.length>0&&e.default.createElement("div",{className:"champis-cles-nav"},e.default.createElement("button",{type:"button",className:"champis-cles-button",onClick:()=>N(g.length-1)},e.default.createElement(d,{name:"back"}),"Retour"),e.default.createElement("button",{type:"button",className:"champis-cles-button",onClick:()=>N(0)},e.default.createElement(d,{name:"restart"}),"Recommencer"),e.default.createElement("details",{className:"champis-cles-path"},e.default.createElement("summary",null,V(g.length,"choix fait","choix faits")),e.default.createElement("ol",null,g.map((r,m)=>e.default.createElement("li",{key:m},e.default.createElement("button",{type:"button",className:"champis-cles-link",onClick:()=>N(m)},Ce(r.choice))))))),e.default.createElement("div",{className:"champis-cles-step",ref:y,tabIndex:-1},p&&e.default.createElement("p",{className:"champis-cles-section"},p),e.default.createElement("ul",{className:"champis-cles-choices"},n.map((r,m)=>e.default.createElement("li",{key:`${a.section}-${a.step}-${m}`},e.default.createElement($e,{choice:r,onChoose:()=>M(r),onOpenKey:i})))),k&&e.default.createElement("p",{className:"champis-cles-missing",role:"alert"},"Cette \xE9tape manque dans la cl\xE9 d'origine."),n.some(r=>r.target.type==="conclusion")&&e.default.createElement("p",{className:"champis-cles-muted"},"Un r\xE9sultat \xE0 v\xE9rifier : ne consommez jamais un champignon sur cette seule base.")),e.default.createElement("p",{className:"champis-cles-muted champis-cles-source"},e.default.createElement(q,null)))}function $e({choice:s,onChoose:t,onOpenKey:l}){let{target:i}=s,o=F(s.text),c=Ne(i),h=e.default.createElement("span",{className:"champis-cles-choice-text"},o.map((u,a)=>e.default.createElement("span",{key:a,className:"champis-cles-paragraph"},a===0&&s.letter&&e.default.createElement("strong",null,s.letter,". "),u)),s.note&&F(s.note).map((u,a)=>e.default.createElement("span",{key:`note-${a}`,className:"champis-cles-paragraph champis-cles-muted"},u)),i.type==="conclusion"&&i.value&&e.default.createElement("span",{className:"champis-cles-result"},e.default.createElement(d,{name:"flag"}),i.value));return ke(i)?e.default.createElement("button",{type:"button",className:"champis-cles-choice",onClick:t},h,e.default.createElement(d,{name:"next"})):e.default.createElement("div",{className:"champis-cles-choice champis-cles-choice--end"},h,c?.kind==="key"&&e.default.createElement("a",{href:`#cle-${c.id}`,onClick:u=>l(u,c.id),className:"champis-cles-open-link"},e.default.createElement(d,{name:"next"}),"Ouvrir cette cl\xE9"),c?.kind==="image"&&e.default.createElement("a",{href:c.href,target:"_blank",rel:"noopener noreferrer",className:"champis-cles-figure"},e.default.createElement("img",{src:c.href,alt:i.value,loading:"lazy"})),c?.kind==="file"&&e.default.createElement("a",{href:c.href,target:"_blank",rel:"noopener noreferrer",className:"champis-cles-open-link",title:i.value},e.default.createElement(d,{name:"external"}),"Ouvrir le document"),c?.kind==="web"&&e.default.createElement("a",{href:c.href,target:"_blank",rel:"noopener noreferrer",className:"champis-cles-open-link"},e.default.createElement(d,{name:"external"}),"Ouvrir le lien"))}var te=`/*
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

.champis-cles-root button.champis-cles-button,
.champis-cles-root a.champis-cles-button {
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

.champis-cles-root a.champis-cles-button {
    color: inherit;
    text-decoration: none;
}

.champis-cles-root button.champis-cles-button:hover,
.champis-cles-root a.champis-cles-button:hover {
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

/* Une figure que la cl\xE9 appelle (dessin de spores, photo\u2026), dans l'\xE9tape. */
.champis-cles-root .champis-cles-figure {
    display: block;
    margin-top: 0.5em;
    max-width: 100%;
}

.champis-cles-root .champis-cles-figure img {
    display: block;
    max-width: 100%;
    max-height: 60vh;
    height: auto;
    border-radius: 4px;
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
`;function Ee(){if(document.getElementById("champis-cles-styles"))return;let s=document.createElement("style");s.id="champis-cles-styles",s.textContent=te,document.head.appendChild(s)}document.querySelectorAll(".champis-cles").forEach(s=>{Ee(),(0,le.createRoot)(s).render(ne.default.createElement(se,{language:s.getAttribute("data-language")??""}))});})();
