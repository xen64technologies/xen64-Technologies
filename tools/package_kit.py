from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED
from html.parser import HTMLParser
from urllib.parse import unquote, urlsplit
import json,struct
class Links(HTMLParser):
    def __init__(self,file):
        super().__init__()
        self.root=file.parent
        self.feed(file.read_text(encoding='utf8'))
    def handle_starttag(self,tag,attrs):
        attrs=dict(attrs)
        if tag=='base':
            self.root=self.root/attrs['href']
        for key in ['src','href']:
            link=urlsplit(attrs.get(key,''))
            if link.scheme or not link.path:continue
            target=(self.root/unquote(link.path)).resolve()
            assert target.exists(),target
for path in [*Path().glob('*.html'),*Path('brand').rglob('*.html')]:
    Links(path)
for glb in Path('brand/models').glob('*.glb'):
    data=glb.read_bytes()
    magic,version,length,n,kind=struct.unpack('<4sIII4s',data[:20])
    assert magic==b'glTF' and version==2 and length==len(data) and kind==b'JSON'
    obj=json.loads(data[20:20+n])
    assert len(obj['meshes'])==(3 if glb.stem=='x' else 15)
    print(glb, len(obj['meshes']),'meshes')
def files(path):
    return [p for p in Path(path).rglob('*') if p.is_file() and '__pycache__' not in p.parts]
web=[Path(f) for f in ['index.html','projects.html','contact.html','site.css','site.js','contact.js']]
web += [Path('assets')/name for name in [
    'favicon.svg','logo.svg','preview.jpg','enquiry.js','catalog.js','projects.js',
    'prototype-lab.webp','studio-kit.webp','workbench-demos.webp',
    'viewer.js','core.webp','x.glb','xen64.glb','three-license.txt','inter-license.txt','ibm-plex-mono-license.txt',
    'space-grotesk-700.woff2','space-grotesk-license.txt',
    'inter-400.woff2','inter-500.woff2','inter-600.woff2','inter-700.woff2','ibm-plex-mono-500.woff2'
]]
web += [Path(f'assets/products-{i}.webp') for i in range(1,12)]
kit=files('assets')+files('brand')+files('tools')+list(Path('qa').glob('*.py'))+[p for p in Path().iterdir() if p.is_file() and p.suffix in ['.json','.md','.html','.js','.css']]
for name,items in [('Website',web),('Launch-Kit',kit)]:
    path=Path('Xen64-'+name+'.zip')
    with ZipFile(path,'w',ZIP_DEFLATED) as archive:
        for p in sorted(items):
            archive.write(p,p.as_posix())
    with ZipFile(path) as archive:
        assert archive.testzip() is None
        print(path,len(archive.namelist()),path.stat().st_size)

