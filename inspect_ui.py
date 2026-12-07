import threading,http.server,os,time
from functools import partial
from playwright.sync_api import sync_playwright
class Server(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
s=http.server.ThreadingHTTPServer(('127.0.0.1',0),partial(Server,directory='site'))
threading.Thread(target=s.serve_forever,daemon=True).start()
url='http://127.0.0.1:%s/'%s.server_port
def browser(p):return p.chromium.launch(executable_path=os.getenv('CHROME_PATH','/tmp/chromium'),args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
def page(b,w,h,lang='en',**kw):
 t=b.new_page(viewport=dict(width=w,height=h),**kw)
 t.on('pageerror',lambda e:print('ERROR',e,flush=True));t.on('console',lambda m:print(m.text[:180],flush=True) if m.type=='error' else None)
 t.goto(url+('ar.html' if lang=='ar' else '?en'));t.evaluate('document.fonts.ready');t.wait_for_timeout(1650)
 return t
places=['.hero','#cv-writing','#transformation','#linkedin','#portfolio','#indeed','#europass','#packages','#about','#stories','#contact']
def jump(t,i):
 t.evaluate('s=>scrollTo(0,document.querySelector(s).getBoundingClientRect().top+scrollY)',places[i]);t.wait_for_timeout(460)
if __name__=='__main__':
 with sync_playwright() as p:
  b=browser(p)
  for lang,w,h in [('en',1152,720),('ar',390,844),('en',390,844),('ar',1440,900)]:
   t=page(b,w,h,lang);t.set_default_timeout(6000)
   for i in range(11):
    jump(t,i)
    if i==1 and w<701:t.locator('body.ready').wait_for(state='attached')
    t.screenshot(path=f'shots/{lang}{w}-{i:02}.jpg',quality=90)
    if i==7:
     t.click('#unfold');t.wait_for_timeout(860);t.screenshot(path=f'shots/{lang}{w}-open.jpg')
   t.close()
