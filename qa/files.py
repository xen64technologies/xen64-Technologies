from pathlib import Path
import fitz,cv2
from zipfile import ZipFile
from xml.etree import ElementTree as xml
for file in Path('brand').rglob('*.pdf'):
 doc=fitz.open(file)
 print(file,len(doc),doc[0].rect)
 for i,page in enumerate(doc):
  scale=(640 if len(doc)>2 else 470)/page.rect.width
  page.get_pixmap(matrix=fitz.Matrix(scale,scale)).save('qa/'+file.stem+str(i)+'.png')
  if 'business-card' in file.name and i==1:
   pix=page.get_pixmap(matrix=fitz.Matrix(5,5))
   import numpy as np
   code=cv2.QRCodeDetector().detectAndDecode(np.frombuffer(pix.samples,dtype=np.uint8).reshape(pix.height,pix.width,3))[0]
   print('QR',code)
for file in Path('brand/templates').glob('*x'):
 with ZipFile(file) as z:
  assert z.testzip()==None
  for name in z.namelist():
   if name.endswith('.xml'):xml.fromstring(z.read(name))
  print(file,'valid XML')

