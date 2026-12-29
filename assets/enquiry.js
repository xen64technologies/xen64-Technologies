const $ = selector => document.querySelector(selector)
const $$ = selector => document.querySelectorAll(selector)
const { email, phone } = window.company
document.body.insertAdjacentHTML("beforeend", `
<dialog id="brief" aria-labelledby="brief-title">
  <div class="dialog-head">
    <button class="close" aria-label="Close">×</button>
    <div class="eyebrow">XEN64 Technologies</div>
    <h3 id="brief-title">Start a project</h3>
  </div>
  <form>
    <p id="selection" hidden></p>
    <div class="pair">
      <label>I'm a<select name="audience"><option value="Student">Student</option><option value="Industry">Industry professional</option></select></label>
      <label>Project type<select name="type"><option>Not sure yet</option><option>Hardware</option><option>Software</option><option value="IoT">IoT &amp; robotics</option><option value="AI">AI &amp; vision</option></select></label>
    </div>
    <label><span id="idea-label">Project idea</span><textarea name="idea" required rows="2" maxlength="1600" placeholder="What should it do? Include parts, deadlines or a budget if you have them."></textarea></label>
    <div class="pair">
      <label>Your name<input name="person" autocomplete="name" required maxlength="80"></label>
      <label>Your email<input name="email" type="email" autocomplete="email" required maxlength="120"></label>
    </div>
    <label>Mobile number<input name="mobile" type="tel" inputmode="tel" autocomplete="tel" maxlength="25" required placeholder="+91 98765 43210"></label>
    <p id="delivery"></p>
    <div class="buttons"><button class="btn primary" type="submit">Open email ↗</button><button class="textlink" type="submit" value="copy">Copy brief</button></div>
    <div role="status" id="message"></div>
  </form>
  <div id="direct-links"></div>
</dialog>
`)
const menu = $('#menu')
function openNav(open) {
  menu.setAttribute('aria-expanded',open)
  $('#nav').classList.toggle('open',open)
}
menu.onclick = () => {
  const open = !$('#nav').classList.contains('open')
  openNav(open)
  if(open) $('#nav a').focus({preventScroll:true})
}
document.addEventListener('keydown',e => {
  if(e.key==='Escape' && $('#nav').classList.contains('open')){
    openNav(false)
    menu.focus()
  }
})
document.addEventListener('click', e=>{if(!e.target.closest('#menu'))openNav(false)})
for (const dialog of $$('dialog')){
  dialog.querySelector('.close').onclick = () => dialog.close()
  dialog.onclick = e => {
    if(e.target !== dialog)return
    const rect = dialog.getBoundingClientRect()
    if(e.clientX<rect.left || e.clientX>rect.right || e.clientY<rect.top || e.clientY>rect.bottom)dialog.close()
  }
}
const brief = $('#brief')
const form = brief.querySelector('form')
const fields = form.elements
let audience='Student'
let selectedProject = ''
const drafts = new Map()
function start(type, idea, project = '') {
  selectedProject = project
  const draft = drafts.get(project)
  fields.audience.value = draft?.audience || audience
  fields.type.value = type || draft?.type || 'Not sure yet'
  fields.type.disabled = Boolean(project)
  fields.idea.required = !project
  fields.idea.value = idea ? idea + ' — ' : draft?.idea || ''
  fields.idea.setCustomValidity('')
  $('#brief-title').textContent = project ? 'Apply for a project' : 'Start a project'
  $('#selection').hidden = !project
  $('#selection').textContent = project
  $('#idea-label').textContent = project ? 'Additional details (optional)' : 'Project idea'
  $('#message').replaceChildren()
  brief.showModal()
  brief.scrollTop = 0
}
brief.addEventListener('close', () => {
  drafts.set(selectedProject, {idea:fields.idea.value, audience:fields.audience.value, type:fields.type.value})
})
for (const button of $$('[data-start]')) button.onclick=()=>start(button.dataset.type)
$('#direct-links').after($('footer .social-links').cloneNode(true))
for (const el of $$('#direct, #direct-links')){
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
form.addEventListener('input', e=>{
  e.target.setCustomValidity('')
  $('#message').textContent=''
})
form.onsubmit = async e=>{
  e.preventDefault()
  for(const field of [fields.idea,fields.person]){
    if(field.required && !field.value.trim()){
      field.setCustomValidity('Please complete this field.')
      field.reportValidity()
      return
    }
  }
  const {audience,idea,person,email:from,mobile} = Object.fromEntries(new FormData(form))
  const digits = mobile.replace(/\D/g,'')
  if (!/^\+?[\d ()-]+$/.test(mobile.trim()) || digits.length < 7 || digits.length > 15) {
    fields.mobile.setCustomValidity('Enter a mobile number with 7 to 15 digits, including the country code if needed.')
    fields.mobile.reportValidity()
    return
  }
  const type = fields.type.value
  const subject = selectedProject ? 'Project application — ' + selectedProject : 'Project enquiry — ' + audience + ' / ' + type
  const body = [
    'Hello Xen64,','',
    ...(selectedProject ? ['I would like to apply for ' + selectedProject + '.'] : []),
    'Project type: ' + type, 'For: ' + audience,
    ...(idea.trim() ? ['',idea.trim()] : []),
    '',person.trim(), 'Email: ' + from, 'Mobile: ' + mobile.trim()
  ].join('\n')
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
