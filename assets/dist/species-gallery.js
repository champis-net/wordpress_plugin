(()=>{var U=Object.create;var $=Object.defineProperty;var _=Object.getOwnPropertyDescriptor;var j=Object.getOwnPropertyNames;var O=Object.getPrototypeOf,B=Object.prototype.hasOwnProperty;var w=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var K=(e,t,o,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let l of j(t))!B.call(e,l)&&l!==o&&$(e,l,{get:()=>t[l],enumerable:!(r=_(t,l))||r.enumerable});return e};var x=(e,t,o)=>(o=e!=null?U(O(e)):{},K(t||!e||!e.__esModule?$(o,"default",{value:e,enumerable:!0}):o,e));var k=w((te,z)=>{z.exports=window.React});var M=w((ne,L)=>{L.exports=window.ReactDOM});var C=w((oe,H)=>{H.exports=window.wp.i18n});var D=w((ie,q)=>{q.exports=window.ReactDOM});var y=x(k()),F=x(M()),P=x(C());var n=x(k()),A=x(D()),m=x(C());var Y=(document.documentElement.lang||"fr").toLowerCase();var G=new Intl.Collator(Y,{numeric:!0,sensitivity:"base"});var E=e=>(t,o)=>{let r=e(t),l=e(o);return!r||!l?(r?0:1)-(l?0:1):G.compare(r,l)},X=E(e=>e.attributes.speciesDisplay?.canonicalName),T=(e,t)=>(e.attributes.createdAt??"").localeCompare(t.attributes.createdAt??"")||Number(e.id)-Number(t.id),le={number:{label:(0,m.__)("Number","champis-net"),compare:E(e=>e.attributes.label)},scientific:{label:(0,m.__)("Scientific name","champis-net"),compare:X},vernacular:{label:(0,m.__)("Common name","champis-net"),compare:E(e=>e.attributes.vernacularName)},newest:{label:(0,m.__)("Latest additions","champis-net"),compare:(e,t)=>T(t,e)},oldest:{label:(0,m.__)("First additions","champis-net"),compare:T}};var W={image:"M5 21q-.825 0-1.412-.587T3 19V5q0-.825.588-1.412T5 3h14q.825 0 1.413.588T21 5v14q0 .825-.587 1.413T19 21zm1-4h12l-3.75-5-3 4L9 13z",close:"M6.4 19 5 17.6l5.6-5.6L5 6.4 6.4 5l5.6 5.6L17.6 5 19 6.4 13.4 12l5.6 5.6-1.4 1.4-5.6-5.6z",prev:"M14 18l-6-6 6-6 1.4 1.4-4.6 4.6 4.6 4.6z",next:"M12.6 12 8 7.4 9.4 6l6 6-6 6L8 16.6z",play:"M8 5v14l11-7z",more:"M12 15.4l-6-6L7.4 8l4.6 4.6L16.6 8 18 9.4z",info:"M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z",excel:"M20 2H4c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM8 20H4v-4h4v4zm0-6H4v-4h4v4zm0-6H4V4h4v4zm6 12h-4v-4h4v4zm0-6h-4v-4h4v4zm0-6h-4V4h4v4zm6 12h-4v-4h4v4zm0-6h-4v-4h4v4zm0-6h-4V4h4v4z",pdf:"M20 2H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-8.5 7.5c0 .83-.67 1.5-1.5 1.5H9v2H7.5V7H10c.83 0 1.5.67 1.5 1.5v1zm5 2c0 .83-.67 1.5-1.5 1.5h-2.5V7H15c.83 0 1.5.67 1.5 1.5v3zm4-3H19v1h1.5V11H19v2h-1.5V7h3v1.5zM9 9.5h1v-1H9v1zM4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm10 5.5h1v-3h-1v3z"};function S({name:e}){return n.default.createElement("svg",{viewBox:"0 0 24 24","aria-hidden":"true",focusable:"false"},n.default.createElement("path",{d:W[e]}))}function V({slides:e,index:t,onIndex:o,onClose:r,title:l=(0,m.__)("Exhibition photos","champis-net")}){let b=(0,n.useRef)(null),f=(0,n.useRef)(null),i=e.length,c=e[t],g=(0,n.useCallback)(()=>o(s=>(s+1)%i),[i,o]),h=(0,n.useCallback)(()=>o(s=>(s-1+i)%i),[i,o]);(0,n.useEffect)(()=>{let s=document.activeElement,p=document.documentElement.style.overflow;return document.documentElement.style.overflow="hidden",b.current?.querySelector("button")?.focus(),()=>{document.documentElement.style.overflow=p,s?.focus?.()}},[]),(0,n.useEffect)(()=>{let s=p=>{if(p.key==="Escape")r();else if(p.key==="ArrowRight"&&i>1)g();else if(p.key==="ArrowLeft"&&i>1)h();else if(p.key==="Tab"){let a=[...b.current.querySelectorAll("button")],d=a.indexOf(document.activeElement);p.preventDefault(),a[(d+(p.shiftKey?-1:1)+a.length)%a.length]?.focus()}};return window.addEventListener("keydown",s),()=>window.removeEventListener("keydown",s)},[i,g,h,r]),(0,n.useEffect)(()=>{i>1&&(new Image().src=e[(t+1)%i].url)},[e,t,i]);let N=s=>{if(!f.current||i<2)return;let p=s.changedTouches[0].clientX-f.current.x,a=s.changedTouches[0].clientY-f.current.y;f.current=null,Math.abs(p)>50&&Math.abs(p)>Math.abs(a)&&(p<0?g():h())},v=s=>s.stopPropagation();return(0,A.createPortal)(n.default.createElement("div",{ref:b,className:"champis-expo-viewer",role:"dialog","aria-modal":"true","aria-label":(0,m.sprintf)((0,m.__)("%1$s, %2$d of %3$d","champis-net"),l,t+1,i),onClick:r,onTouchStart:s=>{f.current={x:s.touches[0].clientX,y:s.touches[0].clientY}},onTouchEnd:N},n.default.createElement("div",{className:"champis-expo-viewer-top"},n.default.createElement("span",null,i>1?`${t+1} / ${i}`:""),n.default.createElement("button",{type:"button","aria-label":(0,m.__)("Close","champis-net"),onClick:r},n.default.createElement(S,{name:"close"}))),n.default.createElement("figure",null,n.default.createElement("img",{key:c.url,src:c.url,alt:c.alt,width:c.width??void 0,height:c.height??void 0,onClick:v}),c.captionHtml!==void 0?n.default.createElement("figcaption",{onClick:v,dangerouslySetInnerHTML:{__html:c.captionHtml}}):n.default.createElement("figcaption",{onClick:v},c.label&&n.default.createElement(n.default.Fragment,null,c.label," \xB7 "),c.determined?n.default.createElement("i",null,c.name):c.name,c.vernacular&&n.default.createElement(n.default.Fragment,null," \xB7 ",c.vernacular))),i>1&&n.default.createElement(n.default.Fragment,null,n.default.createElement("button",{type:"button",className:"champis-expo-viewer-prev","aria-label":(0,m.__)("Previous photo","champis-net"),onClick:s=>{v(s),h()}},n.default.createElement(S,{name:"prev"})),n.default.createElement("button",{type:"button",className:"champis-expo-viewer-next","aria-label":(0,m.__)("Next photo","champis-net"),onClick:s=>{v(s),g()}},n.default.createElement(S,{name:"next"})))),document.body)}var I=`/*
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
`;function J(){if(document.getElementById("champis-viewer-styles"))return;let e=document.createElement("style");e.id="champis-viewer-styles",e.textContent=I,document.head.appendChild(e)}function Q({slides:e,start:t,onClose:o}){let[r,l]=(0,y.useState)(t);return y.default.createElement(V,{slides:e,index:r,onIndex:l,onClose:()=>o(r),title:(0,P.__)("Species photos","champis-net")})}function R(e){let t=e.querySelector(".champis-species-gallery-track"),o=t?Array.from(t.children):[];if(!o.length)return;let r=e.querySelector(".champis-species-gallery-prev"),l=e.querySelector(".champis-species-gallery-next"),b=e.querySelector(".champis-species-gallery-count"),f=e.querySelector(".champis-species-gallery-expand"),i=0,c=0,g=()=>{i=Math.min(o.length-1,Math.max(0,Math.round(t.scrollLeft/t.clientWidth))),b&&(b.textContent=`${i+1} / ${o.length}`)},h=(a,d="smooth")=>{let u=(a+o.length)%o.length;t.scrollTo({left:o[u].offsetLeft,behavior:d})};t.addEventListener("scroll",()=>{cancelAnimationFrame(c),c=requestAnimationFrame(g)},{passive:!0}),t.addEventListener("keydown",a=>{a.key==="ArrowLeft"?(a.preventDefault(),h(i-1)):a.key==="ArrowRight"&&(a.preventDefault(),h(i+1))}),o.length>1&&r&&l&&b&&(r.addEventListener("click",()=>h(i-1)),l.addEventListener("click",()=>h(i+1)),r.hidden=!1,l.hidden=!1,b.hidden=!1);let N=o.map(a=>{let d=a.querySelector(".champis-species-gallery-photo"),u=d.querySelector("img");return{url:d.href,width:parseInt(u.getAttribute("width"),10)||void 0,height:parseInt(u.getAttribute("height"),10)||void 0,alt:u.alt,captionHtml:a.querySelector("figcaption")?.innerHTML??""}}),v=document.createElement("div");e.appendChild(v);let s=(0,F.createRoot)(v),p=a=>{J(),s.render(y.default.createElement(Q,{slides:N,start:a,onClose:d=>{s.render(null),h(d,"auto")}}))};o.forEach((a,d)=>{a.querySelector(".champis-species-gallery-photo").addEventListener("click",u=>{u.metaKey||u.ctrlKey||u.shiftKey||u.button!==0||(u.preventDefault(),u.stopPropagation(),p(d))})}),f&&(f.addEventListener("click",()=>p(i)),f.hidden=!1),e.classList.add("is-ready"),g()}document.querySelectorAll(".champis-species-gallery").forEach(R);})();
