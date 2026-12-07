'use strict';
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const menu=$('#menu');
function toggle(open){
  $('nav').classList.toggle('open',open);
  menu.setAttribute('aria-expanded',open);
}
menu.onclick=()=>toggle(menu.getAttribute('aria-expanded')==='false');
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){toggle(false);menu.focus()}});
const dialog=$('dialog');
for(const [country,number] of Object.entries({'Egypt':'201023049875','Saudi Arabia':'966579393068','United Arab Emirates':'971547178715','Oman':'96879611311'})){
  const a=document.createElement('a');
  a.textContent=country+' →';a.target='_blank';a.rel='noopener noreferrer';
  a.dataset.url='https://wa.me/'+number;
  dialog.append(a);
}
all('[data-order]').forEach(b=>b.onclick=()=>{
  $('dialog h3').textContent=b.dataset.order;
  all('dialog a[data-url]').forEach(a=>a.href=a.dataset.url+'?text='+encodeURIComponent(document.documentElement.lang==='ar'?'مرحبًا، أود الاستفسار عن تكلفة '+b.dataset.order:"Hi CV Masterpiece, could you share pricing and details for "+b.dataset.order+'.'));
  dialog.showModal();
});
$('dialog button').onclick=()=>dialog.close();
$('form').onsubmit=e=>{
  e.preventDefault();
  const [name,email,message]=Array.from(e.target.elements,x=>x.value.trim());
  if(!name||!message)return alert(document.documentElement.lang==='ar'?'أدخل الاسم والرسالة':'Please enter a name and message.');
  location.href='mailto:cvmasterpeiece@gmail.com?subject=Website%20feedback&body='+encodeURIComponent(name+' <'+email+'>\n\n'+message);
};
const quiet=matchMedia('(prefers-reduced-motion: reduce)');
function carousel(root,n,render){
  let index=0;
  const [prev,next]=all(root+' .controls button');
  function move(step){
    index=(index+step+n)%n;
    $(root+' .controls span').textContent='0'+(index+1)+' / 0'+n+'   '+render(index);
  }
  prev.onclick=()=>move(-1);next.onclick=()=>move(1);move(0);
  let start;
  $(root).addEventListener('touchstart',e=>start=e.touches[0].clientX,{passive:true});
  $(root).addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-start;if(Math.abs(dx)>65)move(dx<0?1:-1)});
}
carousel('#stories',6,i=>{
  all("figure").forEach((f,j)=>f.hidden=i!==j);document.body.dataset.voice=i;if(!quiet.matches)all("figure")[i].animate([{clipPath:"inset(0 0 100% 0)"},{clipPath:"inset(0)"}],{duration:540});
  return document.documentElement.lang==='ar'?'آراء العملاء':'Reviews';
});
function pixel(){
  if(window.fbq)return;
  const q=window.fbq=window._fbq=function(){q.callMethod?q.callMethod.apply(q,arguments):q.queue.push(arguments)};
  Object.assign(q,{push:q,loaded:true,version:'2.0',queue:[]});
  q('set','autoConfig',false,'2411520589207773');
  q('init','2411520589207773');q('track','PageView');
  const script=document.createElement('script');
  script.async=true;script.src='https://connect.facebook.net/en_US/fbevents.js';document.head.append(script);
}
const ar=document.documentElement.lang==='ar';
try{
if(!ar&&!location.search&&localStorage.language==='ar')location.replace('ar.html'+location.hash);
else localStorage.language=ar?'ar':'en';
}catch{}
if(ar){
all('dialog a[data-url]').forEach((a,i)=>a.textContent=['مصر','السعودية','الإمارات','عُمان'][i]+' →');
all('input,textarea').forEach(x=>{x.oninput=()=>x.setCustomValidity('');x.oninvalid=()=>x.setCustomValidity(x.type==='email'?'أدخل بريدًا إلكترونيًا صحيحًا':'أكمل هذا الحقل')})
}
function consent(on){
const b=$('#tracking');b.setAttribute('aria-pressed',on);
if(on){b.textContent=ar?'إيقاف تتبّع ميتا':'Disable Meta tracking';pixel()}
}
try{consent(localStorage.meta==='yes'&&navigator.globalPrivacyControl!==true)}catch{}
$('#tracking').onclick=()=>{
const on=$('#tracking').getAttribute('aria-pressed')!=='true';
try{localStorage.meta=on?'yes':'no'}catch{}
if(on)consent(true);else{window.fbq?.('consent','revoke');location.reload()}
}
all('[data-open]').forEach(b=>b.onclick=()=>$('#'+b.dataset.open).showModal())
all('.close').forEach(b=>b.onclick=()=>b.closest('dialog').close())

const plans=all('[data-plan]')
let plan=0
const state=window.score={p:0,plan:0,split:0,focus:1,print:1,job:1,zoom:0,online:1,manage:1,digital:1,book:0,render:()=>{}}
const keys=['split','focus','print','job','zoom','online','manage','digital']
function tween(key,value){
 if(quiet.matches||!window.gsap){state[key]=value;state.render();return}
 gsap.to(state,{[key]:value,duration:.7,ease:'power3.out',overwrite:'auto',onUpdate:()=>state.render()})
}
all('#directory a').forEach(a=>a.onclick=()=>$('#directory').close())
all('[data-kind]').forEach(b=>{
 const id=+b.dataset.kind,key=keys[id],label=b.textContent
 b.onclick=()=>{
  if(b.classList.contains('inspect')){
   const on=b.getAttribute('aria-pressed')!=='true'
   b.setAttribute('aria-pressed',on);b.textContent=on?b.dataset.back+' −':label
   tween(key,+on)
  }else{
   for(const sibling of b.parentNode.children)sibling.setAttribute('aria-pressed',sibling===b)
   b.closest('.tools').querySelector('.hint').textContent=b.dataset.tip
   tween(key,+b.dataset.part)
  }
 }
})
const reveal=$('#reveal'),proof=$('.proof')
function setCut(v){
 reveal.value=v
 proof.style.setProperty('--cut',reveal.value+'%')
 reveal.setAttribute('aria-valuetext',reveal.value+(ar?'٪ من النسخة المحسّنة':'% revised'))
}
reveal.oninput=()=>setCut(reveal.value);setCut(57)
all('[data-value]').forEach(b=>b.onclick=()=>setCut(b.dataset.value))
function drag(e){
 const rect=proof.getBoundingClientRect()
 setCut(Math.round(100*(e.clientX-rect.left)/rect.width))
}
proof.onpointerdown=e=>{proof.setPointerCapture(e.pointerId);drag(e)}
proof.onpointermove=e=>{if(proof.hasPointerCapture(e.pointerId))drag(e)}
const unfold=$('#unfold'),closed=unfold.textContent
function openBook(on){
 unfold.setAttribute('aria-pressed',on)
 unfold.textContent=on?(ar?'أغلق الكتاب −':'Close the book −'):closed
 tween('book',+on)
}
unfold.onclick=()=>openBook(unfold.getAttribute('aria-pressed')!=='true')
function choose(i){
 if(plan!==i)openBook(false)
 plan=i
 plans.forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
 all('article').forEach((a,j)=>a.hidden=i!==j)
 state.plan=i;state.render(true);if(i!==0&&!quiet.matches)all('article')[i].animate([{opacity:.3,transform:'rotateX(-16deg)'},{}],{duration:300})
}
function controls(items,fn){
 items.forEach((b,i)=>{
 b.onclick=()=>fn(i)
 b.onkeydown=e=>{
  if(!['ArrowRight','ArrowLeft','Home','End'].includes(e.key))return
  e.preventDefault()
  const visible=items.filter(x=>!x.hidden),n=visible.length
  const dest=e.key==='Home'?0:e.key==='End'?n-1:(visible.indexOf(b)+(e.key==='ArrowRight'!==ar?1:-1)+n)%n
  visible[dest].focus({preventScroll:true});fn(items.indexOf(visible[dest]))
 }
 })
}
controls(plans,choose);choose(0)
$('select').onchange=e=>{
 const v=e.target.selectedIndex
 plans.forEach((b,j)=>b.hidden=!!v&&v!==(j<3?1:2))
 choose(v===2?3:0)
}

// Map page positions to camera keys. The proof is a cutaway between CV and profile.
const scenes=[$('.hero'),...all('.chapter'),$('#packages'),$('#about'),$('#stories'),$('#contact')]
let stops=[]
function measure(){
 stops=scenes.map(e=>e.getBoundingClientRect().top+scrollY)
 stops.splice(2,0,$('#transformation').getBoundingClientRect().top+scrollY)
 update()
}
function update(){
 if(!stops.length)return
 const y=scrollY,idx=Math.max(0,stops.findLastIndex(s=>s<=y+1))
 const f=Math.min(1,Math.max(0,(y-stops[idx])/((stops[idx+1]||y+innerHeight)-stops[idx])))
 const from=[0,1,1,2,3,4,5,6,7,8,9,10,11,12],start=from[idx]
 const t=Math.min(1,Math.max(0,(f-.1)/.8))
 state.p=start+((from[idx+1]??12)-start)*t
 state.offset=idx===1?f:idx===2?f-1:idx>=3&&idx<=9?(f>.5?f-1:f):0
 const next=String(Math.round(state.p))
 if(document.body.dataset.scene!==next)document.body.dataset.scene=next
 state.render()
}
if(window.gsap&&window.ScrollTrigger&&!quiet.matches){
 gsap.registerPlugin(ScrollTrigger)
 all('.chapter h2').forEach((el,i)=>{
  gsap.fromTo(el,{scale:i===2?1.16:.94,transformOrigin:ar?'right center':'left center'},{scale:1,ease:'none',scrollTrigger:{trigger:el,start:'top bottom',end:'center 65%',scrub:true}})
 })
 gsap.fromTo('.proof',{rotateY:24,rotateZ:-6},{rotateY:-13,rotateZ:4,scrollTrigger:{trigger:'#transformation',start:'top 90%',end:'center 50%',scrub:true}})
 gsap.fromTo('video',{clipPath:'inset(35% 14%)',rotateX:24},{rotateX:0,clipPath:'inset(0% 0%)',scrollTrigger:{trigger:'video',start:'top 98%',end:'center 57%',scrub:true}})
 gsap.from('.hero h1 span',{yPercent:-35,opacity:0,duration:.9,ease:'power3.out'})
}
addEventListener('scroll',update,{passive:true})
addEventListener('resize',measure);document.fonts.ready.then(measure)
new ResizeObserver(measure).observe(document.querySelector('main'));measure()
