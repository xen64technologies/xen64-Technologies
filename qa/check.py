from playwright.sync_api import sync_playwright
from pathlib import Path
url=Path('index.html').resolve().as_uri()
with sync_playwright() as pw:
 b=pw.chromium.launch(channel='chrome',headless=True,args=['--enable-unsafe-swiftshader'])
 p=b.new_page(offline=True)
 errors=[]
 p.on("pageerror",lambda e:errors.append(str(e)))
 p.on("console",lambda e:print(e.text[:200]) if e.type=='error' else None)
 p.goto(url)
 p.set_default_timeout(7000)
 assert p.locator('#sentinel, .brand-art, .splash, #robot, #watch, video').count()==0
 assert p.locator('.lab-photo img').evaluate('img=>img.naturalWidth>1000')
 p.evaluate('document.fonts.ready')
 for w,h in [(1440,900),(390,844),(320,700),(620,870),(768,1000),(800,1040),(900,760),(1024,760),(1920,1080)]:
  p.set_viewport_size({'width':w,'height':h})
  assert p.evaluate('document.body.scrollWidth') == w, f'Overflow at {w}px'
  assert p.locator('#browse').evaluate("""button=>{
   const box=button.getBoundingClientRect()
   return box.right<=innerWidth && box.left>=0 && box.bottom<=button.closest('.hero').getBoundingClientRect().bottom
  }""")
  if w in [1440,390,768,1024]:p.screenshot(path=f'qa/screen{w}.png')
 p.set_viewport_size({'width':1280,'height':850})
 assert p.locator('#lab, #duty, #see-lab, a[href$="#lab"]').count()==0
 assert p.locator('.hero .controls, .hero input, .hero .shot').count()==0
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
 assert p.locator('#category-prev').is_disabled()
 for name,total in [('Hardware',6),('Software',5),('All',11)]:
  p.click('[data-filter='+name+']')
  assert p.locator('.topic').count()==total
  p.click('#category-next')
  p.wait_for_function("document.querySelector('#categories').scrollLeft>10")
  p.click('#category-prev')
  p.wait_for_function("document.querySelector('#categories').scrollLeft<=1")
  p.locator('.topic').first.press('ArrowRight')
  assert p.locator('.topic').nth(1).evaluate('a=>a===document.activeElement')
  p.locator('.topic').nth(1).press('ArrowLeft')
 links=p.locator('.topic').evaluate_all('links=>links.map(a=>a.href)')
 p.locator('.topic').first.click()
 assert p.url==links[0]
 for link in links:
  p.goto(link)
  assert p.locator('.project-card').count()==10
  assert p.evaluate('document.body.scrollWidth')==390
  assert p.input_value('#category')==link.split('=')[-1]
  assert p.evaluate("""async () => {
   const image = document.querySelector('.product-photo img')
   await image.decode()
   return image.naturalWidth > 1000
  }""")
 p.select_option('#category','')
 p.wait_for_url('**/projects.html')
 assert p.locator('.project-card').count()==110
 assert p.evaluate("""async () => {
   const photos = [...document.querySelectorAll('.project-card .product-photo img')]
   await Promise.all(photos.map(img => {img.loading='eager'; return img.decode()}))
   return new Set(photos.map(img => img.src+img.style.transform)).size===110
 }""")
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
 p.keyboard.press('Escape')
 p.click('#menu')
 p.click('nav a[href="contact.html"]')
 p.wait_for_url('**/contact.html')
 assert p.locator('nav [aria-current=page]').inner_text()=='Contact'
 assert p.get_attribute('#office-phone','href')=='tel:+919944362854'
 assert p.get_attribute('#office-email','href')=='mailto:xen64technologies@gmail.com'
 team=p.locator('#team-directory .team-line')
 assert team.locator('h3').all_text_contents()==['Tamilselvan G','Tharunkumar A','Priyadharshan V']
 assert team.locator('p').all_text_contents()==['Founder','Co-Founder','CEO']
 assert team.locator('a').evaluate_all('links=>links.map(a=>a.href)')==['tel:+919944362854','tel:+919629757057','tel:+916381233938']
 for w in [320,390,768,961,1440]:
  p.set_viewport_size({'width':w,'height':900})
  assert p.evaluate('document.body.scrollWidth')==w
 p.click('header [data-start]')
 assert p.locator('#brief').is_visible()
 p.keyboard.press('Escape')
 p.click('nav a[href="index.html#home"]')
 p.click('nav a[href="contact.html"]')
 assert p.locator('#contact-page').is_visible()
 p.goto(url)
 p.set_viewport_size({'width':390,'height':844})
 for i,phrase in enumerate(['10% student','bulk order','first order'],1):
  tab=p.locator('.deal-tabs button').nth(i)
  tab.click()
  p.wait_for_function("i=>document.querySelectorAll('.deal-tabs button')[i].getAttribute('aria-pressed')==='true'",arg=i)
  p.locator('[data-offer]').nth(i-1).click()
  assert phrase in p.input_value('[name=idea]')
  p.keyboard.press('Escape')
 p.fill('.finder input','PCB Design Error')
 p.locator('.finder input').press('Enter')
 p.wait_for_url('**/projects.html?q=*')
 assert p.locator('.project-card:visible').count()==1
 assert not errors,errors
 print('PASS',p.url)
 b.close()
