from playwright.sync_api import sync_playwright
import os,subprocess,sys,time,json,shutil,datetime,hashlib
from pathlib import Path
from PIL import Image,ImageChops,ImageDraw
import numpy as np
sys.stdout.reconfigure(encoding='utf8')
pack=Path(__file__).resolve().parents[1]
out=Path(sys.argv[1]).resolve()
out.mkdir(parents=True)
clean=out/'clean'
shutil.copytree(pack/'reference',clean)
assert not (clean/'node_modules').exists()
log={'at':datetime.datetime.now().astimezone().isoformat(),'node':subprocess.check_output(['node','-v'],text=True,timeout=10).strip(),'clean':{f.name:hashlib.sha256(f.read_bytes()).hexdigest() for f in clean.iterdir()},'checks':{},'errors':[],'requests':[]}
def check(name,cond,value):
 print(name, bool(cond),str(value)[:130],flush=True)
 log['checks'][name]={'pass':bool(cond),'measured':value}
def save():
 (out/'test.json').write_text(json.dumps(log,ensure_ascii=False,indent=2),encoding='utf8')
def pic(name,target=None):
 if target is None:target=page
 target.screenshot(path=out/(name+'.png'),timeout=13000)
 return Image.open(out/(name+'.png')).convert('RGB')
def master(name,w,h):
 tmp=ctx.new_page();tmp.set_viewport_size({'width':w,'height':h})
 tmp.set_content('<style>body{margin:0}</style>'+(pack/'inputs'/(name+'.svg')).read_text(encoding='utf8'))
 im=pic('input-'+name,tmp);tmp.close();return im
def diff(name,a,b):
 assert a.size==b.size
 Image.blend(a,b,.5).save(out/('overlay-'+name+'.png'))
 ImageChops.difference(a,b).save(out/('diff-'+name+'.png'))
def tab():
 q=ctx.new_page()
 q.on('pageerror',lambda e:log['errors'].append(str(e)))
 q.on('console',lambda m:log['errors'].append(m.text) if m.type=='error' else None)
 return q
def guard(r):
 log['requests'].append(r.request.url.replace(url,'/'))
 if r.request.url.startswith(url):r.continue_()
 else:log['errors'].append('external request');r.abort()
def xy(im,color,rect):
 a=np.array(im.crop(rect))
 y,x=np.where(np.all(a==color,axis=-1))
 return [round(float(x.mean()+rect[0]+.5),3),round(float(y.mean()+rect[1]+.5),3)] if len(x) else [-999,-999]
def click(id):page.locator('#'+id).click(timeout=6000)
def val(id):return page.locator('#'+id).inner_text()
proc=subprocess.Popen(['node','serve.mjs'],cwd=clean,stdout=subprocess.PIPE,text=True)
try:
 url=proc.stdout.readline().strip();assert url.startswith('http://127.0.0.1:')
 with sync_playwright() as pw:
  ctx=pw.chromium.launch_persistent_context(str(out/'profile'),executable_path=sys.argv[2],headless=True,viewport={'width':1280,'height':840},device_scale_factor=1,args=['--disable-gpu','--renderer-process-limit=2','--disable-background-networking','--disable-sync','--no-first-run'],timeout=25000)
  log['ua']=ctx.pages[0].evaluate('navigator.userAgent')
  ctx.route('**/*',guard);ctx.set_default_timeout(8000)
  page=tab();page.goto(url);page.wait_for_timeout(200)
  import math
  def submit(v):
   page.locator('#number').fill(str(v));page.locator('#number').press('Enter');page.wait_for_timeout(70)
  def read():return [float(page.locator('#number').input_value()),float(val('reach')),float(val('rise'))]
  def board(n):return pic(n,page.locator('#board'))
  pic('preview');base=board('iso')
  page.mouse.move(350,460);page.mouse.down();page.mouse.move(525,420,steps=5);page.mouse.up()
  change=board('rotate')
  check('drag',ImageChops.difference(base,change).getbbox()!=None and read()[0]==30,val('info'))
  click('reset');check('reset',ImageChops.difference(base,board('reset')).getbbox()==None,read())
  page.locator('#model').focus();page.keyboard.press('ArrowLeft')
  check('key',ImageChops.difference(base,board('key')).getbbox()!=None,val('info'))
  points=json.loads((pack/'inputs/axes.json').read_text())
  def point(im,c,p):
   x,y=map(round,p);return xy(im,c,(x-11,y-11,x+11,y+11))
  for idx,key in enumerate(['front','side','top']):
   click(key);marked=board(key+'-axes');pic(key+'-full')
   aa,bb=points['A_px'][idx],points['B30_px'][idx]
   ma,mb=point(marked,[80,222,211],aa),point(marked,[255,134,80],bb)
   err=max(math.dist(aa,ma),math.dist(bb,mb))
   check(key+'Centers',err<=2 and read()[0]==30,dict(A=ma,B=mb,max_error_px=err))
   click('points');raw=board(key)
   if idx==0:
    pa,pb=[point(raw,[252,90,27],p) for p in (aa,bb)]
    check('pins',max(math.dist(pa,aa),math.dist(pb,bb))<=2,[pa,pb])
   ref=master(key,640,480)
   # Isolate real projected geometry from the CSS grid via rendered alpha.
   A=np.array(page.evaluate("""()=>{const ctx=document.querySelector('#model').getContext('2d'),a=ctx.getImageData(0,0,1280,960).data,rows=[]
    for(let y=0;y<960;y+=2){let row=[]
     for(let x=0;x<1280;x+=2){const i=(y*1280+x)*4+3
      row.push((a[i]+a[i+4]+a[i+5120]+a[i+5124])>=510)}
     rows.push(row)}return rows}"""),dtype=bool)
   B=np.min(np.asarray(ref),axis=2)<240
   def bounds(a):
    y,x=np.where(a);return list(map(int,[x.min(),y.min(),x.max()+1,y.max()+1]))
   ba,bb=bounds(A),bounds(B)
   iou=float((A&B).sum()/(A|B).sum())
   diff(key,raw,ref)
   mask=Image.fromarray(np.where(A[:,:,None],np.array([35,59,80],dtype=np.uint8),np.array([255,255,255],dtype=np.uint8)))
   mask.save(out/('mask-'+key+'.png'))
   check(key+'Shape',iou>=.98 and max(abs(a-b) for a,b in zip(ba,bb))<=2,dict(iou=iou,observed=ba,expected=bb))
   click('points')
  click('front');click('points')
  for k,(v,expected) in enumerate([(0,0),(30,30),(60,60),(93,60),(-8,0),(37.4,37.4),('',37.4),('abc',37.4),('1e309',37.4)]):
   submit(v);a,d,h=read()
   p=board('angle-'+str(k))
   # Entire frame search for two red pin centers, independent of expected coordinates.
   y,x=np.where(np.all(np.asarray(p)==[252,90,27],axis=2))
   ends=x>235
   H=float((y[~ends].mean()-y[ends].mean())/3)
   D=float((x[ends].mean()-x[~ends].mean())/3)
   exact=100*math.sin(math.radians(expected))
   ok=a==expected and abs(h-exact)<=.1 and abs(math.hypot(h,d)-100)<.02 and abs(H-exact)<=.1 and abs(D-d)<.1
   run=100*math.cos(math.radians(expected))
   ok=ok and abs(d-run)<=.1 and abs(D-run)<=.1
   if k in [3,4]:ok=ok and 'Limit' in val('info')
   if k>=6:ok=ok and 'restored' in val('info')
   check('input'+str(k),ok,dict(input=v,angle=a,rise=h,reach=d,pinRise=H,pinReach=D,status=val('info')))
   if k==1:check('wrong_target',abs(H-52)>.1,dict(wrong=52,pinRise=H,decision='FAIL' if abs(H-52)>.1 else 'PASS'))
  def pose(row,v):
   a,d,h=row
   return a==v and abs(d-100*math.cos(math.radians(v)))<.01 and abs(h-100*math.sin(math.radians(v)))<.01
  for k,u in enumerate([0,30,60]):
   page.locator('#presets button').nth(k).click();check('preset'+str(k),pose(read(),u),read())
  page.locator('#range').focus();page.keyboard.press('Home');s0=read()
  page.keyboard.press('ArrowRight');s1=read();page.keyboard.press('End');s2=read()
  check('range',pose(s0,0) and pose(s1,.1) and pose(s2,60),[s0,s1,s2])
  click('reset');pic('max');check('preserve',read()[0]==60,read())
  page.locator('#number').fill('30');click('apply');check('apply',read()==[30,86.6,50],read())
  click('side');click('points');submit(4)
  near=board('near-axes')
  na=point(near,[80,222,211],[320,346]);nb=point(near,[255,134,80],[320,325])
  check('near',math.dist(na,[320,346])<=2 and math.dist(nb,[320,346-300*math.sin(math.radians(4))])<=2,[na,nb])
  submit(0);board('coincident');submit(30);click('reset')
  page.set_viewport_size({'width':390,'height':844});page.wait_for_timeout(100)
  page.screenshot(path=out/'mobile.png',full_page=True)
  check('mobile',page.evaluate('document.documentElement.scrollWidth')<=390,page.evaluate('document.documentElement.scrollWidth'))
  check('runtime',not log['errors'] and set(log['requests'])=={'/','/style.css','/app.js'},log['errors'])
  ctx.close()
finally:
 proc.terminate();proc.wait(timeout=10);save()
assert log['checks'] and all(x['pass'] for x in log['checks'].values())

