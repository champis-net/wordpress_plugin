(()=>{var V=Object.create;var E=Object.defineProperty;var P=Object.getOwnPropertyDescriptor;var F=Object.getOwnPropertyNames;var I=Object.getPrototypeOf,j=Object.prototype.hasOwnProperty;var w=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var O=(e,t,n,a)=>{if(t&&typeof t=="object"||typeof t=="function")for(let l of F(t))!j.call(e,l)&&l!==n&&E(e,l,{get:()=>t[l],enumerable:!(a=P(t,l))||a.enumerable});return e};var x=(e,t,n)=>(n=e!=null?V(I(e)):{},O(t||!e||!e.__esModule?E(n,"default",{value:e,enumerable:!0}):n,e));var N=w((Z,$)=>{$.exports=window.React});var S=w((J,z)=>{z.exports=window.ReactDOM});var M=w((Q,L)=>{L.exports=window.ReactDOM});var g=x(N()),A=x(S());var o=x(N()),H=x(M());var U=new Intl.Collator("fr",{numeric:!0,sensitivity:"base"});var k=e=>(t,n)=>{let a=e(t),l=e(n);return!a||!l?(a?0:1)-(l?0:1):U.compare(a,l)},B=k(e=>e.attributes.speciesDisplay?.canonicalName),q=(e,t)=>(e.attributes.createdAt??"").localeCompare(t.attributes.createdAt??"")||Number(e.id)-Number(t.id),oe={number:{label:"Num\xE9ro",compare:k(e=>e.attributes.label)},scientific:{label:"Nom scientifique",compare:B},vernacular:{label:"Nom vernaculaire",compare:k(e=>e.attributes.vernacularName)},newest:{label:"Derniers ajouts",compare:(e,t)=>q(t,e)},oldest:{label:"Premiers ajouts",compare:q}};var K={image:"M5 21q-.825 0-1.412-.587T3 19V5q0-.825.588-1.412T5 3h14q.825 0 1.413.588T21 5v14q0 .825-.587 1.413T19 21zm1-4h12l-3.75-5-3 4L9 13z",close:"M6.4 19 5 17.6l5.6-5.6L5 6.4 6.4 5l5.6 5.6L17.6 5 19 6.4 13.4 12l5.6 5.6-1.4 1.4-5.6-5.6z",prev:"M14 18l-6-6 6-6 1.4 1.4-4.6 4.6 4.6 4.6z",next:"M12.6 12 8 7.4 9.4 6l6 6-6 6L8 16.6z",play:"M8 5v14l11-7z",more:"M12 15.4l-6-6L7.4 8l4.6 4.6L16.6 8 18 9.4z",info:"M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z",excel:"M20 2H4c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM8 20H4v-4h4v4zm0-6H4v-4h4v4zm0-6H4V4h4v4zm6 12h-4v-4h4v4zm0-6h-4v-4h4v4zm0-6h-4V4h4v4zm6 12h-4v-4h4v4zm0-6h-4v-4h4v4zm0-6h-4V4h4v4z",pdf:"M20 2H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-8.5 7.5c0 .83-.67 1.5-1.5 1.5H9v2H7.5V7H10c.83 0 1.5.67 1.5 1.5v1zm5 2c0 .83-.67 1.5-1.5 1.5h-2.5V7H15c.83 0 1.5.67 1.5 1.5v3zm4-3H19v1h1.5V11H19v2h-1.5V7h3v1.5zM9 9.5h1v-1H9v1zM4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm10 5.5h1v-3h-1v3z"};function C({name:e}){return o.default.createElement("svg",{viewBox:"0 0 24 24","aria-hidden":"true",focusable:"false"},o.default.createElement("path",{d:K[e]}))}function D({slides:e,index:t,onIndex:n,onClose:a,title:l="Photos de l'exposition"}){let f=(0,o.useRef)(null),d=(0,o.useRef)(null),s=e.length,c=e[t],v=(0,o.useCallback)(()=>n(i=>(i+1)%s),[s,n]),m=(0,o.useCallback)(()=>n(i=>(i-1+s)%s),[s,n]);(0,o.useEffect)(()=>{let i=document.activeElement,p=document.documentElement.style.overflow;return document.documentElement.style.overflow="hidden",f.current?.querySelector("button")?.focus(),()=>{document.documentElement.style.overflow=p,i?.focus?.()}},[]),(0,o.useEffect)(()=>{let i=p=>{if(p.key==="Escape")a();else if(p.key==="ArrowRight"&&s>1)v();else if(p.key==="ArrowLeft"&&s>1)m();else if(p.key==="Tab"){let r=[...f.current.querySelectorAll("button")],h=r.indexOf(document.activeElement);p.preventDefault(),r[(h+(p.shiftKey?-1:1)+r.length)%r.length]?.focus()}};return window.addEventListener("keydown",i),()=>window.removeEventListener("keydown",i)},[s,v,m,a]),(0,o.useEffect)(()=>{s>1&&(new Image().src=e[(t+1)%s].url)},[e,t,s]);let y=i=>{if(!d.current||s<2)return;let p=i.changedTouches[0].clientX-d.current.x,r=i.changedTouches[0].clientY-d.current.y;d.current=null,Math.abs(p)>50&&Math.abs(p)>Math.abs(r)&&(p<0?v():m())},b=i=>i.stopPropagation();return(0,H.createPortal)(o.default.createElement("div",{ref:f,className:"champis-expo-viewer",role:"dialog","aria-modal":"true","aria-label":`${l}, ${t+1} sur ${s}`,onClick:a,onTouchStart:i=>{d.current={x:i.touches[0].clientX,y:i.touches[0].clientY}},onTouchEnd:y},o.default.createElement("div",{className:"champis-expo-viewer-top"},o.default.createElement("span",null,s>1?`${t+1} / ${s}`:""),o.default.createElement("button",{type:"button","aria-label":"Fermer",onClick:a},o.default.createElement(C,{name:"close"}))),o.default.createElement("figure",null,o.default.createElement("img",{key:c.url,src:c.url,alt:c.alt,width:c.width??void 0,height:c.height??void 0,onClick:b}),c.captionHtml!==void 0?o.default.createElement("figcaption",{onClick:b,dangerouslySetInnerHTML:{__html:c.captionHtml}}):o.default.createElement("figcaption",{onClick:b},c.label&&o.default.createElement(o.default.Fragment,null,c.label," \xB7 "),c.determined?o.default.createElement("i",null,c.name):c.name,c.vernacular&&o.default.createElement(o.default.Fragment,null," \xB7 ",c.vernacular))),s>1&&o.default.createElement(o.default.Fragment,null,o.default.createElement("button",{type:"button",className:"champis-expo-viewer-prev","aria-label":"Photo pr\xE9c\xE9dente",onClick:i=>{b(i),m()}},o.default.createElement(C,{name:"prev"})),o.default.createElement("button",{type:"button",className:"champis-expo-viewer-next","aria-label":"Photo suivante",onClick:i=>{b(i),v()}},o.default.createElement(C,{name:"next"})))),document.body)}var T=`/*
 * La visionneuse plein \xE9cran des photos (Viewer, expo-widget.jsx) : le
 * diaporama de la liste d'une exposition (expo.js) et celui d'une fiche
 * esp\xE8ce (species-gallery.js), qui l'ajoutent chacun \xE0 la page avec leurs
 * styles. Sombre, par-dessus la page, quel que soit le th\xE8me.
 */

.champis-expo-viewer {
    position: fixed;
    inset: 0;
    z-index: 100000;
    display: flex;
    flex-direction: column;
    background: rgba(0, 0, 0, 0.9);
    color: #fff;
    animation: champis-expo-fade 0.2s ease-out;
}

@keyframes champis-expo-fade {
    from { opacity: 0; }
}

.champis-expo-viewer-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0.75em 1em;
}

.champis-expo-viewer figure {
    flex: 1;
    min-height: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    margin: 0;
    padding: 0 1em 1em;
}

.champis-expo-viewer img {
    width: auto;
    height: auto;
    max-width: 100%;
    max-height: calc(100vh - 9em);
    margin: 0;
    border-radius: 6px;
    object-fit: contain;
}

.champis-expo-viewer figcaption {
    margin-top: 0.75em;
    text-align: center;
}

.champis-expo-viewer button {
    all: unset;
    box-sizing: border-box;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 44px;
    height: 44px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.12);
    color: #fff;
    cursor: pointer;
}

.champis-expo-viewer button:hover {
    background: rgba(255, 255, 255, 0.25);
}

.champis-expo-viewer button:focus-visible {
    outline: 2px solid #fff;
    outline-offset: 2px;
}

.champis-expo-viewer button svg {
    width: 26px;
    height: 26px;
    fill: currentColor;
}

.champis-expo-viewer .champis-expo-viewer-prev,
.champis-expo-viewer .champis-expo-viewer-next {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
}

/* Aussi pr\xE9cis que la r\xE8gle des boutons ci-dessus (all: unset). */
.champis-expo-viewer .champis-expo-viewer-prev {
    left: 1em;
}

.champis-expo-viewer .champis-expo-viewer-next {
    right: 1em;
}

/* Une l\xE9gende \xE9crite par la fiche esp\xE8ce (captionHtml) : le nom, puis la
   liste et sa date, chacun sur sa ligne ; ses liens restent lisibles sur le
   fond sombre. */
.champis-expo-viewer figcaption > span {
    display: block;
}

.champis-expo-viewer figcaption .champis-species-gallery-list {
    margin-top: 0.15em;
    font-size: 0.9em;
    opacity: 0.85;
}

.champis-expo-viewer figcaption a {
    color: inherit;
}

@media (prefers-reduced-motion: reduce) {
    .champis-expo-viewer {
        animation: none;
    }
}
`;function _(){if(document.getElementById("champis-viewer-styles"))return;let e=document.createElement("style");e.id="champis-viewer-styles",e.textContent=T,document.head.appendChild(e)}function X({slides:e,start:t,onClose:n}){let[a,l]=(0,g.useState)(t);return g.default.createElement(D,{slides:e,index:a,onIndex:l,onClose:()=>n(a),title:"Photos de l'esp\xE8ce"})}function G(e){let t=e.querySelector(".champis-species-gallery-track"),n=t?Array.from(t.children):[];if(!n.length)return;let a=e.querySelector(".champis-species-gallery-prev"),l=e.querySelector(".champis-species-gallery-next"),f=e.querySelector(".champis-species-gallery-count"),d=e.querySelector(".champis-species-gallery-expand"),s=0,c=0,v=()=>{s=Math.min(n.length-1,Math.max(0,Math.round(t.scrollLeft/t.clientWidth))),f&&(f.textContent=`${s+1} / ${n.length}`)},m=(r,h="smooth")=>{let u=(r+n.length)%n.length;t.scrollTo({left:n[u].offsetLeft,behavior:h})};t.addEventListener("scroll",()=>{cancelAnimationFrame(c),c=requestAnimationFrame(v)},{passive:!0}),t.addEventListener("keydown",r=>{r.key==="ArrowLeft"?(r.preventDefault(),m(s-1)):r.key==="ArrowRight"&&(r.preventDefault(),m(s+1))}),n.length>1&&a&&l&&f&&(a.addEventListener("click",()=>m(s-1)),l.addEventListener("click",()=>m(s+1)),a.hidden=!1,l.hidden=!1,f.hidden=!1);let y=n.map(r=>{let h=r.querySelector(".champis-species-gallery-photo"),u=h.querySelector("img");return{url:h.href,width:parseInt(u.getAttribute("width"),10)||void 0,height:parseInt(u.getAttribute("height"),10)||void 0,alt:u.alt,captionHtml:r.querySelector("figcaption")?.innerHTML??""}}),b=document.createElement("div");e.appendChild(b);let i=(0,A.createRoot)(b),p=r=>{_(),i.render(g.default.createElement(X,{slides:y,start:r,onClose:h=>{i.render(null),m(h,"auto")}}))};n.forEach((r,h)=>{r.querySelector(".champis-species-gallery-photo").addEventListener("click",u=>{u.metaKey||u.ctrlKey||u.shiftKey||u.button!==0||(u.preventDefault(),u.stopPropagation(),p(h))})}),d&&(d.addEventListener("click",()=>p(s)),d.hidden=!1),e.classList.add("is-ready"),v()}document.querySelectorAll(".champis-species-gallery").forEach(G);})();
