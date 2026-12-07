// The compact first frame is prerendered. Load the same scene on first interaction.
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const events=['pointerdown','touchstart','scroll','keydown']
 function start(){
  events.forEach(type=>window.removeEventListener(type,start))
  import('./world.js').catch(()=>document.body.classList.remove('ready'))
 }
 if(innerWidth>700||scrollY>0||location.hash)start()
 else events.forEach(type=>window.addEventListener(type,start,{passive:true}))
}
