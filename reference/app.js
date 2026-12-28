'use strict'
// Coordinates in mm. All modes share the same triangle mesh.
const $=s=>document.getElementById(s),rad=Math.PI/180
const canvas=$('model'),ctx=canvas.getContext('2d'),hud=$('marks').getContext('2d')
const W=1280,H=960,pixels=ctx.createImageData(W,H),zbuf=new Float32Array(W*H)
const C=Math.cos,S=Math.sin,clamp=(v,a,b)=>Math.min(b,Math.max(a,v))
let angle=30,view='orbit',yaw=33,pitch=24,drag
const steel=[68,90,111],dark=[33,51,70],light=[165,185,201],orange=[238,96,36],white=[220,230,236]
function project([x,y,z]){
 if(view==='front')return [170+3*x,418-3*y,z]
 if(view==='side')return [320-3*z,418-3*y,x]
 if(view==='top')return [170+3*x,240+3*z,y]
 x-=49;y-=48
 const a=yaw*rad,b=pitch*rad,u=x*C(a)-z*S(a),v=x*S(a)+z*C(a)
 const depth=v*C(b)+y*S(b),k=395/(395-depth)
 return [320+u*scale*k,240-(y*C(b)-v*S(b))*scale*k,k]
}
// Rasterise double-sided faces. Third coordinate grows towards the viewer.
function triangle(a,b,c,color){
 let [x,y,z]=a,X=b[0]-x,Y=b[1]-y,U=c[0]-x,V=c[1]-y
 const det=X*V-Y*U
 if(Math.abs(det)<1e-7)return
 const x0=Math.max(0,Math.floor(Math.min(x,b[0],c[0]))),x1=Math.min(W-1,Math.ceil(Math.max(x,b[0],c[0])))
 const y0=Math.max(0,Math.floor(Math.min(y,b[1],c[1]))),y1=Math.min(H-1,Math.ceil(Math.max(y,b[1],c[1])))
 const data=pixels.data
 for(let j=y0;j<=y1;j++)for(let i=x0;i<=x1;i++){
  const dx=i+.5-x,dy=j+.5-y,u=(dx*V-dy*U)/det,v=(dy*X-dx*Y)/det
  if(u< -1e-7||v< -1e-7||u+v>1.0000001)continue
  const d=z+u*(b[2]-z)+v*(c[2]-z),k=j*W+i
  if(d<zbuf[k])continue
  zbuf[k]=d;const o=k*4
  data[o]=color[0];data[o+1]=color[1];data[o+2]=color[2];data[o+3]=255
 }
}
function face(points,col,f=1){
 const v=points.map(p=>{const [x,y,z]=project(p);return [2*x,2*y,z]})
 const shade=col.map(c=>Math.round(c*f))
 for(let i=1;i<v.length-1;i++)triangle(v[0],v[i],v[i+1],shade)
}
function box(x,X,y,Y,z,Z,col){
 const a=[x,y,z],b=[X,y,z],c=[X,Y,z],d=[x,Y,z],e=[x,y,Z],f=[X,y,Z],g=[X,Y,Z],h=[x,Y,Z]
 face([a,b,c,d],col,.78);face([e,f,g,h],col)
 face([a,d,h,e],col,.88);face([b,c,g,f],col,.68)
 face([d,c,g,h],col,1.16);face([a,b,f,e],col,.55)
}
function extrude(poly,z,Z,col){
 const a=poly.map(([x,y])=>[x,y,z]),b=poly.map(([x,y])=>[x,y,Z])
 face(a,col,.82);face(b,col)
 a.forEach(([x,y],i)=>{
  const j=(i+1)%a.length,dx=a[j][0]-x,dy=a[j][1]-y
  const l=(-dx-.35*dy)/Math.hypot(dx,dy)
  face([a[i],a[j],b[j],b[i]],col,.78+.39*l+.12*Math.pow(Math.max(l,0),8))
 })
}
function arc(x,y,r,a,b,n=32){
 return Array.from({length:n+1},(_,i)=>[x+r*C(a+(b-a)*i/n),y+r*S(a+(b-a)*i/n)])
}
function cylinder(x,y,r,z,Z,col){
 extrude(arc(x,y,r,0,2*Math.PI,64).slice(0,-1),z,Z,col)
}
const A=[0,24,0]
function assembly(B){
 const [x,y]=B,a=rad*angle,m=Math.PI
 box(-24,126,0,8,-39,39,steel)
 for(const z of [-36,30])box(-21,123,7.99,8.02,z,z+6,dark)
 for(let j=0;j<=25;j++)box(-16+j*5,-15.5+j*5,7.99,8.01,28-(j%5?3:6),28,light)
 for(const z of [-21,12])extrude([[-12,8],[12,8],...arc(0,24,12,0,m)],z,z+9,light)
 extrude([[x+9*S(a),y-9*C(a)],[x-9*S(a),y+9*C(a)],...arc(0,24,9,a+m/2,a+1.5*m)],-10,10,orange)
 // Inlay and a pair of turned end caps.
 const strip=(u,v)=>[u*C(a)-v*S(a),24+u*S(a)+v*C(a)]
 for(const z of [10.01,-10.01])face([strip(16,3),strip(83,3),strip(83,4),strip(16,4)].map(p=>[...p,z]),[255,182,123])
 cylinder(0,24,6,-24,24,dark)
 cylinder(x,y,9,-24,24,steel)
 for(const [cx,cy] of [[0,24],[x,y]]){
  for(const z of [-24.02,24.02]){
   cylinder(cx,cy,4.4,z-.01,z+.01,white)
   cylinder(cx,cy,2.6,z-.02,z+.02,[252,90,27])
  }
 }
 box(x-8,x+8,y,y+10,-9,9,dark)
 box(x-22,x+22,y+10,y+16,-35,35,light)
 for(const off of [-17,10])box(x+off,x+off+7,y+15.99,y+16.02,-30,30,dark)
}
function marker(p,label,col,offset=-13,radius=7){
 const [x,y]=project(p)
 hud.beginPath();hud.arc(x,y,radius,0,Math.PI*2);hud.strokeStyle='white';hud.lineWidth=Math.min(radius/2,2);hud.stroke()
 hud.fillStyle=col;hud.fill()
 hud.fillStyle='#15253a';hud.font='bold 14px monospace';hud.textAlign='center'
 hud.lineWidth=3;hud.strokeStyle='#ffffff';hud.strokeText(label,x,y+offset);hud.fillText(label,x,y+offset)
}
let scale=2.55
function fit(B){
 scale=1
 let edge=.39
 for(const [xs,ys,zs] of [[[-24,126],[0,8],[-39,39]],[[B[0]-22,B[0]+22],[B[1]-9,B[1]+16],[-35,35]],[[-12,12],[8,36],[-24,24]]])
 for(const x of xs)for(const y of ys)for(const z of zs){
  const p=project([x,y,z]);edge=Math.max(edge,Math.abs(p[0]-320)/302,Math.abs(p[1]-240)/220)
 }
 scale=1/edge
}
function draw(){
 const B=[100*C(angle*rad),24+100*S(angle*rad),0]
 if(view==='orbit')fit(B)
 pixels.data.fill(0);zbuf.fill(-Infinity);assembly(B)
 ctx.clearRect(0,0,W,H)
 if(view==='orbit'){
  ctx.save();ctx.scale(2,2);ctx.filter='blur(13px)';ctx.fillStyle='#192e4436'
  ctx.beginPath()
  for(const p of [[-24,0,-39],[126,0,-39],[126,0,39],[-24,0,39]]){
   const [x,y]=project(p);ctx.lineTo(x+5,y+6)
  }
  ctx.closePath();ctx.fill();ctx.restore()
 }
 buffer.getContext('2d').putImageData(pixels,0,0);ctx.drawImage(buffer,0,0)
 hud.setTransform(2,0,0,2,0,0);hud.clearRect(0,0,640,480)
 if($('points').checked){
  const a=project(A),b=project(B)
  const gap=Math.hypot(a[0]-b[0],a[1]-b[1])
  if(gap<.5)marker(A,'A/B','#50ded3')
  else if(gap<30){
   const r=Math.max(.35,Math.min(7,gap*.36))
   marker(A,'A','#50ded3',a[1]>=b[1]?23:-13,r)
   marker(B,'B','#ff8650',a[1]>=b[1]?-13:23,r)
  }
  else {marker(A,'A','#50ded3');marker(B,'B','#ff8650')}
 }
 $('rise').textContent=(B[1]-24).toFixed(2);$('reach').textContent=B[0].toFixed(2)
 for(const b of document.querySelectorAll('nav button'))b.setAttribute('aria-pressed',view===b.id)
}
const buffer=document.createElement('canvas');buffer.width=W;buffer.height=H
function apply(raw){
 const s=String(raw).trim(),v=Number(s)
 if(!/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(s)||!Number.isFinite(v)){
  $('info').textContent='Enter a number · Last angle restored';$('number').value=angle;return
 }
 angle=Math.round(clamp(v,0,60)*10)/10
 $('info').textContent=v<0||v>60?'Limit applied · '+angle+'°':'Angle set to '+angle+'°'
 $('number').value=$('range').value=angle
 for(const b of document.querySelectorAll('#presets button'))b.setAttribute('aria-pressed',parseInt(b.textContent)===angle)
 draw()
}
$('apply').onclick=()=>apply($('number').value)
$('number').onkeydown=e=>{if(e.key==='Enter')$('apply').click()}
$('range').oninput=e=>apply(e.target.value)
for(const b of document.querySelectorAll('#presets button'))b.onclick=()=>apply(parseInt(b.textContent))
function camera(mode){
 view=mode;drag=null
 $('info').textContent=mode==='orbit'?'Drag to orbit · Arrow keys rotate':'Orthographic · 3 px/mm at 640 × 480'
 draw()
}
for(const b of document.querySelectorAll('nav button'))b.onclick=()=>camera(b.id)
$('reset').onclick=()=>{yaw=33;pitch=24;camera('orbit')}
$('points').onchange=draw
function rotate(dx,dy){
 yaw+=dx;pitch=clamp(pitch+dy,-65,80);view='orbit';$('info').textContent='Orbit · '+Math.round(yaw)+'° / '+Math.round(pitch)+'°';draw()
}
canvas.onpointerdown=e=>{if(!e.isPrimary||e.button!==0)return;canvas.setPointerCapture(e.pointerId);drag=e}
canvas.onpointermove=e=>{if(!drag||e.pointerId!==drag.pointerId)return
 rotate((e.clientX-drag.clientX)*.5,(e.clientY-drag.clientY)*.4);drag=e}
canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=()=>drag=null
canvas.onkeydown=e=>{
 const d={ArrowUp:[0,5],ArrowDown:[0,-5],ArrowLeft:[-5,0],ArrowRight:[5,0]}[e.key]
 if(d){e.preventDefault();rotate(...d)}
}
apply(30);camera('orbit')
