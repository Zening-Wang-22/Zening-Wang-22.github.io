// In a room, when the mouse has been still for a while, the things to click light up with their whispers.
// They stay lit until something is opened or the visitor leaves. The look is .show in type.css.
(()=>{
const WAIT=4000,LATEST=10000; // milliseconds of stillness; and the longest wait even if the mouse keeps moving
const rooms=[...document.querySelectorAll('#lake,#bedroom,#bathroom,#hobbies')];
const main=document.querySelector('main');
let room=null,still=0,latest=0;
const light=()=>{clearTimeout(still);clearTimeout(latest);room?.classList.add('show')};
const wait=()=>{clearTimeout(still);if(room&&!room.classList.contains('show'))still=setTimeout(light,WAIT)};
function look(){
 const now=main.classList.contains('walking')?null:rooms.find(r=>!r.hidden&&!r.matches('.talking'))||null; // start counting once we have arrived
 if(now===room)return;
 clearTimeout(still);clearTimeout(latest);room?.classList.remove('show');room=now;
 if(room){wait();latest=setTimeout(light,LATEST)}
}
const eye=new MutationObserver(look);
for(const el of [main,...rooms])eye.observe(el,{attributes:true,attributeFilter:['hidden','class']});
for(const e of ['pointermove','pointerdown','keydown','wheel','touchmove'])addEventListener(e,wait,{passive:true});
})();
