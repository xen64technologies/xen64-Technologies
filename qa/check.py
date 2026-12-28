from playwright.sync_api import sync_playwright
from pathlib import Path
url=Path('index.html').resolve().as_uri()
with sync_playwright() as pw:
 b=pw.chromium.launch(channel='chrome',headless=True,args=['--enable-unsafe-swiftshader'])
 p=b.new_page()
 errors=[]
 p.on("pageerror",lambda e:errors.append(str(e)))
 p.on("console",lambda e:print(e.text[:200]) if e.type=='error' else None)
 p.goto(url)
 p.set_default_timeout(7000)
 p.locator('.splash').wait_for(state='hidden')
 assert p.locator('#robot, #explode, #watch, #led-watch, video').count()==0
 p.locator('.brand-art.live').wait_for()
 assert p.locator('#sentinel').is_visible()
 assert p.locator('.brand-art img').evaluate('img=>img.naturalWidth>0')
 p.emulate_media(reduced_motion='reduce')
 p.locator('.brand-art img').wait_for()
 assert p.locator('#sentinel').is_hidden()
 p.emulate_media(reduced_motion='no-preference')
 p.locator('.brand-art.live').wait_for()
 p.evaluate('document.fonts.ready')
 for w,h in [(1440,900),(390,844),(320,700),(768,1000),(1024,760),(1920,1080)]:
  p.set_viewport_size({'width':w,'height':h})
  assert p.evaluate('document.body.scrollWidth') == w, f'Overflow at {w}px'
  if w in [1440,390,768,1024]:p.screenshot(path=f'qa/screen{w}.png')
 p.set_viewport_size({'width':1280,'height':850})
 p.click('#next')
 assert p.inner_text('h1').endswith('systems.')
 p.locator('#slide-temp').press('Home')
 assert p.text_content('.hardware-shot .fan-readout')=='Fan off'
 p.locator('#slide-temp').press('ArrowRight')
 assert p.input_value('#room-temp')=='17'
 assert p.inner_text('h1').endswith('systems.')
 p.click('#next')
 assert p.inner_text('h1').endswith('dashboards.')
 p.click('#remote-switch')
 assert p.text_content('.phone-shot .phone-state')=='No signal'
 p.locator('#slide-temp').press('End')
 assert p.text_content('.network .fan-readout')=='100% speed'
 assert p.text_content('.network .phone-state')=='No signal'
 p.click('#remote-switch')
 assert p.text_content('.phone-shot .phone-temp')=='44°C'
 p.locator('#next').press('ArrowRight')
 assert p.inner_text('h1').endswith('prototype.')
 for group in ['Student','Industry']:
  p.click('[data-audience='+group+']')
  for i in range(3):
   row=p.locator('#examples details').nth(i)
   if i:row.locator('summary').click()
   p.wait_for_function('title=>document.querySelector("#sim-title").textContent===title',arg=row.locator('summary').text_content())
   p.locator('#sample').press('Home')
   first=p.text_content('#response')
   p.locator('#sample').press('End')
   assert p.text_content('#response')!=first
 p.click('#lab .wifi-toggle')
 assert p.text_content('.network .phone-state')=='No signal'
 assert p.get_attribute('#remote-switch','aria-pressed')=='false'
 p.click('#lab .wifi-toggle')
 assert p.text_content('.network .phone-temp')=='44°C'
 p.click('#restore')
 assert p.input_value('#room-temp')=='32'
 p.locator('#room-temp').press('ArrowLeft')
 p.locator('#room-temp').press('ArrowLeft')
 assert p.text_content('.network .phone-state')=='30% speed'
 p.locator('#room-temp').press('ArrowLeft')
 assert p.text_content('.network .phone-state')=='Fan off'
 p.locator('#duty').press('Home')
 assert p.locator('.lab-input output').text_content()=='0%'
 assert p.locator('#diode').evaluate('e=>e.style.opacity')=='0'
 p.locator('#duty').press('End')
 assert p.locator('#wave').get_attribute('d')=='M58 242h480'
 p.locator('#view').click()
 p.wait_for_timeout(1800)
 p.screenshot(path='qa/3d.png')
 print(p.locator('#frame').inner_html()[:160])
 p.locator('[data-model="1"]').click(timeout=3000)
 p.wait_for_timeout(200)
 p.screenshot(path='qa/word.png')
 p.keyboard.press('Escape')
 p.locator('[data-audience="Industry"]').click()
 p.locator('#examples button').first.click()
 assert p.locator('[name="audience"]').input_value()=='Industry'
 p.fill('[name=person]','Example Visitor')
 p.fill('[name=email]','visitor@example.com')
 p.evaluate("Object.defineProperty(navigator,'clipboard',{value:{writeText:async x=>window.test=x}})")
 p.locator('button[value=copy]').click()
 assert p.locator('[name=mobile]').evaluate('e=>e.validity.valueMissing')
 p.fill('[name=mobile]','12xy')
 p.locator('button[value=copy]').click()
 assert p.locator('[name=mobile]').evaluate('e=>e.validity.customError')
 p.fill('[name=mobile]','+91 90000 00000')
 p.locator('button[value=copy]').click()
 assert 'Machine runtime monitor' in p.evaluate('window.test')
 assert '+91 90000 00000' in p.evaluate('window.test')
 p.keyboard.press('Escape')
 p.set_viewport_size({'width':390,'height':844})
 p.locator('#menu').click()
 p.locator('nav a[href="#faq"]').click()
 p.locator('#faq summary').first.click()
 p.emulate_media(reduced_motion="reduce")
 p.click('#browse')
 assert p.locator('.topic').count()==11
 p.click('#category-next')
 assert p.get_attribute('.topic.current','href').endswith('category=ai-robotics')
 p.click('#category-prev')
 assert p.get_attribute('.topic.current','href').endswith('category=embedded-iot')
 assert p.is_hidden('#category-motion')
 for name,total in [('Hardware',6),('Software',5),('All',11)]:
  p.click('[data-filter='+name+']')
  assert p.locator('.topic').count()==total
  assert p.locator('.topic:visible').count()==5
  urls=p.locator('.topic').evaluate_all('links=>links.map(a=>a.href)')
  p.click('#category-prev')
  assert p.locator('.topic.current').evaluate('a=>a.href')==urls[-1]
  p.locator('#category-prev').press('ArrowRight')
  assert p.locator('.topic.current').evaluate('a=>a.href')==urls[0]
 links=p.locator('.topic').evaluate_all('links=>links.map(a=>a.href)')
 p.locator('.topic').first.click()
 assert p.url==links[0]
 p.locator('.splash').wait_for(state='hidden')
 for link in links:
  p.goto(link)
  assert p.locator('.project-card').count()==10
  assert p.evaluate('document.body.scrollWidth')==390
  assert p.input_value('#category')==link.split('=')[-1]
  assert p.evaluate("""async () => {
   const image = new Image()
   image.src = document.querySelector('.illustration').style.backgroundImage.split('"')[1]
   await image.decode()
   return image.naturalWidth > 1000
  }""")
 p.select_option('#category','')
 p.wait_for_url('**/projects.html')
 assert p.locator('.project-card').count()==110
 assert len(set(p.locator('.project-card h2').all_text_contents()))==110
 assert len(set(p.locator('.project-card p').all_text_contents()))==110
 assert p.evaluate("""() => [...document.querySelectorAll('.project-card')].every(card=>{
   card.querySelector('button').click()
   const ok=document.querySelector('#selection').textContent===card.querySelector('h2').textContent
   document.querySelector('#brief').close()
   return ok
 })""")
 p.fill('#search','UnknownSearchTerm')
 assert p.locator('.project-card:visible').count()==0
 p.click('#clear')
 assert p.locator('.project-card:visible').count()==110
 p.fill('#search','PCB Design Error')
 assert p.locator('.project-card:visible').count()==1
 p.click('.project-card .card-link:visible')
 assert p.input_value('[name=type]')=='Software'
 assert p.locator('[name=type]').is_disabled()
 p.fill('[name=person]','Test Visitor')
 p.fill('[name=email]','visitor@example.com')
 p.fill('[name=mobile]','9000000000')
 p.evaluate("Object.defineProperty(navigator,'clipboard',{value:{writeText:async x=>window.test=x}})")
 p.click('button[value=copy]')
 assert 'PCB Design Error' in p.evaluate('window.test') and '9000000000' in p.evaluate('window.test')
 p.keyboard.press('Escape')
 p.click('header [data-start]')
 assert p.locator('#selection').is_hidden()
 assert p.locator('[name=idea]').evaluate('e=>e.required')
 assert not errors,errors
 print('PASS',p.url)
 b.close()
