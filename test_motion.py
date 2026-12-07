from inspect_ui import *
with sync_playwright() as p:
 b=browser(p)
 for lang,w,h in [('ar',390,844),('en',1152,720)]:
  t=page(b,w,h,lang);t.set_default_timeout(14000)
  for i in [1,3,4,5,6,7,6,4,3,1]:
   jump(t,i);t.locator('body.ready').wait_for(state='attached')
   a=t.evaluate('score.p');print(lang,places[i],a,flush=True)
   assert abs(a-(i-1 if i>1 else 1))<.03
   if i in [1,6]:
    t.click(places[i]+' .inspect')
   if i in [3,4,5]:
    t.locator(places[i]+' [data-part]').last.click()
   if i==7:
    t.click('#unfold');t.wait_for_timeout(980)
    assert t.evaluate('score.book')>.9
    t.screenshot(path=f'shots/{lang}{w}-book.jpg')
   if i in [1,3,4,5,6]:
    t.wait_for_timeout(900)
    t.screenshot(path=f'shots/{lang}{w}-detail{i}.jpg',quality=91)
  t.evaluate('document.querySelector("canvas").getContext("webgl2").getExtension("WEBGL_lose_context").loseContext()')
  t.locator('body.ready').wait_for(state='detached')
  assert t.locator('.chapter:visible').count()==5
  print('fallback accessible',flush=True);t.close()
