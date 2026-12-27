(()=>{
const lake=document.querySelector('#lake'), image=lake.querySelector('img'),canvas=document.createElement('canvas');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const gl=canvas.getContext('webgl',{alpha:false,antialias:false});
if(!gl)return;
const fs=`precision highp float;
uniform sampler2D photo;
uniform float t,go;
varying vec2 uv;
float ramp(float a,float b,float v){return smoothstep(a,b,v);}
float band(float a,float b,float w,float v){return ramp(a-w,a,v)*(1.-ramp(b,b+w,v));}
float oval(vec2 p,vec2 c,vec2 r){return 1.-smoothstep(.62,1.,length((p-c)/r));}
float swell(vec2 p){
 return sin(.026*p.x+.129*p.y+t*1.51)*.48+sin(.014*p.x-.223*p.y+t*1.06)*.32+sin(.047*p.x+.383*p.y-t*2.13)*.20;
}
void lamp(vec2 p,vec2 c,float r,float phase,inout vec2 d,inout float light){
 vec2 v=p-c;
 float h=1.85*sin(t*1.17+phase)+.65*sin(.73*t+phase*2.);
 float ball=oval(p,c,vec2(r+13.,r+9.));
 float reflection=oval(p,c+vec2(0.,r+24.),vec2(r+12.,36.));
 d=mix(d,vec2(.65*sin(.83*t+phase),h),ball);
 d.y+=reflection*h*.44*(1.-ball);
 float dist=length(vec2(v.x,(v.y-r+h)*4.));
 float ring=fract(t*.19+phase);
 light+=.065*sin(3.14159*ring)*(1.-smoothstep(.3,2.8,abs(dist-r-35.*ring)))*(1.-ball);
}
void main(){
 vec2 size=vec2(1672.,941.),p=uv*size;
 float x=p.x,y=p.y;
 vec2 d=vec2(0.);float light=0.;float sail=0.;
 if(y<390.){
  float top=band(65.,174.,40.,y)*(1.-ramp(490.,705.,x));
  float lower=band(261.,320.,32.,y)*(1.-ramp(860.,1080.,x));
  float horizon=1.-ramp(293.,376.,y+x*.071);
  // The clouds sail to the right only: go runs once from -.5 to .5 after we arrive, slower and slower.
  sail=-(top*120.+lower*92.)*horizon*ramp(0.,96.,x);
 }
 // Signed distance to the near and far grassy banks.
 float edge=758.-.354*x-.000043*x*x;
 float bank=463.+.00013*max(x-260.,0.)*max(x-260.,0.);
 float water=ramp(bank+2.,bank+17.,y)*(1.-ramp(edge-24.,edge-3.,y))*(1.-ramp(600.,684.,x));
 if(y>445.&&x<690.){
  float w=swell(p);
  d+=water*vec2(.82*w,.76*w+.34*sin(y*.67+x*.023+t*1.6));
  light+=water*(.012*w+.016*pow(max(0.,w),4.));
  lamp(p,vec2(105.,485.),9.,.1,d,light);
  lamp(p,vec2(247.,532.),15.,2.2,d,light);
  lamp(p,vec2(407.,475.),6.,4.4,d,light);
  lamp(p,vec2(479.,496.),6.,1.5,d,light);
 }
 float gust=sin(t*1.22-x*.008)+.35*sin(t*2.14-x*.014+.008*y);
 if(y>275.){
  float shore=band(edge+19.,edge+57.,23.,y)*(1.-ramp(580.,665.,x));
  float meadow=max(shore,max(oval(p,vec2(220.,915.),vec2(550.,149.)),oval(p,vec2(1660.,890.),vec2(254.,176.))*ramp(1485.,1530.,x)));
  meadow=max(meadow,band(411.,446.,11.,y)*(1.-ramp(588.,664.,x)));
  meadow=max(meadow,ramp(1505.,1550.,x)*band(440.,777.,60.,y));
  float blades=sin(x*.108+y*.031+t*.86);
  d+=meadow*vec2(1.85*gust+.42*blades,.32*gust);
  float grass=oval(p,vec2(796.,903.),vec2(275.,92.));
  d.x+=grass*(.67*gust+.23*blades);
  // Flexible stems pivot at the vase neck.
  float petals=max(oval(p,vec2(1002.,367.),vec2(102.,94.)),oval(p,vec2(912.,398.),vec2(57.,42.)));
  float flex=clamp((426.-y)/115.,0.,1.);
  float wind=sin(t*1.22-8.)+.32*sin(t*2.14-11.);
  d.x+=petals*wind*(3.65*flex*flex+2.4*oval(p,vec2(899.,398.),vec2(48.,31.)));
  d.y+=petals*wind*(1008.-x)*.009;
 }
 vec3 color=texture2D(photo,(p+d+vec2(sail*go,0.))/size).rgb;
 gl_FragColor=vec4(color+light*vec3(1.,.86,.75),1.);
}`;
function shader(type,src){const sh=gl.createShader(type);gl.shaderSource(sh,src);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));return sh}
const prog=gl.createProgram();
gl.attachShader(prog,shader(gl.VERTEX_SHADER,'attribute vec2 pos;varying highp vec2 uv;void main(){uv=vec2(pos.x,-pos.y)*.5+.5;gl_Position=vec4(pos,0.,1.);}'));
gl.attachShader(prog,shader(gl.FRAGMENT_SHADER,fs));gl.linkProgram(prog);
if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(prog));
gl.useProgram(prog);
const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
const loc=gl.getAttribLocation(prog,'pos');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
const time=gl.getUniformLocation(prog,'t'),go=gl.getUniformLocation(prog,'go');
// Shared with painting.js, so the clouds are in the same place on both sides of the frame. lakeSince is set in hall.html.
window.lakeSail=ms=>.5-Math.exp(((window.lakeSince||0)-ms)/70000);
let id,prev=0,ready=false;
function draw(now){if(now-prev>=15){gl.uniform1f(time,now*.001);gl.uniform1f(go,lakeSail(now));gl.drawArrays(gl.TRIANGLES,0,3);prev=now}id=requestAnimationFrame(draw)}
function sync(){
 cancelAnimationFrame(id);
 if(!ready)return;
 const active=!lake.hidden&&!document.hidden&&!reduce.matches&&!gl.isContextLost();
 image.style.display=active?'none':'block';canvas.style.display=active?'block':'none';
 if(active){prev=-100;draw(performance.now())}
}
image.decode().then(()=>{
 canvas.width=image.naturalWidth;canvas.height=image.naturalHeight;gl.viewport(0,0,canvas.width,canvas.height);
 gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
 for(const key of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,key,gl.CLAMP_TO_EDGE);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,image);
 canvas.setAttribute('aria-label',image.alt);canvas.setAttribute('role','img');image.after(canvas);ready=true;sync();
});
new MutationObserver(sync).observe(lake,{attributes:true,attributeFilter:['hidden']});
document.addEventListener('visibilitychange',sync);reduce.addEventListener('change',sync);canvas.addEventListener('webglcontextlost',sync);
})();
