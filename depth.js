(()=>{
const green='#246653',orange='#e56832',gold='#ffc65d',ink='#223940',cream='#fff1cd',blue='#5585ac'
function part(parent,name){
 const el=document.createElement('div');el.className=name;parent.append(el);return el
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let count=0
function sculpture(host,kind){
 const stage=part(host,'sculpture');host.prepend(stage);stage.setAttribute('aria-hidden','true')
 const model=part(stage,'model');model.style.setProperty('--delay',-(count++%7)+'s')
 function box(x,y,z,w,h,d,color,roll=0){
  const b=part(model,'brick')
  b.style.transform='translate3d('+x+'px,'+y+'px,'+z+'px) rotateZ('+roll+'deg)'
  for(const [W,H,D,turn,shade] of [[w,h,d,'rotateY(0deg)',1],[w,h,d,'rotateY(180deg)',.7],[d,h,w,'rotateY(90deg)',.75],[d,h,w,'rotateY(-90deg)',.85],[w,d,h,'rotateX(90deg)',1.18],[w,d,h,'rotateX(-90deg)',.55]]){
   const f=part(b,'face')
   f.style.cssText='width:'+W+'px;height:'+H+'px;left:'+(-W/2)+'px;top:'+(-H/2)+'px;transform:'+turn+' translateZ('+D/2+'px);background:'+color+';filter:brightness('+shade+')'
  }
 }
 function book(y,c,x=0){box(x,y,0,62,12,40,c);box(x+2,y,20,56,8,2,cream)}
 function screen(){box(0,-5,0,72,48,8,ink);box(0,-5,5,64,40,2,green);box(0,22,0,9,10,7,ink);box(0,28,0,40,4,22,ink);[gold,cream,orange,cream].forEach((c,i)=>box(-8,-16+i*7,7,22+i%3*8,3,1,c))}
 function tower(x,h,c){box(x,30-h/2,0,22,h,26,c);for(let j=0;j<h-12;j+=13)box(x,22-j,14,13,5,2,gold)}
 switch(kind){
 case 'books':book(19,green);book(4,orange,5);book(-11,blue,-4);break
 case 'city':tower(-24,41,green);tower(0,67,ink);tower(24,32,orange);break
 case 'case':box(0,-24,0,30,18,9,ink);box(0,-23,0,20,10,10,cream);box(0,5,0,72,46,24,orange);box(0,1,13,72,5,3,ink);box(0,3,16,12,13,4,gold);break
 case 'chip':box(0,0,0,56,56,12,green);box(0,0,9,30,30,8,ink);for(let i=-2;i<=2;i++)for(const s of [-1,1])box(32*s,i*10,0,10,5,4,gold);break
 case 'data':for(let i=0;i<3;i++)box(0,22-i*22,0,62,18,36,[ink,green,blue][i]);for(let i=0;i<3;i++)box(-20,22-i*22,19,7,6,2,gold);break
 case 'people':for(let x of [-24,24,0]){let y=x?6:0,z=x?0:18;box(x,y-15,z,17,17,17,gold);box(x,y+10,z,21,26,17,x?green:orange)}break
 case 'battery':box(0,-31,0,18,9,16,ink);box(0,2,0,42,60,26,green);for(let y of [-9,5,19])box(0,y,14,30,9,2,gold);break
 case 'radar':for(let i=0;i<3;i++)box(-24+24*i,18-10*i,0,16,22+20*i,22,[blue,green,orange][i]);break
 case 'shield':box(0,-10,0,54,35,16,green);box(0,7,0,38,38,15,green,45);box(0,-2,10,10,26,4,gold);box(0,-2,10,26,10,4,gold);break
 case 'award':box(-9,18,0,13,31,4,orange,14);box(9,18,0,13,31,4,orange,-14);box(0,-7,0,36,36,10,gold,45);box(0,-7,6,28,28,4,orange,45);box(-5,-5,10,12,5,2,cream,45);box(5,-9,10,21,5,2,cream,-48);break
 case 'mail':box(0,0,0,70,46,12,cream);box(-16,-8,8,43,5,3,orange,36);box(16,-8,8,43,5,3,orange,-36);break
 default:screen()
 }
 if(host.id==='contact')return
 host.addEventListener('pointermove',e=>{
 if(reduced.matches||e.pointerType==='touch')return
 const r=host.getBoundingClientRect()
 host.style.setProperty('--rx',(0.5-(e.clientY-r.top)/r.height)*10+'deg')
 host.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*12+'deg')
 })
 host.addEventListener('pointerleave',()=>{host.style.removeProperty('--rx');host.style.removeProperty('--ry')})
}
for(const [id,kinds] of Object.entries({about:['books','city'],experience:['case','chip'],skills:['screen','data','people'],projects:['battery','radar','books','shield','city','screen']})){
 document.querySelectorAll('#'+id+' article').forEach((host,i)=>sculpture(host,kinds[i]))
}
document.querySelectorAll('#certifications li').forEach(host=>sculpture(host,'award'))
sculpture(document.getElementById('contact'),'mail')
})()
if('IntersectionObserver' in window){
 const visible=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>target.style.animationPlayState=isIntersecting?'running':'paused'),{rootMargin:'120px'})
 document.querySelectorAll('.model').forEach(el=>visible.observe(el))
}
