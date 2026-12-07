import * as T from './three.module.min.js'
const canvas=document.querySelector('canvas'), score=window.score
if(score && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
 try { create() } catch(e){console.warn('Static portfolio',e)}
}
function create(){
 const r=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'})
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(39,1,.1,60),root=new T.Group()
 const sun=new T.DirectionalLight(0xfff3df,2.4),rim=new T.PointLight(0xff3216,24,10),fill=new T.HemisphereLight(0xfff9f1,0x837a76,1.35)
 scene.add(root,sun,rim,fill)
 const D=document.dir==='rtl'?-1:1,PI=Math.PI,TAU=2*PI,clamp=x=>Math.max(0,Math.min(1,x)),mix=(a,b,k)=>a+(b-a)*k
 const logo=new Image(),folio=new Image(),maps=new Map()
 function paper(type){
  if(maps.has(type))return maps.get(type)
  const c=document.createElement('canvas');c.width=640;c.height=900
  const g=c.getContext('2d'),ink='#1c1a19',red='#c51d13',white='#fff9eb'
  function box(x,y,w,h,color){g.fillStyle=color;g.fillRect(x,y,w,h)}
  function txt(t,x,y,n,color=ink,face='Arial'){g.fillStyle=color;g.font=n+'px '+face;g.fillText(t,x,y)}
  function lines(y,count,left=54,w=510){
   for(let j=0;j<count;j++)box(left,y+j*15,w*(j===count-1?.61:1-.04*(j%3)),5,'#837e74')
  }
  box(0,0,640,900,white)
  const names=['Pro','Advanced','Premium','Super Account','Ultimate Account']
  if(type==='lining'){
   box(0,0,640,900,'#69160f')
   for(let n=-900;n<640;n+=20){
    g.strokeStyle='#f6a58b44';g.beginPath();g.moveTo(n,0);g.lineTo(n+900,900);g.stroke()
   }
   box(28,28,584,844,'#6c1813')
   g.strokeStyle='#bc604d';g.strokeRect(36,36,568,828)
   for(let i=0;i<35;i++){g.beginPath();g.ellipse(320,450,180,70,i*.09,0,TAU);g.stroke()}
  }else if(type.startsWith('contents')){
   const idx=+type.slice(-1)
   const items=document.querySelectorAll('article')[idx].querySelectorAll('li')
   txt(names[idx],45,119,idx>2?56:78,ink,'Georgia')
   box(47,168,543,4,red)
   items.forEach((li,j)=>{
    txt('0'+(j+1),48,256+j*88,24,red)
    g.font='29px Arial';g.fillStyle=ink;g.fillText(li.textContent.trim(),108,256+j*88,472)
   })
   txt('CV Masterpiece',49,840,28,red,'Georgia')
  }else if(type.startsWith('cover')){
   const i=+type.slice(-1)
   box(0,0,640,900,[red,'#2a2625','#a6120d','#342522','#151618'][i])
   box(10,0,8,900,'#0004');box(24,0,2,900,'#fff5')
   if(logo.naturalWidth)g.drawImage(logo,62,58,142,111)
   txt('CV Masterpiece',64,370,30,white)
   txt(names[i],60,470,i<3?100:65,white,'Georgia')
   for(let j=0;j<25;j++){g.strokeStyle='#fff8';g.lineWidth=2;g.beginPath();g.ellipse(504,905,390,145,j*.043,0,TAU);g.stroke()}
   txt('0'+(i+1),515,113,44,white,'Georgia')
  }else if(type.startsWith('print')){
   const i=+type.slice(-1)
   if(folio.naturalWidth){const w=folio.width/3;g.drawImage(folio,i*w,0,w,folio.height,16,16,608,761)}
   txt(['Rhythm','Spiral','Balance'][i],30,850,45,ink,'Georgia');txt('0'+(i+1),535,850,35)
   }else if(type.startsWith('web')){
   const i=+type.slice(-1),ar=document.documentElement.lang==='ar';const labels=ar?['الرئيسية','المشاريع','التواصل']:['Home','Projects','Contact'];
   box(18,18,604,864,'#171312');box(35,38,570,58,'#f5e8d5');[0,1,2].forEach(j=>{g.fillStyle=j===0?red:'#8b8275';g.beginPath();g.arc(57+j*20,67,6,0,TAU);g.fill()});
   box(35,108,570,742,white);box(35,108,570,14,red);txt('A / M',58,183,30,red,'Georgia');txt(labels[i],58,252,56,ink,ar?'Arial':'Georgia');
   if(i===1){for(let j=0;j<3;j++){box(58+j*176,303,157,270,['#a89b88','#c51d13','#352a25'][j]);if(folio.naturalWidth){const w=folio.width/3;g.drawImage(folio,w*j,0,w,folio.height,58+j*176,303,157,270)}box(58+j*176,599,118,5,ink)}lines(670,5,58,510)}else if(i===0){txt('Alex Morgan',58,340,66,ink,'Georgia');box(58,379,515,236,'#d6c9b6');if(folio.naturalWidth){const w=folio.width/3;g.drawImage(folio,0,0,w,folio.height,58,379,515,236)}lines(650,7,58,510)}else{for(let j=0;j<3;j++){box(58,320+j*112,510,2,ink);box(58,342+j*112,310,7,'#837e74')}box(58,699,180,52,red)}
  }else if(type.startsWith('manage')){
   const i=+type.slice(-1),ar=document.documentElement.lang==='ar';const labels=ar?['الحسابات','التحديثات','النشاط']:['Profiles','Updates','Activity'];
   box(0,0,640,220,'#3c211e');txt('0'+(i+1),48,145,95,white,'Georgia');txt(labels[i],48,315,60,ink,ar?'Arial':'Georgia');
   for(let j=0;j<3;j++){const y=388+j*135;box(48,y,544,112,'#e9dfce');box(62,y+20,72,72,[red,'#443b34','#9a7864'][j]);txt(['A','M','+'][j],82,y+71,45,white,'Georgia');box(160,y+30,270,8,ink);box(160,y+55,320,5,'#837e74');box(160,y+77,210,5,'#837e74');g.strokeStyle=red;g.lineWidth=4;g.strokeRect(535,y+42,22,22)}
   txt(ar?'عرض توضيحي':'Illustrative view',48,849,24,red)
   }else if(type.startsWith('digital')){
   const i=+type.slice(-1),ar=document.documentElement.lang==='ar';
   const labels=ar?['الموقع','التطبيق','الموبايل']:['Website','Application','Mobile'];
   box(0,0,640,900,'#ded1bc');box(26,35,588,830,'#211917');box(40,50,560,800,'#f9eddb');
   if(i===0){box(40,50,560,55,'#26201e');txt('M / STUDIO',64,86,23,white);box(64,135,510,270,'#35231f');txt(ar?'مساحة رقمية':'Make it',86,245,64,white,ar?'Arial':'Georgia');txt(ar?'متكاملة':'matter.',86,315,64,white,ar?'Arial':'Georgia');box(86,350,126,16,red);for(let j=0;j<3;j++){box(64+j*173,442,153,163,['#bfae95','#aa241b','#42332c'][j]);box(64+j*173,629,130,7,ink)}lines(710,5,64,490)}
   else if(i===1){box(40,50,130,800,'#32231f');for(let j=0;j<6;j++){box(60,116+j*84,80,7,j===0?'#ff8269':'#b49a86')}txt(labels[i],190,130,42,ink,ar?'Arial':'Georgia');for(let j=0;j<2;j++){box(190+j*194,168,180,125,'#e5d6be');box(211+j*194,195,88,8,red);box(211+j*194,226,110,16,ink)}box(190,330,385,226,'#ede0ca');for(let j=0;j<6;j++){box(210+j*53,515-(j%3+1)*45,32,(j%3+1)*45,j===4?red:'#967963')}for(let j=0;j<4;j++){box(190,600+j*52,385,2,ink);box(205,616+j*52,210,6,'#897c6b')}}
   else{box(40,50,560,800,'#33221e');box(167,77,306,745,'#0e0d0c');box(179,91,282,717,'#f7ead6');box(266,103,108,11,ink);txt(labels[i],201,177,34,ink,ar?'Arial':'Georgia');box(201,201,238,207,red);txt('M',277,345,92,white,'Georgia');for(let j=0;j<3;j++){box(201,438+j*92,238,72,'#e4d6be');box(213,451+j*92,48,46,'#9a7864');box(276,464+j*92,145,6,ink);box(276,479+j*92,108,5,'#8f8170')}box(201,729,238,42,red)}
  }else if(type.startsWith('job')){
   const i=+type.slice(-1)
   box(0,0,25,900,red);txt('0'+(i+1),60,250,95,red)
   g.save();g.translate(60,633);g.scale(1,2.9);txt(['Profile','Preferences','Alerts'][i],0,0,i===1?82:104,ink,'Georgia');g.restore();lines(735,3)
  }else if(type==='profile'||type==='skills'||type==='bio'){
   box(0,0,640,254,'#1a384e')
   for(let i=0;i<30;i++){g.strokeStyle='#dce9e9';g.beginPath();g.arc(560+i*6,285,176+i*4,0,TAU);g.stroke()}
   g.fillStyle=red;g.beginPath();g.arc(148,240,88,0,TAU);g.fill();txt('AM',93,264,65,white,'Georgia')
   txt(({profile:'Alex Morgan',skills:'Design skills',bio:'Experience'})[type],48,436,76,ink,'Georgia')
   txt('Spatial designer',52,503,35);lines(580,5);lines(730,4)
  }else{
   const eu=type==='eu',accent=eu?'#154297':red
   if(eu){box(0,0,94,900,accent);g.translate(86,0);g.scale(.84,1)}
   txt(eu?'europass':'CURRICULUM VITAE',50,73,eu?38:20,accent)
   txt('Alex Morgan',46,179,83,ink,'Georgia');txt('Spatial designer',52,229,32)
   box(52,264,530,2,ink)
   ;['Profile','Experience','Education'].forEach((t,i)=>{txt(t,52,328+i*176,33,accent,'Georgia');lines(356+i*176,6)})
   txt('AM     /     01',472,853,18)
  }
  const shade=g.createLinearGradient(0,0,620,800)
  shade.addColorStop(0,'#fff7ea30');shade.addColorStop(.52,'#0000');shade.addColorStop(1,'#30140628')
  box(0,0,640,900,shade)
  const px=g.getImageData(0,0,640,900)
  for(let j=0;j<px.data.length;j+=4){let n=(Math.random()-.5)*14;for(let k=0;k<3;k++)px.data[j+k]+=n}
  g.putImageData(px,0,0)
  const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;maps.set(type,tex);return tex
 }
 const N=innerWidth<720?42:68,leaves=[]
 const geo=new T.PlaneGeometry(2.5,3.52,12,20)
 const pos=geo.attributes.position
 for(let i=0;i<pos.count;i++){
  const x=pos.getX(i),y=pos.getY(i)
  pos.setZ(i,.058*x*x+.04*x*y)
 }
 geo.computeVertexNormals()
 // Fan leaves are curved along the spine and twisted from fore-edge to gutter.
 const fan=new T.PlaneGeometry(1,1,20,14),v=fan.attributes.position
 for(let i=0;i<v.count;i++){
  const a=v.getX(i)+.5,b=v.getY(i)
  v.setXYZ(i,.74+a*2.06+.34*b,1.54*b+.83*a*a+.3*a*b,1.08*b+.32*Math.sin(a*PI)+.53*a*b)
 }
 fan.computeVertexNormals()
 const tint=[]
 for(let i=0;i<v.count;i++){
  const u=fan.attributes.uv.getX(i),b=fan.attributes.uv.getY(i)
  const l=(.33+.67*u)*(.33+.67*b)+.19*Math.pow(u,14)
  tint.push(l,l,l)
 }
 fan.setAttribute('color',new T.Float32BufferAttribute(tint,3))
 const red=new T.MeshStandardMaterial({vertexColors:true,color:0xff240f,roughness:.43,side:T.DoubleSide})
 const papers=Array.from({length:9},(_,i)=>new T.MeshStandardMaterial({vertexColors:true,color:new T.Color().setScalar(.54+i*.055),map:paper('cv'),roughness:.85,side:T.DoubleSide}))
 for(let i=0;i<N;i++){
  const mesh=new T.Mesh(fan,i%18<3?red:papers[i%9]);root.add(mesh);leaves.push(mesh)
 }
 const docs=Array.from({length:12},()=>{const m=new T.Mesh(geo,new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.74,map:paper('cv')}));root.add(m);return m})
 // A twisted printer's ribbon changes its orbit as the exhibit turns.
 const band=new T.PlaneGeometry(1,1,112,4)
 const silk=new T.MeshStandardMaterial({color:0xee1d0c,roughness:.34,metalness:.27,side:T.DoubleSide})
 const loop=new T.Mesh(band,silk);root.add(loop);loop.frustumCulled=false
 function ribbon(p,scale){
  const pos=band.attributes.position,uv=band.attributes.uv
  for(let j=0;j<pos.count;j++){
   const t=uv.getX(j),a=t*TAU+p*.32,b=(uv.getY(j)-.5)*(.21+.12*Math.cos(a*2+p))
   const R=2.22+.17*Math.sin(3*a+p)+b*Math.cos(2*a)
   pos.setXYZ(j,R*Math.cos(a),R*.72*Math.sin(a)+.41*Math.cos(a*2+p)+b,1.11*Math.sin(a)-.71+b*Math.sin(a*2))
  }
  pos.needsUpdate=true;band.computeVertexNormals()
  loop.scale.setScalar(scale);loop.rotation.z=-.8+p*.33
 }
 let mobile,w,h,px=0,py=0,frame=0,last=0,slow=0,ratio=1,intro=0,turn=0
 function size(){
  w=innerWidth;h=innerHeight;mobile=w<=700||w/h<.8
  cam.aspect=w/h;cam.updateProjectionMatrix()
  ratio=Math.min(devicePixelRatio,mobile?1.4:1.55,1800/w)
  r.setPixelRatio(ratio);r.setSize(w,h,false);queue()
 }
 function pose(n,i){
  const z=-i*.11
  switch(n){
   case 0:return [Math.cos(i*2)*3,Math.sin(i*2)*3,-3,i,1,i,.001]
   case 1:{const a=score.split;return [i*.046+(i-2)*a*.36,-i*.03+(2-i)*a*.23,z-i*a*.16,-.09,-.32-a*.38,.095-i*.04,i<7?1:.001]}
   case 2:{const d=i-score.focus;return [(i-1)*1.23-.28*(score.focus-1),-.38*Math.abs(d),.62-Math.abs(d)*.87,.08,-d*.32,-d*.13,i<3?1-.15*Math.abs(d):.001]}
   case 3:{const d=i-score.print;return [(i-1)*(mobile?1.94:3.15)-.37*(score.print-1),.1-.21*Math.abs(d),.62-Math.abs(d)*.84,0,-d*.38,0,i<3?(mobile?.81:.86)-.105*Math.abs(d):.001]}
   case 4:{const d=Math.abs(i-score.job);return [(i-1)*.46,(1-i)*1.21,.46-d*.83,-.23,.34,.08,i<3?1-.11*d:.001]}
   case 5:{const a=score.zoom;return [-i*.075,i*.026-a*.26,z+a*1.08,.09*(1-a),.25*(1-a),-.07+i*.058,i<4?1+a*.23:.001]}
   case 6:{const d=i-score.online;return [(i-1)*1.22,-.18*Math.abs(d),.9-Math.abs(d)*.9,.02,-d*.34,-d*.075,i<3?1.03-.15*Math.abs(d):.001]}
   case 7:{const d=i-score.manage;return [(i-1)*.76,(1-i)*.76,.82-Math.abs(d)*.96,-.12,.29-d*.17,.09-d*.12,i<3?1-.13*Math.abs(d):.001]}
   case 8:{const d=i-score.digital;return [(i-1)*1.12,-.19*Math.abs(d),.96-Math.abs(d)*1.02,.06,-d*.38,d*.085,i<3?1.05-.17*Math.abs(d):.001]}
   case 9:{const a=score.book,angle=a*2.56,s=.98-a*.26
    const hinge=1.25*s
    return [i===0?a*.7-hinge*(1-Math.cos(angle)):a*.7+i*.019,i*.014,i===0?hinge*Math.sin(angle):z*.46,-.12,i===0?.31*(1-a)-angle:.31*(1-a),-.09*(1-a),s]}
   default:return [0,-2,-5,1.5,.5,0,.001]
  }
 }
 function draw(){
  frame=0;if(document.hidden||r.getContext().isContextLost())return
  const p=score.p,chapter=Math.min(12,Math.floor(p)),u=p-chapter,t=clamp(u),k=t*t*(3-2*t)
  const shot=Math.min(10,Math.round(p))
  const open=p<1?1-clamp(p*1.55):clamp((p-10.32)*1.05)
  const aspect=w/h,distance=(mobile?8.8/Math.max(.38,aspect):10.6)*across([1,.94,.99,1.04,.92,.96,1,.97,1,.92,1,1,1])
  cam.position.set(px*.2,py*.15,distance-(mobile?1:1.25)*Math.sin(t*PI));cam.lookAt(0,0,0)
  const vh=distance*2*Math.tan(39*PI/360),vw=vh*aspect
  const centers=mobile?[0,0,0,0,0,0,0,0,0,0,0,.33,0]:[0,.216,-.226,0,-.23,.23,-.225,.23,-.225,-.235,0,.455,.312]
  const heights=mobile?[.051,.218,.218,.218,.218,.218,.218,.218,.218,.235,0,.31,.196]:[-.025,.032,.032,-.013,.032,.032,.032,.032,.032,.035,0,-.17,0]
  function across(a){const n=Math.min(12,Math.floor(p));return mix(a[n],a[Math.min(12,n+1)],k)}
  root.position.set(D*vw*across(centers),vh*across(heights),0)
  const swing=Math.sin(PI*t),travel=[0,.23,-.21,.26,-.15,.23,-.21,.24,-.22,-.08,0,0,0][chapter]||0
  root.rotation.set(py*.105+travel*swing,px*.19+travel*1.5*swing,D*travel*swing)
  if(p>1&&p<9)root.position.y+=vh*(mobile?.065:.13)*Math.sin(2*PI*t)
  if(p>10.6)root.rotation.z+=D*(12-p)*.62
  sun.position.set(-3+px*4,5+py*2,4+Math.sin(p*PI));rim.position.set(3*Math.cos(p),-2,1.7)
  const fit=mobile?Math.min(1.06,.88*aspect+.58):Math.min(1,aspect*.69)
  loop.visible=p>.15&&p<9.87
  if(loop.visible)ribbon(p,fit*across([0,1,1.1,1.12,1.04,.97,1.04,.96,1.02,.99,0,0,0]))
  for(let i=0;i<N;i++){
   const m=leaves[i];m.visible=open>.008;if(!m.visible)continue
   const a=TAU*i/N,spin=a+intro*.92+p*.69
   const s=open*fit*(p>10?1.08:mobile?.91:.82)*(1+intro*.22*Math.cos(4*a))
   m.rotation.set(.25,-.33+px*.1,spin,'XYZ')
   m.position.set(0,0,(.53*Math.sin(2*a+p)+.28*Math.cos(a))*s)
   m.scale.set(s,s,s)
  }
  docs.forEach((m,i)=>{
   const a=pose(chapter,i),b=pose(chapter+1,i)
   const shift=clamp(t*1.17-i*.017),ease=shift*shift*(3-2*shift),f=j=>mix(a[j],b[j],ease)
   const scale=f(6)*fit*(mobile?1.01:1)
   m.visible=scale>.015;if(!m.visible)return
   const type=shot===2?['skills','profile','bio'][i]:shot===3?'print'+i:shot===4?'job'+i:shot===5?'eu':shot===6?'web'+i:shot===7?'manage'+i:shot===8?'digital'+i:shot===9&&i===0?(score.book>.67?'lining':'cover'+score.plan):shot===9&&i===1?'contents'+score.plan:'cv'
   m.material.map=paper(i<3?type||'cv':'cv')
   m.material.color.setScalar(1)
   m.material.color.set(i>0&&shot===9&&i%4===0?0xdf2515:0xffffff)
   if(shot===4&&i<3)m.material.color.multiplyScalar(1-.29*Math.abs(i-score.job))
   m.position.set(f(0)*fit*(shot===9?D:1),f(1)*fit,f(2)+Math.sin(t*PI)*.38*Math.sin(i))
   m.rotation.set(f(3),D*(f(4)+turn*.62+Math.sin(PI*ease)*(.36+i*.035)),D*f(5))
   const bar=across([0,0,0,0,1,0,0,0,0,0,0,0,0]);m.scale.set(scale*(1+bar*.32),scale*(1-bar*.695),scale)
  })
  r.render(scene,cam);document.body.classList.add('ready')
  const now=performance.now()
  if(now-last>64&&now-last<600)slow++
  else slow=Math.max(0,slow-1)
  if(slow>=5&&ratio>.8){ratio=Math.max(.8,ratio*.75);r.setPixelRatio(ratio);slow=0;queue()}
  last=now
 }
 function queue(){if(!frame)frame=requestAnimationFrame(draw)}
 function pulse(){const x={v:1};window.gsap?.to(x,{v:0,duration:.68,onUpdate(){turn=x.v;queue()}})}
 score.render=flip=>{if(flip)pulse();queue()}
 const cursor={x:0,y:0}
 const ray=new T.Raycaster()
 addEventListener('click',e=>{
  if(e.target.closest('a,button,dialog,select,video,input,textarea')||document.querySelector('dialog[open]'))return
  ray.setFromCamera(new T.Vector2(e.clientX/w*2-1,1-e.clientY/h*2),cam)
  const hit=ray.intersectObjects(root.children.filter(m=>m.visible))[0]
  if(!hit)return
  if(score.p<.5)document.querySelector('#services').scrollIntoView()
  else if(score.p>=.65&&score.p<=8.35){
   const i=Math.round(score.p)-1,el=document.querySelectorAll('.chapter')[i],n=docs.indexOf(hit.object)
   const button=el?.querySelector('[data-part="'+n+'"]')||el?.querySelector('.inspect')||el?.querySelector('.more')
   button?.click()
  }
  else if(Math.abs(score.p-9)<.45){
   document.querySelector('#unfold').click()
  }
 })
 addEventListener('pointermove',e=>{
  if(score.p>=9.96&&score.p<10.27)return
  if(e.pointerType!=='mouse')return
  window.gsap?.to(cursor,{x:e.clientX/w-.5,y:e.clientY/h-.5,duration:.55,overwrite:true,onUpdate(){px=cursor.x;py=cursor.y;queue()}})
 },{passive:true})
 addEventListener('resize',size);document.addEventListener('visibilitychange',queue)
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();document.body.classList.remove('ready')})
 canvas.addEventListener('webglcontextrestored',queue)
 addEventListener('pagehide',e=>{if(e.persisted)return;[...maps.values(),geo,fan,band,silk,...papers,red,...docs.map(m=>m.material)].forEach(x=>x.dispose());r.dispose()})
 logo.onload=folio.onload=()=>{for(const [key,m] of maps)if(/cover|print|web/.test(key)){m.dispose();maps.delete(key)}queue()}
 logo.src='images/logo.jpeg';folio.src='folio.webp'
 size()
 const start={v:mobile||score.p>.1?0:1};if(start.v)window.gsap?.to(start,{v:0,duration:1.6,ease:'power3.out',onUpdate(){intro=start.v;queue()}})
}
