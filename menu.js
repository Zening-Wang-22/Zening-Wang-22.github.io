// The short version: a click on the menu blurs the hall and brings that page's words forward, without leaving it.
// The look is in type.css (#haze is the blur).
// The words are the same ones the rooms use (LINES in hello.js, bedroom.js, bathroom.js and hobbies.js).
(()=>{
const main=document.querySelector('main'),box=document.querySelector('#short');let on=null;
function write(lines){
 box.textContent='';
 for(const raw of lines){
  const [,mark,text]=raw.match(/^(#{0,2}) ?(.*)$/),el=document.createElement(['p','h2','h3'][mark.length]);
  text.split(/(\[[^\]]+\]\([^)]+\))/).forEach(part=>{const link=part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
   el.append(link?Object.assign(document.createElement('a'),{href:link[2],textContent:link[1],target:link[2].startsWith('mailto:')?'':'_blank',rel:'noopener noreferrer'}):part)});
  box.append(el);
 }
 box.scrollTop=0;
}
function close(){
 if(!on)return false;
 on.classList.remove('active');on.removeAttribute('aria-expanded');on=null;main.classList.remove('reading');return true;
}
function toggle(button,label){
 if(on===button){close();return}
 close();on=button;button.classList.add('active');button.setAttribute('aria-expanded','true');box.setAttribute('aria-label',label);
 write(window.words[label]);main.classList.add('reading');
}
// A click anywhere else puts the words away.
addEventListener('click',e=>{if(on&&!e.target.closest('#short,nav,#name'))close()},true);
window.short={toggle,close};
})();
