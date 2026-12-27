// The little door on the hill beside the lake: a soft fade through light, back to the front door.
// FADE is the length of the first half in milliseconds; the second half is "clear" in index.html.
(()=>{
const FADE=800;
const lake=document.querySelector('#lake');
document.head.insertAdjacentHTML('beforeend',`<style>
/* Same box as #seats, so the door stays on the picture at every window size. */
#wayOut{position:absolute;top:0;left:0;width:max(100%,calc(100dvh * 1672 / 941));height:100dvh;pointer-events:none}
@media(min-aspect-ratio:1672/941){#wayOut{height:calc(100vw * 941 / 1672);top:calc(36dvh - 100vw * 941 / 1672 * .36)}}
#wayOut svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
#wayOut a{outline:none;cursor:pointer}
#wayOut .reach{pointer-events:all;fill:transparent}
#wayOut .glow{opacity:0;mix-blend-mode:screen;transition:opacity .48s ease}
#wayOut a:is(:hover,:focus-visible) .glow{opacity:1;animation:none}
#wayOut .whisper{left:88.9%;top:24.6%;translate:-50% -100%}
#wayLight{position:fixed;inset:0;z-index:30;background:#ffefed;opacity:0}
@media(prefers-reduced-motion:no-preference){
  #lake:not([hidden]) #wayOut a:not(:hover,:focus-visible) .glow{animation:invite-out 6s ease-in-out -1.5s infinite}
  @keyframes invite-out{0%,55%,100%{opacity:0}78%{opacity:.5}}
}</style>`);
// Only blurred light, no outline: a small warm core in the open gap and a wide faint halo.
lake.insertAdjacentHTML('beforeend',`<div id="wayOut"><svg viewBox="0 0 1672 941" preserveAspectRatio="xMidYMid slice"><defs><filter id="doorCore" x="-200%" y="-200%" width="500%" height="500%"><feGaussianBlur stdDeviation="6"/></filter><filter id="doorHalo" x="-200%" y="-200%" width="500%" height="500%"><feGaussianBlur stdDeviation="17"/></filter></defs>
<a href="index.html" aria-label="Go through the little door, back to the front door"><path class="reach" d="M1452 222H1528V300H1452Z"/><g class="glow"><ellipse cx="1489" cy="264" rx="27" ry="32" fill="#ffbf9e" opacity=".55" filter="url(#doorHalo)"/><ellipse cx="1488" cy="266" rx="8" ry="17" fill="#fff2d2" opacity=".8" filter="url(#doorCore)"/></g></a></svg><span class="whisper" aria-hidden="true">Shall we step back outside?</span></div>`);
const door=lake.querySelector('#wayOut a'),tip=lake.querySelector('#wayOut .whisper');
const say=()=>tip.classList.add('visible'),hush=()=>tip.classList.remove('visible');
door.onpointerenter=say;door.onfocus=()=>{if(door.matches(':focus-visible'))say()};door.onpointerleave=door.onblur=door.onpointercancel=hush;
let light;
door.onclick=e=>{
 if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 e.preventDefault();if(light||window.painting?.busy)return;
 light=document.createElement('div');light.id='wayLight';document.body.append(light);
 const sky=new Image;sky.src='sky.webp';
 Promise.all([light.animate({opacity:[0,1]},{duration:FADE,easing:'ease-in-out',fill:'forwards'}).finished,Promise.race([sky.decode().catch(()=>{}),new Promise(r=>setTimeout(r,3000))])]).then(()=>location.assign('index.html#outside'));
};
addEventListener('pageshow',e=>{if(e.persisted){light?.remove();light=null}}); // browser Back button
})();
