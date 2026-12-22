const canvas=document.querySelector('canvas'),g=canvas.getContext('2d'),$=id=>document.getElementById(id)
let angle=.68,drag=false,still=matchMedia('(prefers-reduced-motion: reduce)').matches,t=0,last=0
function draw(){
const c=Math.cos(angle),s=Math.sin(angle)
g.setTransform(128,0,0,128,600,816);g.clearRect(-5,-7,10,10)
const P=([x,y,z])=>[x*c-z*s,.44*(x*s+z*c)-.898*y]
function poly(a,k){g.beginPath();a.forEach(p=>g.lineTo(...P(p)));g.closePath();g.fillStyle=k;g.fill()}
function line(a,b,k,w=.035,light=0){g.beginPath();g.moveTo(...P(a));g.lineTo(...P(b));g.strokeStyle=k;g.lineCap='round';g.lineWidth=w;g.shadowBlur=light;g.shadowColor=k;g.stroke();g.shadowBlur=0}
function box(x,y,z,w,h,d,k){
let p=(i,j,l)=>[x+i*w/2,y+j*h/2,z+l*d/2],a=p(-1,1,-1),b=p(1,1,-1),e=p(1,1,1),f=p(-1,1,1)
for(let [face,shade] of [[[b,e,p(1,-1,1),p(1,-1,-1)],'#07062732'],[[f,e,p(1,-1,1),p(-1,-1,1)],'#08062e70'],[[a,b,e,f],null]]){poly(face,k);if(shade)poly(face,shade)}
}
function ball(x,y,z,r,k,h=r){
let [u,v]=P([x,y,z]);g.save();g.translate(u,v);g.scale(r,h);let q=g.createRadialGradient(-.37,-.47,.02,0,0,1);q.addColorStop(0,k);q.addColorStop(1,'#161035');g.fillStyle=q;g.beginPath();g.arc(0,0,1,0,7);g.fill();g.restore()}
const cyan='#ffeca1',pink='#ffbc7b',wood='#ae779c',dark='#272447',purple='#ff9464',skin='#ffb782'
box(0,-.17,0,6.18,.34,6.18,'#884434')
for(let i=0;i<12;i++)box(0,0,-2.75+i*.5,6,.035,.489,i%2?'#544780':'#594d86')
box(-3,2.26,0,.14,4.52,6.1,'#925947');box(0,2.26,-3,6.1,4.52,.14,'#793e36')
for(let y of [.14,4.49]){line([-3,y,3],[-3,y,-3],purple,.043,24);line([-3,y,-3],[3,y,-3],cyan,.04,22)}
// Night skyline
box(-2.89,2.86,.8,.09,2.72,3.35,dark)
for(let j=0;j<28;j++)box(-2.83,4.08-j*.09,.8,.03,.093,3.1,'hsl('+(238+j)+',65%,'+(23+j*1.35)+'%)')
for(let j=0;j<39;j++)ball(-2.79,2.5+(j*37%29)/19,-.66+(j*17%41)/14,.014,'#ffffff')
ball(-2.77,3.54,1.4,.32,'#fffadb')
for(let j=0;j<10;j++){let z=-.58+j*.306,H=.32+(j*13%7)*.12;box(-2.76,1.62+H/2,z,.04,H,.31,'#242054');for(let a=0;a<H-.18;a+=.2)line([-2.71,1.78+a,z],[-2.71,1.82+a,z],j%2?pink:cyan,.045)}
for(let z of [-.8,.8,2.4])box(-2.68,2.87,z,.08,2.64,.085,dark)
box(-2.69,1.56,.8,.54,.13,3.46,'#968bdd')
// Neon code sign
let sign=[[-1,3.8],[-1.32,3.5],[-1,3.25],[-.55,3.94],[-.82,3.09],[-.38,3.8],[-.06,3.5],[-.38,3.25]]
for(let j of [0,1,3,5,6])line([...sign[j],-2.83],[...sign[j+1],-2.83],j==3?pink:cyan,.069,30)
function plant(x,y,z,r){
box(x,y+r*.42,z,r,r*.84,r,'#ffd4dd')
for(let i=-3;i<=3;i++){let p=[x+i*r*.34,y+r*(2.5-Math.abs(i)*.37),z+Math.sin(i)*r*.55];line([x,y+r*.8,z],p,'#42caba',.045);ball(...p,r*.3,i%2?'#42ffb0':'#4de5e5',r*.59)}}
box(1.61,3.23,-2.63,2.25,.13,.58,wood)
for(let i=0;i<6;i++)box(.8+i*.15,3.57,-2.64,.13,.52+i%3*.08,.36,[pink,cyan,purple,'#ffb557'][i%4])
plant(2.2,3.3,-2.6,.31)
box(.12,.045,.58,3.9,.04,3.53,'#87ad99');box(.12,.07,.58,3.68,.02,3.31,'#376c64')
plant(-2.08,.03,2.2,.71)
for(let x of [-1.82,1.97])for(let z of [-2.36,-.97])box(x,.8,z,.14,1.6,.14,dark)
box(.08,1.62,-1.68,4.4,.19,1.98,wood)
line([-2.1,1.62,-.68],[2.27,1.62,-.68],pink,.034,18)
plant(-1.71,1.73,-2.1,.36)
box(0,1.76,-2.21,.87,.09,.48,dark);box(0,2,-2.21,.13,.55,.13,dark)
box(0,2.61,-2.2,2.54,1.38,.14,dark);box(0,2.61,-2.12,2.39,1.21,.025,'#111939')
for(let i=0;i<11;i++){let x=-1+i%4*.105,y=3.1-i*.098;line([x,y,-2.09],[x+.38+i*7%9*.107,y,-2.09],[pink,cyan,'#b488ff','#ffcd72'][i%4],.039,6)}
box(0,1.77,-1.12,1.49,.08,.5,dark)
for(let i=0;i<12;i++)for(let j=0;j<4;j++)box(-.65+i*.118,1.82,-1.29+j*.11,.09,.03,.08,j%2?cyan:purple)
box(1.62,1.97,-1.86,.43,.51,.44,'#ffb467')
for(let i=0;i<3;i++)line([1.55+i*.08,2.29,-1.86],[1.56+i*.08,2.53+.07*Math.sin(t+i),-1.86],'#ffffff55',.02)
// Chair, legs and typing hands
for(let x of [-.35,.35]){line([x,.35,-.59],[x,1,-.46],dark,.32);line([x,1,-.46],[x,1.05,.4],dark,.37);ball(x,.29,-.71,.24,'#fff1ff',.15)}
box(0,.56,.44,.18,.91,.18,dark);box(0,.16,.44,1.25,.12,.28,dark);box(0,.16,.44,.28,.12,1.22,dark)
box(0,1,.38,1.38,.23,1.26,'#38335f')
for(let i of [-1,1]){let p=[i*.4,1.91+.045*Math.sin(9*t+i*2),-1];line([i*.51,1.72,.04],p,'#9964ef',.26);ball(...p,.153,skin)}
ball(0,1.69,.23,.61,'#ac79ff',.81)
let y=2.83+.025*Math.sin(t*2)
ball(0,y,.04,.68,skin,.75);ball(0,y+.12,.26,.78,'#543664',.83)
ball(.04,y+.85,.59,.41,'#66416e')
line([.64,y+.12,-.12],[.67,y+.08,-.28],dark,.048);ball(.61,y+.06,-.265,.045,'#251837')
ball(.72,y+.05,.2,.265,'#c697ff',.33);ball(.78,y+.05,.2,.164,cyan)
box(0,1.61,.96,1.23,1.18,.24,'#36305c');line([-.55,2.21,1.09],[.55,2.21,1.09],purple,.055,12)
}
function rotate(a){angle=Math.max(.16,Math.min(1.4,a));draw()}
canvas.onpointerdown=e=>{drag=[e.clientX,angle];canvas.setPointerCapture(e.pointerId)}
canvas.onpointermove=e=>{if(drag)rotate(drag[1]+(e.clientX-drag[0])*.007)}
canvas.onlostpointercapture=()=>drag=false

draw()
function loop(now){
 if(!still && now-last>45){
  last=now;t=now/1000
  if(!drag)angle+=(.76+.37*Math.sin(t*.55)-angle)*.055
  draw()
 }
 requestAnimationFrame(loop)
}
requestAnimationFrame(loop)
