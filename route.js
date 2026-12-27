// The browser's Back button (or a swipe on a phone) walks back to the hall instead of leaving the house.
// Every place has its own address, so it can also be shared:
//   hall.html#research, #teaching, #hobbies, #about    the words from the menu
//   hall.html#bedroom, #bathroom, #hill, #lakeside     the rooms
(()=>{
const main=document.querySelector('main'),$=s=>document.querySelector(s);
const words=['about','research','teaching','hobbies'],rooms={lakeside:['#lake','#returnHall'],bedroom:['#bedroom','#leaveBedroom'],bathroom:['#bathroom','#leaveBathroom'],hill:['#hobbies','#leaveHobbies']},names=Object.keys(rooms);
const busy=()=>[window.painting,window.bedroom,window.bathroom,window.hobbies].some(r=>r?.busy);
const known=h=>words.includes(h)||names.includes(h)?h:'';
const asked=()=>known(location.hash.slice(1));
// Where we are, read from the page itself.
function place(){
 const room=names.find(n=>!$(rooms[n][0]).hidden);if(room)return room;
 return main.classList.contains('reading')?$('nav .active')?.textContent.toLowerCase()||'':'';
}
let at='',walking=false; // the address last agreed on; whether an address is being followed
const write=(how,to)=>{try{history[how+'State']({inside:!!to&&(how==='push'||!!history.state?.inside)},'',to?'#'+to:location.pathname+location.search)}catch{}};
// The page changed: let the address follow.
function follow(){
 if(walking||busy())return;
 const now=place();if(now===at)return;
 const before=at;at=now;
 if(!before)write('push',now);
 else if(now)write('replace',now);
 else if(history.state?.inside)history.back();
 else write('replace','');
}
// The address changed (Back, Forward or a shared link): let the page follow.
async function go(){
 if(walking)return;walking=true;
 const rest=ms=>new Promise(r=>setTimeout(r,ms));
 for(let tries=0;tries<4;tries++){
  while(busy())await rest(60);
  const want=at=asked(),now=place();
  if(now===want)break;
  if(words.includes(want)&&(!now||words.includes(now)))$('nav').children[words.indexOf(want)].click();
  else if(words.includes(now))window.short.close();
  else if(now)$(rooms[now][1]).click();
  else document.querySelectorAll('.spot')[names.indexOf(want)].click();
  await rest(120);
 }
 walking=false;
}
const watch=new MutationObserver(follow);
watch.observe(main,{attributes:true,attributeFilter:['class']});
for(const n of names)watch.observe($(rooms[n][0]),{attributes:true,attributeFilter:['hidden']});
addEventListener('popstate',go);
if(asked())addEventListener('load',()=>setTimeout(go,500));
})();
