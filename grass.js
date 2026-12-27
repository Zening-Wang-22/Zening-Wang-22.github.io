(()=>{
const canvas=document.querySelector('canvas'),g=canvas.getContext('2d')
const calm=matchMedia('(prefers-reduced-motion: reduce)')
g.scale(1.5,1.5)
const rnd=Math.random,grass=[]
for(let i=0;i<26000;i++){
 const x=rnd()*1344,y=549+207*rnd(),d=(y-540)/216
 if(x>618&&x<728&&y<652)continue
 grass.push([x,y,d,(2+rnd()*8)*d,rnd()-.5])
}
let last=0
function frame(ms){
 requestAnimationFrame(frame)
 if(ms-last<39||calm.matches||main.className)return
 last=ms
 const t=ms*.001
 g.clearRect(0,535,1344,221)
 for(let k=0;k<2;k++){
  g.beginPath()
  for(let i=k;i<grass.length;i+=2){
   const [x,y,d,h,lean]=grass[i]
   const w=Math.sin(.021*x+.09*y-1.8*t+Math.sin(y*.12+t*.6))*.32+.16*Math.sin(x*.083-t*3+y)+.32
   g.moveTo(x,y);g.quadraticCurveTo(x+h*lean*.5,y-h*.52,x+h*(lean+w),y-h*(1-w*.28))
  }
  g.lineWidth=.72;g.strokeStyle=k?'rgba(241,210,144,.17)':'rgba(35,37,18,.26)';g.stroke()
 }
}
requestAnimationFrame(frame)
})()
