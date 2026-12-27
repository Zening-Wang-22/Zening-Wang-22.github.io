// Words that appear in the air. The chairs (here) type letter by letter; the book (bedroom.js) and the television
// (bathroom.js) show line after line.
// typed.start({room, lines, ...}); in a line, [label](address) makes a link; "# " makes a heading and "## " a small one.
(()=>{
let box,chars,n,timer,job;
document.fonts?.load('20px "VT323"'); // ready before the first words, so lines are measured in the right letters
const calm=matchMedia('(prefers-reduced-motion: reduce)');
function build(){
 box=document.createElement('div');box.className='typed rest '+job.place;chars=[];let read=[];
 for(const raw of job.lines){
  const level=raw.startsWith('## ')?2:raw.startsWith('# ')?1:0,text=level?raw.slice(level+1):raw,p=document.createElement('p');if(level)p.className='h'+level;
  text.split(/(\[[^\]]+\]\([^)]+\))/).filter(Boolean).forEach(part=>{
   const link=part.match(/^\[([^\]]+)\]\(([^)]+)\)$/),host=link?p.appendChild(Object.assign(document.createElement('a'),{href:link[2],target:link[2].startsWith('mailto:')?'':'_blank',rel:'noopener noreferrer',tabIndex:-1})):p;
   if(link)host.setAttribute('aria-label',link[1]);
   (link?link[1]:part).split(/( )/).filter(Boolean).forEach(word=>{const w=document.createElement('span');w.setAttribute('aria-hidden','true');if(word!==' ')w.className='w';
    for(const ch of word){const c=document.createElement('span');c.className='c';c.textContent=ch;w.append(c);chars.push(c)}host.append(w)})});
  chars[chars.length-1].end=level?1:2;read.push(text.replace(/\[([^\]]+)\]\([^)]+\)/g,'$1'));box.append(p)}
 const sr=document.createElement('span');sr.className='sr';sr.setAttribute('role','status');sr.textContent=read.join(' ');box.append(sr);
 job.host.append(box);
}
// Line by line: words that share a line fade in together.
function byLine(){
 const gap=job.gap;let y=-1e9,i=-1;box.classList.remove('rest');box.classList.add('lines');
 for(const w of box.querySelectorAll('.w')){const h=w.offsetHeight,m=w.offsetTop+h/2;if(Math.abs(m-y)>h*.4){i++;y=m}w.style.setProperty('--d',job.wait+i*gap+'ms')}
 box.querySelectorAll('a').forEach(a=>a.style.setProperty('--d',a.querySelector('.w').style.getPropertyValue('--d')));
 timer=setTimeout(finish,job.wait+i*gap+800);
}
function put(c){chars[n-1]?.classList.remove('at');c.classList.add('on','at');n++}
function step(){
 if(n>=chars.length)return finish();
 box.classList.remove('rest');const c=chars[n],s=job.speed;put(c);
 // An uneven hand: a breath at a comma, a longer one between lines.
 let d=s*(.65+Math.random()*.75);if(c.textContent===',')d+=s*4;if(/[.?]/.test(c.textContent)&&!c.end)d+=s*5;if(c.end){d+=job.pause;box.classList.add('rest')}
 timer=setTimeout(step,d);
}
function finish(){clearTimeout(timer);if(job.gap){box.classList.add('lines');n=chars.length}while(n<chars.length)put(chars[n]);box.classList.remove('rest');box.classList.add('done');box.querySelectorAll('a').forEach(a=>a.tabIndex=0)}
function start(o){
 if(box)return;job={place:'page',speed:20,pause:260,wait:o.gap?150:450,host:o.room,...o};n=0;build();document.activeElement?.blur?.();job.room.classList.add('talking');job.fit?.(box);job.onstart?.();
 if(calm.matches)return finish();if(job.gap)return byLine();timer=setTimeout(step,job.wait);
}
function stop(stay,quick){
 if(!box)return;clearTimeout(timer);const b=box,j=job;box=null;j.room.classList.remove('talking');j.onstop?.(stay);
 b.style.pointerEvents='none';b.animate({opacity:[1,0]},{duration:quick?1:420,easing:'ease-out',fill:'forwards'}).onfinish=()=>b.remove();
}
// While typing, a click shows the rest at once; afterwards, a click lets the words fade.
addEventListener('click',e=>{
 if(!box||e.target.closest('.typed a'))return;
 if(e.target.closest('#returnHall,#leaveBedroom,#leaveBathroom,#leaveHobbies,#wayOut a'))return stop(true); // leaving takes the words along
 e.stopPropagation();e.preventDefault();box.classList.contains('done')?stop():finish();
},true);
addEventListener('keydown',e=>{if(e.key==='Escape'&&box){e.stopImmediatePropagation();stop()}},true);
addEventListener('resize',()=>{if(box)job.fit?.(box)});
window.typed={start,stop};

/* ---- "Have a seat." ---- */
const lake=document.querySelector('#lake'),main=document.querySelector('main');let home=0;
const LINES=['# Hi, I’m Zening Wang.','You can call me Jasmine.','I’m a PhD student in Statistics at Rice University.','[Check my Rice University profile](https://profiles.rice.edu/student/jasmine-wang)','[zening.wang@rice.edu](mailto:zening.wang@rice.edu)'];
(window.words??={}).About=LINES; // the menu shows the same words
function sit(){
 const narrow=lake.scrollWidth>lake.clientWidth*1.5;home=lake.scrollLeft;
 start({room:lake,host:main,place:'sky',speed:52,pause:520,wait:narrow?900:420,
  lines:LINES,
  onstart(){if(narrow)lake.scrollTo({left:lake.scrollWidth*.03,behavior:'smooth'})}, // on a phone, look toward the open sky
  onstop(stay){if(!stay)lake.scrollTo({left:home,behavior:'smooth'})}});
}
for(const s of lake.querySelectorAll('#seats [role=button]')){s.onclick=sit;s.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();sit()}}}
new MutationObserver(()=>{if(lake.hidden&&job?.room===lake)stop(true,true)}).observe(lake,{attributes:true,attributeFilter:['hidden']});
})();
