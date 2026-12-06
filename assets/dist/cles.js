(()=>{var ae=Object.create;var D=Object.defineProperty;var ce=Object.getOwnPropertyDescriptor;var re=Object.getOwnPropertyNames;var pe=Object.getPrototypeOf,me=Object.prototype.hasOwnProperty;var B=(s,t)=>()=>(t||s((t={exports:{}}).exports,t),t.exports);var he=(s,t,o,l)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of re(t))!me.call(s,a)&&a!==o&&D(s,a,{get:()=>t[a],enumerable:!(l=ce(t,a))||l.enumerable});return s};var j=(s,t,o)=>(o=s!=null?ae(pe(s)):{},he(t||!s||!s.__esModule?D(o,"default",{value:s,enumerable:!0}):o,s));var U=B((Ae,P)=>{P.exports=window.React});var J=B((He,G)=>{G.exports=window.ReactDOM});var Z=B((Ke,Y)=>{Y.exports=window.wp.i18n});var oe=j(U()),le=j(J());var e=j(U()),i=j(Z()),A=20,ue="https://mycolim.fr/logiciels/mycocle/",de=/^#cle-([a-z0-9]+(?:-[a-z0-9]+)*)$/,ge=["id","title","authors","year","language","languageName"],Q=["Fran\xE7ais","Anglais","Allemand","Italien","Espagnol"],fe=/\.(jpe?g|png|gif|webp|svg)$/i;function be(){return window.champisClesConfig&&window.champisClesConfig.apiBase||"https://api.mycolim.fr"}function K(s){return new URL(s,be().replace(/\/*$/,"/")).href}function V(s){return fetch(K(s),{headers:{Accept:"application/json"}}).then(t=>{if(t.status===404)return null;if(!t.ok)throw new Error(`HTTP ${t.status}`);return t.json()})}function W(s){return(s??"").toString().normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase()}var ee=new Intl.Collator((document.documentElement.lang||"fr").toLowerCase(),{numeric:!0,sensitivity:"base"});function se(s){return[...s.authors??[],s.year].filter(Boolean).join(", ")}function ye(s){return{id:s.id,title:s.title,credits:se(s),language:s.languageName??null,code:s.language??null}}var H=null;function xe(){if(!H){let s=["format=source","itemsPerPage=2000",...ge.map(t=>`properties[]=${t}`)].join("&");H=V(`/keys?${s}`).then(t=>(t??[]).map(ye).sort((o,l)=>ee.compare(o.title,l.title))).catch(t=>{throw H=null,t})}return H}function we(){let[s,t]=(0,e.useState)([]),[o,l]=(0,e.useState)("loading"),a=(0,e.useCallback)(()=>{let p=!0;return l("loading"),xe().then(d=>{p&&(t(d),l("ready"))}).catch(()=>p&&l("error")),()=>{p=!1}},[]);return(0,e.useEffect)(()=>a(),[a]),{keys:s,status:o,reload:a}}function ke(s){let t=new Map;for(let l of s)l.language&&t.set(l.language,(t.get(l.language)??0)+1);let o=l=>{let a=Q.indexOf(l);return a===-1?Q.length:a};return[...t.entries()].map(([l,a])=>({language:l,count:a})).sort((l,a)=>o(l.language)-o(a.language)||ee.compare(l.language,a.language))}function ve(s,t){let o=t&&s.find(l=>l.code===t);return o?o.language:t}var Ne={back:"M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z",restart:"M12 5V1L7 6l5 5V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z",next:"M12.6 12 8 7.4 9.4 6l6 6-6 6L8 16.6z",more:"M12 15.4l-6-6L7.4 8l4.6 4.6L16.6 8 18 9.4z",flag:"M14.4 6 14 4H5v17h2v-7h5.6l.4 2h7V6z",external:"M19 19H5V5h7V3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z",download:"M5 20h14v-2H5v2zM19 9h-4V3H9v6H5l7 7 7-7z"};function f({name:s}){return e.default.createElement("svg",{viewBox:"0 0 24 24","aria-hidden":"true",focusable:"false"},e.default.createElement("path",{d:Ne[s]}))}function q(){return e.default.createElement(e.default.Fragment,null,(0,i.__)("Source:","champis-net")," ",e.default.createElement("a",{href:ue,target:"_blank",rel:"noopener noreferrer"},"Mycocl\xE9, G. Fannech\xE8re"))}function te({label:s}){return e.default.createElement("div",{className:"champis-cles-skeleton","aria-busy":"true","aria-label":s},[0,1,2,3,4,5].map(t=>e.default.createElement("span",{key:t})))}function F(s){let t=(s??"").split("///").map(o=>o.trim()).filter(Boolean);return t.length?t:[s??""]}function Ce(s){return s.type==="step"||s.type==="section"}function Le(s){return s.type!=="link"?null:s.key?{kind:"key",id:s.key}:s.url?s.external?/^https?:\/\//i.test(s.url)?{kind:"web",href:s.url}:null:{kind:fe.test(s.url)?"image":"file",href:K(s.url)}:null}function Se(s){return F(s.text)[0]}function X(){let s=window.location.hash.match(de);return s?s[1]:null}function _(){return window.history.state&&window.history.state.champisCles||0}function ze(s){return s.button!==0||s.metaKey||s.ctrlKey||s.shiftKey||s.altKey}function ne({language:s="",routing:t=!0}){let{keys:o,status:l,reload:a}=we(),[p,d]=(0,e.useState)(""),u=(0,e.useMemo)(()=>ve(o,s),[o,s]),[c,z]=(0,e.useState)(s);(0,e.useEffect)(()=>z(u),[u]);let[g,$]=(0,e.useState)(A),[N,k]=(0,e.useState)(()=>t?X():null),x=(0,e.useRef)(null),v=(0,e.useRef)(!1),M=()=>{window.history.pushState(null,"",window.location.pathname+window.location.search),k(null)};(0,e.useEffect)(()=>{if(!t)return;let n=()=>{let m=X();if(v.current&&(v.current=!1,m!==null)){M();return}k(m)};return window.addEventListener("popstate",n),window.addEventListener("hashchange",n),()=>{window.removeEventListener("popstate",n),window.removeEventListener("hashchange",n)}},[t]);let E=(0,e.useCallback)(()=>{let n=x.current;n&&n.getBoundingClientRect().top<0&&n.scrollIntoView({block:"start"})},[]),C=(0,e.useRef)(!1);(0,e.useEffect)(()=>{C.current&&E(),C.current=!0},[N,E]);let L=(n,m)=>{n&&ze(n)||(n?.preventDefault(),t&&window.history.pushState({champisCles:_()+1},"",`#cle-${m}`),k(m))},b=()=>{t?_()>0?(v.current=!0,window.history.go(-_())):M():k(null)},w=(0,e.useMemo)(()=>ke(o),[o]),y=(0,e.useMemo)(()=>{let n=W(p).split(/\s+/).filter(Boolean);return o.filter(m=>{if(c&&m.language!==c&&m.code!==c)return!1;let r=W(`${m.title} ${m.credits} ${m.language??""}`);return n.every(h=>r.includes(h))})},[o,p,c]);if(N!==null)return e.default.createElement("div",{className:"champis-cles-root",ref:x},e.default.createElement(Me,{key:N,id:N,onClose:b,onStep:E,onOpenKey:L}));if(l==="loading")return e.default.createElement("div",{className:"champis-cles-root",ref:x},e.default.createElement(te,{label:(0,i.__)("Loading the keys","champis-net")}));if(l==="error")return e.default.createElement("div",{className:"champis-cles-root",ref:x},e.default.createElement("p",null,(0,i.__)("The identification keys could not be loaded.","champis-net")),e.default.createElement("button",{type:"button",className:"champis-cles-button",onClick:a},(0,i.__)("Try again","champis-net")));let S=y.slice(0,g),T=y.length!==o.length;return e.default.createElement("div",{className:"champis-cles-root",ref:x},e.default.createElement("div",{className:"champis-cles-toolbar"},e.default.createElement("input",{type:"search","aria-label":(0,i.__)("Search for a key","champis-net"),placeholder:(0,i.__)("Search by title or author\u2026","champis-net"),value:p,onChange:n=>{d(n.target.value),$(A)}}),e.default.createElement("select",{"aria-label":(0,i.__)("Key language","champis-net"),value:c,onChange:n=>{z(n.target.value),$(A)}},e.default.createElement("option",{value:""},(0,i.__)("All languages","champis-net")),c&&!w.some(n=>n.language===c)&&e.default.createElement("option",{value:c},c," (0)"),w.map(({language:n,count:m})=>e.default.createElement("option",{key:n,value:n},n," (",m,")")))),e.default.createElement("p",{className:"champis-cles-summary","aria-live":"polite"},T?(0,i.sprintf)((0,i._n)("%1$d key of %2$d","%1$d keys of %2$d",y.length,"champis-net"),y.length,o.length):(0,i.sprintf)((0,i._n)("%d key","%d keys",o.length,"champis-net"),o.length)," ","\xB7 ",e.default.createElement(q,null)),y.length===0?e.default.createElement("p",null,(0,i.__)("No key matches this search.","champis-net")):e.default.createElement("ul",{className:"champis-cles-list"},S.map(n=>{let m=[n.credits,n.language].filter(Boolean).join(" \xB7 ");return e.default.createElement("li",{key:n.id},e.default.createElement("a",{href:`#cle-${n.id}`,onClick:r=>L(r,n.id)},e.default.createElement("span",{className:"champis-cles-list-text"},e.default.createElement("span",{className:"champis-cles-list-title"},n.title),m&&e.default.createElement("span",{className:"champis-cles-muted"},m)),e.default.createElement(f,{name:"next"})))})),S.length<y.length&&e.default.createElement("div",{className:"champis-cles-more"},e.default.createElement("span",null,(0,i.sprintf)((0,i.__)("%1$d of %2$d","champis-net"),S.length,y.length)),e.default.createElement("button",{type:"button",className:"champis-cles-button",onClick:()=>$(n=>n+A)},e.default.createElement(f,{name:"more"}),(0,i.__)("Show more","champis-net"))))}var I=new Map;function R(s){return s&&s.content?{section:s.content.startSection,step:"1"}:null}function $e(s){return V(`/keys/${encodeURIComponent(s)}`).then(t=>t?t.readable?V(`/keys/${encodeURIComponent(s)}/content`).then(o=>({key:t,content:o})):{key:t,content:null}:null)}function Me({id:s,onClose:t,onStep:o,onOpenKey:l}){let[a,p]=(0,e.useState)(()=>I.get(s)??null),[d,u]=(0,e.useState)(()=>I.has(s)?"ready":"loading"),[c,z]=(0,e.useState)(()=>R(I.get(s))),[g,$]=(0,e.useState)([]),[N,k]=(0,e.useState)(!1),x=(0,e.useRef)(null),v=(0,e.useCallback)(()=>{if(I.has(s))return;let r=!0;return u("loading"),$e(s).then(h=>{if(r){if(!h){u("notFound");return}I.set(s,h),p(h),z(R(h)),u("ready")}}).catch(()=>r&&u("error")),()=>{r=!1}},[s]);(0,e.useEffect)(()=>v(),[v]);let M=(r,h)=>{z(r),$(h),k(!1),x.current?.focus({preventScroll:!0}),o()},E=r=>{let{target:h}=r,O=h.type==="section"?{section:h.value,step:"1"}:{section:c.section,step:h.value};if(!a.content.sections[O.section]?.steps?.[O.step]){k(!0);return}M(O,[...g,{position:c,choice:r}])},C=r=>M(g[r].position,g.slice(0,r)),L=e.default.createElement("button",{type:"button",className:"champis-cles-link",onClick:t},e.default.createElement(f,{name:"back"}),(0,i.__)("All keys","champis-net"));if(d==="loading")return e.default.createElement(e.default.Fragment,null,L,e.default.createElement(te,{label:(0,i.__)("Loading the key","champis-net")}));if(d==="notFound"||d==="error")return e.default.createElement(e.default.Fragment,null,L,e.default.createElement("p",null,d==="notFound"?(0,i.__)("This key does not exist or is no longer published.","champis-net"):(0,i.__)("This key could not be loaded.","champis-net")),d==="error"&&e.default.createElement("button",{type:"button",className:"champis-cles-button",onClick:v},(0,i.__)("Try again","champis-net")));let{key:b,content:w}=a,y=[se(b),b.languageName].filter(Boolean).join(" \xB7 "),S=e.default.createElement(e.default.Fragment,null,L,e.default.createElement("h3",{className:"champis-cles-title"},b.title),e.default.createElement("p",{className:"champis-cles-muted champis-cles-details"},y&&`${y} \xB7 `,e.default.createElement("a",{href:K(b.downloadUrl),download:b.fileName},(0,i.__)("Download for Mycocl\xE9","champis-net"))));if(!w)return e.default.createElement(e.default.Fragment,null,S,e.default.createElement("p",null,(0,i.__)("This key is in Mycocl\xE9\u2019s encoded format: it cannot be browsed here, but opens in the software.","champis-net")),e.default.createElement("a",{className:"champis-cles-button",href:K(b.downloadUrl),download:b.fileName},e.default.createElement(f,{name:"download"}),(0,i.__)("Download the key","champis-net")),e.default.createElement("p",{className:"champis-cles-muted champis-cles-source"},e.default.createElement(q,null)));let T=w.sections[c.section],n=T?.steps?.[c.step]??[],m=c.step==="1"?T?.title:null;return e.default.createElement(e.default.Fragment,null,S,g.length===0&&w.title&&w.title!==b.title&&e.default.createElement("p",{className:"champis-cles-muted"},w.title),g.length>0&&e.default.createElement("div",{className:"champis-cles-nav"},e.default.createElement("button",{type:"button",className:"champis-cles-button",onClick:()=>C(g.length-1)},e.default.createElement(f,{name:"back"}),(0,i.__)("Back","champis-net")),e.default.createElement("button",{type:"button",className:"champis-cles-button",onClick:()=>C(0)},e.default.createElement(f,{name:"restart"}),(0,i.__)("Start over","champis-net")),e.default.createElement("details",{className:"champis-cles-path"},e.default.createElement("summary",null,(0,i.sprintf)((0,i._n)("%d choice made","%d choices made",g.length,"champis-net"),g.length)),e.default.createElement("ol",null,g.map((r,h)=>e.default.createElement("li",{key:h},e.default.createElement("button",{type:"button",className:"champis-cles-link",onClick:()=>C(h)},Se(r.choice))))))),e.default.createElement("div",{className:"champis-cles-step",ref:x,tabIndex:-1},m&&e.default.createElement("p",{className:"champis-cles-section"},m),e.default.createElement("ul",{className:"champis-cles-choices"},n.map((r,h)=>e.default.createElement("li",{key:`${c.section}-${c.step}-${h}`},e.default.createElement(Ee,{choice:r,onChoose:()=>E(r),onOpenKey:l})))),N&&e.default.createElement("p",{className:"champis-cles-missing",role:"alert"},(0,i.__)("This step is missing from the original key.","champis-net")),n.some(r=>r.target.type==="conclusion")&&e.default.createElement("p",{className:"champis-cles-muted"},(0,i.__)("A result to be checked: never eat a mushroom on this basis alone.","champis-net"))),e.default.createElement("p",{className:"champis-cles-muted champis-cles-source"},e.default.createElement(q,null)))}function Ee({choice:s,onChoose:t,onOpenKey:o}){let{target:l}=s,a=F(s.text),p=Le(l),d=e.default.createElement("span",{className:"champis-cles-choice-text"},a.map((u,c)=>e.default.createElement("span",{key:c,className:"champis-cles-paragraph"},c===0&&s.letter&&e.default.createElement("strong",null,s.letter,". "),u)),s.note&&F(s.note).map((u,c)=>e.default.createElement("span",{key:`note-${c}`,className:"champis-cles-paragraph champis-cles-muted"},u)),l.type==="conclusion"&&l.value&&e.default.createElement("span",{className:"champis-cles-result"},e.default.createElement(f,{name:"flag"}),l.value));return Ce(l)?e.default.createElement("button",{type:"button",className:"champis-cles-choice",onClick:t},d,e.default.createElement(f,{name:"next"})):e.default.createElement("div",{className:"champis-cles-choice champis-cles-choice--end"},d,p?.kind==="key"&&e.default.createElement("a",{href:`#cle-${p.id}`,onClick:u=>o(u,p.id),className:"champis-cles-open-link"},e.default.createElement(f,{name:"next"}),(0,i.__)("Open this key","champis-net")),p?.kind==="image"&&e.default.createElement("a",{href:p.href,target:"_blank",rel:"noopener noreferrer",className:"champis-cles-figure"},e.default.createElement("img",{src:p.href,alt:l.value,loading:"lazy"})),p?.kind==="file"&&e.default.createElement("a",{href:p.href,target:"_blank",rel:"noopener noreferrer",className:"champis-cles-open-link",title:l.value},e.default.createElement(f,{name:"external"}),(0,i.__)("Open the document","champis-net")),p?.kind==="web"&&e.default.createElement("a",{href:p.href,target:"_blank",rel:"noopener noreferrer",className:"champis-cles-open-link"},e.default.createElement(f,{name:"external"}),(0,i.__)("Open the link","champis-net")))}var ie=`/*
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
`;function Te(){if(document.getElementById("champis-cles-styles"))return;let s=document.createElement("style");s.id="champis-cles-styles",s.textContent=ie,document.head.appendChild(s)}document.querySelectorAll(".champis-cles").forEach(s=>{Te(),(0,le.createRoot)(s).render(oe.default.createElement(ne,{language:s.getAttribute("data-language")??""}))});})();
