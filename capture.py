from inspect_ui import *
with sync_playwright() as p:
 b=browser(p)
 for lang,w,h in [('ar',1440,900),('en',1152,720),('ar',390,844),('en',390,844)]:
  t=page(b,w,h,lang)
  for i in [4,7]:
   jump(t,i);t.locator('body.ready').wait_for(state='attached');t.wait_for_timeout(650)
   t.screenshot(path=f'shots/{lang}{w}-{i:02}.jpg',quality=91)
   if i==7:
    t.click('#unfold');t.wait_for_timeout(1000);t.screenshot(path=f'shots/{lang}{w}-open.jpg',quality=91)
  t.close()
