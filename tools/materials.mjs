import fs from 'node:fs'
import QR from 'qrcode'
globalThis.window={}
await import('../contact.js')
const {founder,email,phone,location,name,tagline}=window.company
const put=(file,data)=>fs.writeFileSync('brand/'+file,data)
for(const dir of ['social','print','digital'])fs.mkdirSync('brand/'+dir,{recursive:true})
const vcard=['BEGIN:VCARD','VERSION:3.0','N:G;Tamilselvan;;;','FN:'+founder,'ORG:'+name,'TITLE:Founder','TEL;TYPE=CELL:'+phone.replaceAll(' ',''),'EMAIL:'+email,'ADR;TYPE=WORK:;;;Erode;Tamil Nadu;638315;India','END:VCARD',''].join('\r\n')
put('digital/Tamilselvan-G.vcf',vcard)
await QR.toFile('brand/digital/contact-qr.png',vcard,{scale:16,margin:4,errorCorrectionLevel:'M'})
const embed='data:image/png;base64,'+fs.readFileSync('brand/logos/logo-black.png').toString('base64')
put('digital/signature.html',`<!doctype html><html lang="en"><meta charset="utf-8"><title>Xen64 | Email signature</title><body style="padding:16px"><table role="presentation" cellpadding="0" cellspacing="0" style="font:14px/1.55 Arial,sans-serif;color:#13151b;background:white"><tr><td style="padding-right:20px;border-right:3px solid #1659ff"><img width="126" src="${embed}" alt="Xen64 Technologies"></td><td style="padding-left:20px"><strong style="font-size:18px">${founder}</strong><br>Founder &nbsp;·&nbsp; ${name}<br><a style="color:#124ecc" href="tel:${phone.replaceAll(' ','')}">${phone}</a><br><a style="color:#124ecc" href="mailto:${email}">${email}</a><br><span style="color:#525765">${location}</span></td></tr></table></body></html>`)
const logo=(tone='white',width=180)=>`<img width="${width}" src="logos/logo-${tone}.svg" alt="Xen64 Technologies">`
const key=(label)=>`<div class="key">${label}</div>`
const title='From idea to<br>prototype<b>.</b>'
const side=(img)=>`<img class="visual" src="renders/${img}.png" alt="">`
const services=['ESP32 &amp; Arduino','IoT &amp; robotics','AI &amp; computer vision','Flutter apps &amp; websites']
const layout=`<!doctype html><html lang="en"><meta charset="utf-8"><title>Xen64 Technologies | Brand guide</title>
<link rel="stylesheet" href="../site.css"><style>
*{print-color-adjust:exact!important}
body{background:#282d37}
section,article{position:relative;overflow:hidden;background:#000;isolation:isolate}
section{width:1440px;height:810px;padding:80px;break-after:page;margin:0 auto 16px}
section:last-child{break-after:auto}
@media print{section{margin:0}body{background:white}article{break-after:page}article:last-child{break-after:auto}}
h1{font-size:110px} h2{line-height:1.06;margin:32px 0}
section h2{font-size:72px}
h3{font-size:32px;letter-spacing:-.05em;margin-bottom:16px}
.key{font:500 18px Plex,monospace;text-transform:uppercase;letter-spacing:.1em;color:#649aff}
.key:before{content:"///";color:#1659ff;font-weight:700;letter-spacing:-.05em;margin-right:16px}
p{font-size:25px;line-height:1.5;letter-spacing:-.02em;max-width:560px}
.visual{width:54%;height:100%;object-fit:cover;position:absolute;right:0;top:0;z-index:-1}
.core .visual{object-fit:fill;mask-image:linear-gradient(to right,transparent,black 26%)}
.folio{position:absolute;bottom:38px;left:80px;right:80px;color:#a4afc1;font:500 16px Plex;display:flex;justify-content:space-between;letter-spacing:.08em}
.splitpage .visual{height:54%;width:46%;top:21%;right:5%;border-radius:5px}
.locks,.colors,.typography{display:flex;gap:20px;margin:32px 0}
.locks div{height:226px;flex:1;display:grid;place-items:center;border:1px solid #272937}
.colors div{flex:1;padding:24px;height:174px;display:flex;flex-direction:column;justify-content:space-between;font:500 21px Plex;border:1px solid #242833}
.typography{justify-content:space-between;border-top:1px solid #34363c;padding-top:31px}
.typography div{width:48%}
article{margin:auto}
</style><body>`
const guide=[
`<section class="core">${side('core')}${logo()}<div style="margin-top:110px">${key('Identity guidelines &nbsp; / &nbsp; V1')}</div><h1>Xen64<br>Technologies<b>.</b></h1><p>${tagline}</p></section>`,
`<section>${key('01 &nbsp; / &nbsp; Identity')}<h2>One mark, three uses<b>.</b></h2><div class="locks"><div>${logo('white',300)}</div><div style="background:white">${logo('black',300)}</div><div style="background:#1659ff"><img width="130" src="logos/x-white.svg"></div></div>
<div class="typography"><div><h3>Full logo</h3><p>Use white on dark or black on light. Keep a margin at least as tall as the word TECHNOLOGIES on all sides.</p></div><div><h3>Compact X</h3><p>Use the X for avatars, board markings and small icons. Keep the sharp tips intact and preserve its proportions.</p></div></div></section>`,
`<section>${key('02 &nbsp; / &nbsp; Design system')}<h2>Black, chrome and electric blue<b>.</b></h2>
<div class="colors">${[['Black','#000000'],['Electric blue','#1659FF'],['Chrome grey','#BEC5D2'],['White','#FFFFFF']].map(([n,c],i)=>`<div style="background:${c};color:${i<2?'white':'black'}">${n}<span>${c}</span></div>`).join('')}</div>
<div class="typography"><div><h3 style="font-size:55px;font-weight:600">Inter SemiBold</h3><p>Use Inter for headlines and body copy. Keep the message short and describe what the prototype will do.</p></div><div><h3 style="font:500 44px/1.5 Plex">IBM Plex Mono</h3><p>Use mono for labels, part numbers and revisions. Reserve chrome finishes for renders and large signage.</p></div></div></section>`,
...[
['studio','03 &nbsp; / &nbsp; Signage','Built in Erode','Pair raised chrome lettering with a subtle blue backlight. Use the flat SVG as the cutting reference.','Keep the full name together and test the small line from the entrance before fabrication.'],
['kit','04 &nbsp; / &nbsp; Handover','The prototype kit','Set the white lockup on a black lid. Use a blue edge, cable or insert to identify the kit.','Label the project, revision and date. Pack a parts list, setup notes and the agreed handover files.'],
['wear','05 &nbsp; / &nbsp; Team','Apparel & passes','Use a one-colour chest print for the shirt and the standalone X on caps. Match the lanyard to electric blue.','Ask for a stitch sample to check the X tips. Use the flat artwork for production.']
].map(([image,k,h,p,q])=>`<section class="splitpage">${side(image)}${key(k)}<h2>${h}<b>.</b></h2><p>${p}</p><br><p>${q}</p><div class="key" style="margin-top:84px">Concept render</div></section>`),
`<section>${key('06 &nbsp; / &nbsp; Messaging')}<h2>From idea to prototype<b>.</b></h2>
<p style="max-width:1050px;font-size:32px">Xen64 Technologies is an MSME-registered project development center in Erode, Tamil Nadu. We build hardware and software in-house for students and industry teams. We also show you how each part works.</p>
<div class="typography"><div><h3>For students</h3><p>Bring a rough idea or a circuit that won’t cooperate. Work through the build and learn to explain the result.</p></div><div><h3>For industry</h3><p>Start with one problem on the shop floor. Test a solution on a small scale before committing to a rollout.</p></div></div><p style="font-size:21px;color:#fff;max-width:none">${founder} &nbsp; / &nbsp; Founder &nbsp; &nbsp; ${phone} &nbsp; &nbsp; ${email}</p></section>`]
put('guide.html',layout+guide.map((page,i)=>page.replace('</section>',`<div class="folio"><span>XEN64 &nbsp; / &nbsp; TECHNOLOGIES</span><span>0${i+1} &nbsp; / &nbsp; 07</span></div></section>`)).join('')+'</body></html>')
const article=(w,h,body,style='')=>`<article style="width:${w};height:${h};${style}">${body}</article>`
const outputs={}
function sheet(file,width,height,contents,style=''){
  outputs[file]=article(width,height,contents,style)
}
const blueline='<div style="position:absolute;bottom:0;left:0;width:100%;height:13px;background:#1659ff"></div>'
sheet('social/avatar.png','1080px','1080px','<img src="logos/x-chrome.svg" width="552">','display:grid;place-items:center;background:radial-gradient(ellipse at bottom,#0536ad,#03091c 55%,black)')
for(const [story,h] of [[false,1350],[true,1920]]){
 const offset=story?175:0
 sheet('social/'+(story?'story':'launch')+'.png','1080px',h+'px',`
 <img src="renders/core.png" style="width:${story?825:678}px;position:absolute;right:-20px;bottom:${offset+100}px;z-index:-1;mask-image:linear-gradient(to bottom,transparent,#000 4%,#000 76%,transparent),linear-gradient(to right,transparent,black 13%);mask-composite:intersect">
 ${logo('white',207)}<div style="margin-top:${story?105:62}px">${key(tagline)}</div><h1 style="font-size:136px">${title}</h1>
 <div style="position:absolute;bottom:${offset+63}px;left:72px;right:72px;display:flex;align-items:center;justify-content:space-between;font-size:29px;font-weight:500"><span>${phone}</span><span>${email}</span></div>${blueline}`,'padding:'+(offset+68)+'px 72px')
}
sheet('social/banner.png','1584px','396px',`<img src="renders/core.png" style="position:absolute;width:398px;top:0;right:38px;mask-image:linear-gradient(90deg,transparent,black 20% 84%,transparent)">${logo('white',300)}<div style="margin-top:32px">${key(tagline)}</div>`,'padding:88px 0 0 392px')
for(const [file,w,h] of [['social/share.jpg',1200,630],['digital/wallpaper.png',2560,1440]]){
 const scale=w/1200
 sheet(file,w+'px',h+'px',`<div class="core" style="position:relative;width:1200px;height:${h/scale}px;padding:65px;transform:scale(${scale});transform-origin:top left">${side('core')}${logo('white',170)}<h1 style="font-size:90px;margin:82px 0 32px">${title}</h1>${key('Hardware &amp; Software')}<div style="font-size:22px;color:#bec5d2;margin-top:6px">Project Development</div></div>`)
}
const card=(html,style)=>article('95mm','57mm',html,style)
outputs['print/business-card.pdf']=card(`${logo('white',148)}<div style="font:500 8.7px Plex;letter-spacing:.05em;text-transform:uppercase;color:#c1d3ff;margin-top:18px">${tagline}</div>`,'display:flex;align-items:center;flex-direction:column;justify-content:center;background:linear-gradient(135deg,#05070d 70%,#0d2865)')+
card(`<strong style="font-size:20px;letter-spacing:-.04em">${founder}</strong><div style="color:#1659ff;font-weight:600">Founder &nbsp;/&nbsp; ${name}</div><div style="margin-top:19px;line-height:1.75">${phone}<br>${email}<br>${location}</div><img src="digital/contact-qr.png" width="92" style="position:absolute;right:21px;top:60px"><span style="position:absolute;right:32px;top:153px;font:500 9px Plex">SAVE CONTACT</span>${blueline}`,'background:white;color:#070b12;padding:34px 28px;font-size:11.8px')
const foot=`<div style="position:absolute;left:18mm;right:18mm;bottom:15mm;border-top:2px solid #1659ff;padding-top:12px;display:flex;justify-content:space-between;font-size:12px">${email}<span>${phone}</span><span>${location}</span></div>`
const head=`<div style="display:flex;align-items:center;justify-content:space-between">${logo('black',148)}<div style="text-align:right;font-size:13px;color:#535966"><strong style="font-size:19px;color:#0a0c11">${name}</strong><br>${tagline}<br>MSME registered</div></div>`
const paper='padding:16mm 18mm;background:white;color:#141820'
sheet('print/flyer.pdf','210mm','297mm',`<div class="core" style="position:relative;height:465px;padding:48px;isolation:isolate">
${side('core')}${logo('white',133)}
<h1 style="font-size:64px;margin:55px 0 25px">From idea to<br>prototype<b>.</b></h1>
<div style="max-width:305px">${key(tagline)}</div></div>
<div style="padding:40px 48px;background:white;height:100%;color:#070910">
<h3>Hardware and software, built in Erode<b>.</b></h3>
<p style="font-size:18px;max-width:none;color:#343c4a">At Xen64 Technologies, we build projects in-house for students and industry teams. We walk you through the code, circuits and tests so you understand how your prototype works.</p>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:16px 26px;margin:30px 0 38px">${services.map((s,i)=>`<div style="font-size:19px;font-weight:600;border-top:1px solid #bac5d2;padding-top:14px"><span style="color:#1659ff;font:500 16px Plex;margin-right:18px">0${i+1}</span>${s}</div>`).join('')}</div>
<div style="display:flex;justify-content:space-between;align-items:center;border-top:3px solid #1659ff;padding-top:26px">
<div style="font-size:18px"><h3 style="font-size:27px">Tell us what you want to build.</h3>${founder} &nbsp; / &nbsp; Founder<br>${phone}<br>${email}<br><span style="font-size:15px;color:#464e5e">${location} &nbsp; / &nbsp; MSME registered</span></div>
<div style="text-align:center;font:500 12px Plex"><img width="154" src="digital/contact-qr.png">SAVE CONTACT</div></div></div>`)
sheet('print/letterhead.pdf','210mm','297mm',head+foot,paper)
sheet('print/project-brief.pdf','210mm','297mm',head+'<h2 style="font-size:40px;margin-top:48px">Project brief<b>.</b></h2>'+['Name, team or institution','Email and phone','What should the prototype do?','What parts, code or sketches do you already have?','How will you test whether it works?','Budget range and target date','What should we hand over or explain?'].map((label,i)=>`<div style="font-size:16px;line-height:1.3;font-weight:500;padding-top:20px;height:${[2,3,4,6].includes(i)?125:82}px;border-bottom:1px solid #c8ced9">${label}</div>`).join('')+foot,paper)
sheet('print/kit-label.pdf','90mm','50mm',`${logo('black',89)}<div style="position:absolute;right:20px;top:29px;font:500 11px Plex;color:#1659ff">PROTOTYPE</div>${['Project','Revision & date','Contact'].map((n,i)=>`<div style="border-bottom:1px solid #adb5c2;margin-top:11px;font-size:11px;padding:1px">${n} &nbsp; &nbsp; ${i===2?phone:''}</div>`).join('')}`,'padding:16px 22px;background:white;color:black')
put('templates/artwork.html',layout.replace('<meta charset','<base href="../"><meta charset').replace('Brand guide','Artwork')+Object.entries(outputs).map(([file,value])=>`<div data-file="${file}">${value}</div>`).join('')+'</body></html>')

