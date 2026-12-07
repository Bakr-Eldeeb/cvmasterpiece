from inspect_ui import *
from pathlib import Path
with sync_playwright() as p:
 b=browser(p)
 for lang in ['en','ar']:
  t=page(b,1440,900,lang,reduced_motion='reduce');t.set_default_timeout(5500)
  t.route('https://connect.facebook.net/**',lambda r:r.fulfill(status=200,body='/* mock */',content_type='application/javascript'))
  for w,h in [(320,640),(390,844),(768,1024),(1024,768),(1440,900),(2560,1440)]:
   t.set_viewport_size(dict(width=w,height=h));t.wait_for_timeout(140)
   result=t.evaluate("""()=>{const chapters=[...document.querySelectorAll('.chapter')];return [document.documentElement.scrollWidth,chapters.every((e,i)=>e.offsetHeight>0&&(!i||e.getBoundingClientRect().top>=chapters[i-1].getBoundingClientRect().bottom-1)),[...document.querySelectorAll('*')].filter(x=>x.offsetWidth&&true&&(x.getBoundingClientRect().left< -2||x.getBoundingClientRect().right>innerWidth+2)).map(x=>x.textContent.slice(0,18))]}""")
   print(lang,w,result,flush=True);assert result[0]==w and result[1]
  assert t.locator('.chapter:visible').count()==5
  for i in range(5):
   ch=t.locator('.chapter').nth(i)
   ch.locator('.more').click();assert t.locator('#info'+str(i)).is_visible();t.keyboard.press('Escape')
   t.locator('[data-plan]').nth(i).click()
   for x in [ch.locator('[data-order]'),t.locator('article:visible [data-order]')]:
    x.click();assert t.locator('dialog[open] a[href^="https://wa.me/"]').count()==4
    t.keyboard.press('Escape')
  t.click('[data-open=compare]');assert t.locator('#compare section').count()==5;t.keyboard.press('Escape')
  for i in [1,2,0]:
   t.select_option('select',index=i);assert t.locator('[data-plan]:visible').count()==[5,3,2][i]
  t.click('[data-value="0"]');t.focus('#reveal');t.keyboard.press('End');assert t.input_value('#reveal')=='100'
  t.locator('[data-open=directory]').first.click();t.click('#directory a[href="#indeed"]');t.wait_for_timeout(250)
  assert abs(t.locator('#indeed').bounding_box()['y'])<3
  for i in range(6):
   t.locator('.controls button').last.click();assert t.locator('figure').nth((i+1)%6).is_visible()
  t.click('[data-open=feedback]');assert not t.evaluate('document.querySelector("form").checkValidity()');t.keyboard.press('Escape')
  axe=Path('node_modules/axe-core/axe.min.js')
  t.evaluate((axe if axe.exists() else Path('..')/axe).read_text()+';void 0')
  print('axe',t.evaluate('async()=> (await axe.run()).violations.map(x=>[x.id,x.nodes.map(n=>n.target).slice(0,3)])'),flush=True)
  assert t.evaluate('!window.fbq');t.click('#tracking');assert t.evaluate('fbq.queue.filter(a=>a[1]==="PageView").length===1')
  t.click('#lang');t.wait_for_timeout(400);assert t.evaluate('document.documentElement.lang')!=lang
  print(lang,'complete',flush=True)
