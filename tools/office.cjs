const fs=require('node:fs')
const pptxgen=require('pptxgenjs')
const {Document,Packer,Paragraph,TextRun,ImageRun,Header,Footer,BorderStyle,Table,TableRow,TableCell,WidthType}=require('docx')
global.window={}
require('../contact.js')
const {name,founder,email,phone,location,tagline}=window.company
const dir='brand/templates/'
const black='0A0C11',blue='1659FF',grey='414958',light='BCC5D5'
const deck=new pptxgen()
deck.layout='LAYOUT_WIDE'
deck.title=name+' | Project development'
deck.author=name
deck.subject=tagline
deck.theme={headFontFace:'Arial',bodyFontFace:'Arial',lang:'en-IN'}
let seq=0
function text(s,t,x,y,w,h,size,opts={}){
 s.addText(t,{x,y,w,h,fontFace:'Arial',fontSize:size,margin:0,color:'FFFFFF',valign:'middle',fit:'shrink',...opts})
}
function page(section,img){
 const s=deck.addSlide()
 s.background={color:'000000'}
 seq++
 if(img==='core')s.addImage({path:'brand/renders/core.png',x:6.35,y:.52,w:6.98,h:6.98})
 else if(img)s.addImage({path:'brand/renders/'+img+'.png',x:6.63,y:1.85,w:6.12,h:4.08})
 s.addImage({path:'brand/logos/logo-white.png',x:.64,y:.48,w:1.58,h:.737})
 text(s,'0'+seq+'   /   '+section.toUpperCase(),.66,1.82,5.68,.34,13,{fontFace:'Consolas',color:'64A0FF',bold:true,charSpacing:2})
 return s
}
function heading(s,txt,w=6){text(s,txt,.62,2.23,w,1.48,44,{bold:true,charSpacing:-1})}
function copy(s,txt,w=5.42){text(s,txt,.67,4.03,w,1.58,19,{color:light,breakLine:false,paraSpaceAfter:6})}
let slide=page('Xen64 Technologies','core')
heading(slide,'From idea to\nprototype.')
copy(slide,tagline+'\n\nErode, Tamil Nadu   /   MSME registered')
slide=page('Our approach','studio')
heading(slide,'Built in-house.\nExplained clearly.')
copy(slide,'We develop hardware and software for students and industry teams. We walk you through the design, code and test results so you can use and adapt your prototype.')
text(slide,'LAB SIGNAGE CONCEPT',6.63,6.03,6.12,.28,10,{fontFace:'Consolas',color:light,align:'right'})
slide=page('Capabilities')
text(slide,'What we build',.62,2.14,11,.85,44,{bold:true})
;[['Embedded systems','ESP32 and Arduino boards, sensors and firmware.'],['IoT and robotics','Connected devices, motor control and monitoring.'],['AI and computer vision','Image classification and visual inspection demos.'],['Apps and websites','Flutter apps, web dashboards and project interfaces.']].forEach(([h,t],i)=>{
 const x=.67+(i%2)*6.18,y=3.5+Math.floor(i/2)*1.55
 text(slide,'0'+(i+1),x,y,.53,.43,17,{color:'659BFF',fontFace:'Consolas'})
 text(slide,h,x+.64,y,5.37,.43,22,{bold:true})
 text(slide,t,x+.64,y+.49,5,.74,16,{color:light})
})
slide=page('Project concepts','kit')
heading(slide,'What could we\ntest together?')
copy(slide,'Students   /   Connect a soil sensor to an ESP32 and plot moisture levels in Flutter.\n\nIndustry   /   Test a camera against sample parts and review missed defects.')
text(slide,'PROTOTYPE KIT CONCEPT',6.63,6.03,6.12,.28,10,{fontFace:'Consolas',color:light,align:'right'})
slide=page('Your project')
text(slide,'[Project title]',.62,2.14,11,.85,44,{bold:true})
;[['Goal','[What will this prototype prove?]'],['Build','[Parts, firmware and software]'],['Acceptance test','[How will we measure success?]'],['Handover','[Files, training and documentation]'],['Schedule and budget','[Milestones, target date and estimate]']].forEach(([h,t],i)=>{
 text(slide,h,.66,3.3+.68*i,4.5,.55,18,{bold:true,color:'71A5FF'})
 text(slide,t,5,3.3+.68*i,7.3,.55,18,{color:light})
})
slide=page('Get in touch')
heading(slide,'What do you want\nto build?',7.8)
copy(slide,founder+'   /   Founder\n'+phone+'\n'+email+'\n'+location,6.1)
slide.addImage({path:'brand/digital/contact-qr.png',x:8.2,y:1.97,w:3.5,h:3.5})
text(slide,'SAVE CONTACT',8.2,5.66,3.5,.35,14,{align:'center',color:light,fontFace:'Consolas',charSpacing:2})
const para=(t,o={})=>new Paragraph({spacing:{after:155,line:305},children:[new TextRun({text:t,font:'Arial',size:22,color:black,...o})]})
const sub=t=>para(t,{bold:true,color:blue,size:24})
const rule={style:BorderStyle.SINGLE,color:blue,size:15,space:9}
const headingBar=new Header({children:[new Paragraph({children:[new ImageRun({type:'png',data:fs.readFileSync('brand/logos/logo-black.png'),transformation:{width:135,height:63}})]}),new Paragraph({border:{bottom:rule},children:[new TextRun({text:tagline+'     /     MSME registered',font:'Arial',size:19,color:grey})]})]})
const foot=new Footer({children:[new Paragraph({border:{top:rule},children:[new TextRun({text:[email,phone,location].join('     •     '),size:18,font:'Arial',color:grey})]})]})
function saveDoc(key,children){
 const doc=new Document({creator:name,title:key,sections:[{headers:{default:headingBar},footers:{default:foot},properties:{page:{size:{width:11906,height:16838},margin:{left:1120,right:1120,top:2580,bottom:1570,header:800,footer:790}}},children}]})
 return Packer.toBuffer(doc).then(data=>fs.writeFileSync(dir+key+'.docx',data))
}
const sign=[para(''),para('Regards,'),para(founder,{bold:true}),para('Founder   /   '+name,{color:grey})]
const rows=[['Item','Scope','Amount (INR)'],['Hardware','[Parts and assembly]','[Amount]'],['Development','[Software and integration]','[Amount]'],['Testing','[Test and handover]','[Amount]'],['Other','[Agreed extras, if any]','[Amount]'],['Total','[State tax treatment]','[Total]']]
const table=new Table({width:{size:100,type:WidthType.PERCENTAGE},columnWidths:[2350,4700,2600],rows:rows.map((row,i)=>new TableRow({children:row.map((cell,j)=>new TableCell({width:{size:[2350,4700,2600][j],type:WidthType.DXA},margins:{left:130,top:100,right:100,bottom:0},shading:{fill:i===0?blue:i===5?'E3EDFF':'F4F6FA'},children:[para(cell,{color:i===0?'FFFFFF':black,size:21,bold:i===0||i===5})]}))}))})
Promise.all([
 deck.writeFile({fileName:dir+'Xen64-introduction.pptx'}),
 saveDoc('Letterhead',[para('[Date]'),para('[Recipient name]'),para('[Organisation or institution]'),para(''),sub('Subject — [Project name]'),para('Dear [Name],'),para('[Describe the project, decision or request.]'),para('[Confirm the next step and date.]'),...sign]),
 saveDoc('Quotation',[para('Project quotation',{size:40,bold:true}),para('[Reference]     /     [Date]     /     Valid until [date]',{color:blue}),para('Prepared for [client and organisation]'),sub('[Project title]'),para('[Scope, deliverables and acceptance criteria]'),table,para(''),sub('Schedule and handover'),para('[Dates, walkthrough, source files and documentation]'),sub('Terms'),para('[Payment schedule, exclusions, shipping, support and revisions]'),...sign]),
 saveDoc('Handover',[para('Prototype handover',{size:40,bold:true}),para('[Project name]     /     [Revision]     /     [Date]',{color:blue}),...[
 ['Purpose','[What was built and who will use it]'],['Parts and files','[Board, components, source code, dependencies and versions]'],['Setup','[Connections, installation and first run. Share credentials separately.]'],['Acceptance test','[Expected behaviour, actual result and limitations]'],['Walkthrough','[What the recipient demonstrated or asked about]'],['Follow-up','[Outstanding work, owner and target date]']].flatMap(([a,b])=>[sub(a),para(b)]),para(''),para('Prepared by [name]     /     Received by [name]')])
]).catch(err=>{console.error(err);process.exitCode=1})
