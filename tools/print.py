from pathlib import Path
import shutil
from playwright.sync_api import sync_playwright
root=Path('brand').resolve()
with sync_playwright() as pw:
    b=pw.chromium.launch(channel='chrome',headless=True)
    p=b.new_page(viewport={'width':1440,'height':810})
    p.goto((root/'guide.html').as_uri())
    p.evaluate('document.fonts.ready')
    p.pdf(path=root/'Xen64-Brand-Guide.pdf',width='1440px',height='810px',print_background=True)
    p.goto((root/'templates/artwork.html').as_uri())
    p.evaluate('document.fonts.ready')
    for item in p.locator('[data-file]').all():
        file=root/item.get_attribute('data-file')
        if file.suffix=='.pdf':
            item.evaluate('(el)=>{for(const node of document.querySelectorAll("[data-file]"))node.hidden=node!==el}')
            w,h=item.locator('article').first.evaluate('(el)=>[el.style.width,el.style.height]')
            p.pdf(path=file,width=w,height=h,print_background=True)
        else:
            item.locator('article').screenshot(path=file,animations='disabled')
        print(file.name)
    b.close()
shutil.copy(root/'social/share.jpg','assets/preview.jpg')

