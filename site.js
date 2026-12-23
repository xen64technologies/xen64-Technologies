const $ = selector => document.querySelector(selector)
const $$ = selector => document.querySelectorAll(selector)
const { email, phone } = window.company
const menu = $('#menu')
function openNav(open) {
  menu.setAttribute('aria-expanded',open)
  $('#nav').classList.toggle('open',open)
}
menu.onclick = () => openNav(!$('#nav').classList.contains('open'))
document.addEventListener('keydown',e => {if(e.key==='Escape')openNav(false)})
document.addEventListener('click', e=>{if(!e.target.closest('#menu'))openNav(false)})
for (const dialog of $$('dialog')){
  dialog.querySelector('.close').onclick = () => dialog.close()
  dialog.onclick = e => {if(e.target===dialog && !dialog.matches(':hover'))dialog.close()}
}
$('#view').onclick = () => {
  $('#viewer').showModal()
  if (!$('#viewer-script')){
    const script = document.createElement('script')
    script.id='viewer-script'
    script.src='assets/viewer.js'
    script.onerror=()=>$('#frame').textContent='Unable to load the viewer. The model is available below.'
    document.body.append(script)
  }
}
const services = {
  Hardware:'From a first Arduino circuit to an ESP32 controller, we help choose parts, wire sensors, write firmware, and test the device with you.',
  Software:'We build Flutter apps and websites, from a single screen for controlling a device to a complete dashboard with user accounts and reports.',
  IoT:'Connect sensors to a dashboard or build a robot that responds to its environment. We test how each part communicates and how the system behaves when a connection drops.',
  AI:'Explore computer vision with a camera and a small sample of images. We can build a model, integrate it into an app, and explain where it makes mistakes.'
}
const examples = {
  Student:[
    ['Smart irrigation controller','IoT','Read soil moisture with an ESP32, switch a miniature pump on and off, and plot readings in a Flutter app. Test how the threshold affects water use.'],
    ['Line-following robot','Hardware','Build a two-wheel Arduino robot. Compare sensor readings on light and dark surfaces, then adjust motor speeds to keep the robot on a marked path.'],
    ['Recycling classifier','AI','Train a camera to distinguish paper from plastic. Show the predicted class and confidence in a web app, then test with unfamiliar objects.']
  ],
  Industry:[
    ['Machine runtime monitor','IoT','Capture machine run and idle signals on a test rig. Compare the shift totals in a web dashboard with a manual log before planning a pilot.'],
    ['Visual defect inspection','AI','Test a camera-based inspection station with sample parts. Flag a missing component and review missed defects and false alarms with operators.'],
    ['Inventory tracking app','Software','Use a Flutter app to scan items at receiving and dispatch. Reconcile quantities in a web dashboard and export a stock report.']
  ]
}
const brief = $('#brief')
const form = brief.querySelector('form')
const fields = form.elements
let audience='Student'
function start(type,idea){
  $('#service').close()
  if(!fields.idea.value.trim()){
    fields.audience.value=audience
    fields.type.value=type || 'Not sure yet'
    if(idea)fields.idea.value=idea+' — '
  }
  $('#message').textContent=''
  brief.showModal()
}
for (const button of $$('[data-start]')) button.onclick=()=>start(button.dataset.type)
for (const button of $$('[data-service]')){
  button.onclick = () => {
    const service = $('#service')
    $('#service-title').textContent=button.querySelector('span').firstChild.textContent
    service.querySelector('p').textContent=services[button.dataset.service]
    service.querySelector('[data-start]').dataset.type=button.dataset.service
    service.showModal()
  }
}
function showExamples(value){
  audience=value
  for(const button of $$('[data-audience]'))button.setAttribute('aria-pressed',button.dataset.audience===value)
  const section=$('#examples')
  section.replaceChildren()
  examples[value].forEach(([title,type,description],i)=>{
    const row=document.createElement('details')
    row.name='examples'
    row.open=i===0
    row.innerHTML='<summary></summary><p></p><button class="textlink">Discuss a similar project ↗</button>'
    row.querySelector('summary').textContent=title
    row.querySelector('p').textContent=description
    row.querySelector('button').onclick=()=>start(type,title)
    section.append(row)
  })
}
for(const button of $$('[data-audience]'))button.onclick=()=>showExamples(button.dataset.audience)
showExamples(audience)
$('#direct-links').after($('footer .social-links').cloneNode(true))
for (const el of [$('#direct'),$('#direct-links')]){
  el.hidden=false
  for(const [name,link] of [[email,'mailto:'+email],[phone,'tel:'+phone.replaceAll(' ','')]]){
    const a=document.createElement('a')
    a.href=link
    a.textContent=name
    a.className='textlink'
    el.append(a)
  }
}
$('#delivery').textContent='Review your brief in your email app, then send it to Xen64. You can also copy it and email us directly.'
form.querySelector('.primary').textContent='Open email ↗'
form.addEventListener('input', e=>{
  e.target.setCustomValidity('')
  $('#message').textContent=''
})
form.onsubmit = async e=>{
  e.preventDefault()
  for(const field of [fields.idea,fields.person]){
    if(!field.value.trim()){
      field.setCustomValidity('Please complete this field.')
      field.reportValidity()
      return
    }
  }
  const {audience,type,idea,person,email:from}=Object.fromEntries(new FormData(form))
  const subject='Project enquiry — '+audience+' / '+type
  const body=['Hello Xen64,','','Project type: '+type,'For: '+audience,'',idea.trim(),'',person.trim(),from].join('\n')
  if(e.submitter?.value==='copy'){
    try{
      await navigator.clipboard.writeText(body)
      $('#message').textContent='Brief copied. Paste it into your email to '+email+'.'
    }catch{
      const area=document.createElement('textarea')
      area.readOnly=true
      area.value=body
      $('#message').replaceChildren('Select and copy your brief below.',area)
      area.select()
    }
  }else{
    $('#message').textContent='If no email app opens, use Copy brief and send it to '+email+'.'
    window.location.href='mailto:'+email+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body)
  }
}
