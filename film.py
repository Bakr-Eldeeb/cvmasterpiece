from inspect_ui import *
import math
os.makedirs('/tmp/frames5',exist_ok=True)
with sync_playwright() as p:
 b=browser(p);t=page(b,1100,715);t.set_default_timeout(10000)
 n=0
 def capture(hold=1):
  global n
  data=t.screenshot(type='jpeg',quality=90)
  for _ in range(hold):
   open(f'/tmp/frames5/{n:04}.jpg','wb').write(data);n+=1
 capture(14)
 for i in range(1,11):
  target=t.evaluate('s=>document.querySelector(s).getBoundingClientRect().top+scrollY',places[i])
  start=t.evaluate('scrollY')
  for j in range(1,16):
   y=start+(target-start)*(.5-.5*math.cos(math.pi*j/15))
   t.evaluate('y=>scrollTo(0,y)',y)
   t.evaluate('new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(1))))')
   capture()
  t.wait_for_timeout(300);capture(8);print(i,n,flush=True)
  if i==2:
   for v in [40,20,0,10,20,30,40,50,60,70,80,90,100]:
    t.locator('#reveal').fill(str(v));capture(3 if v in (0,100) else 1)
  actions={1:['#cv-writing .inspect'],3:['#linkedin [data-part="2"]'],4:['#portfolio [data-part="0"]','#portfolio [data-part="2"]'],5:['#indeed [data-part="0"]'],6:['#europass .inspect'],7:['[data-plan="2"]','#unfold'],9:['.controls button:last-child']}
  for sel in actions.get(i,[]):
   t.locator(sel).first.click()
   for j in range(6):capture()
   t.wait_for_timeout(600);capture(6)
 capture(12)
