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
// The gauge shows illustrative inputs and rules for each prototype concept.
const scenarios = {
  Student: [
    ['Soil moisture',100,24,'%', 'Raise moisture to 30% to stop the pump.', n=>n<30?'Pump on':'Pump off'],
    ['Line position',100,28,'%', 'Move the line left or right of the 50% center point.', n=>n<45?'Steer left':n>55?'Steer right':'Go straight'],
    ['Paper confidence',100,87,'%', 'The sorter accepts paper at 80% confidence or higher.', n=>n>=80?'Paper bin':'Manual review']
  ],
  Industry: [
    ['Runtime this shift',480,312,' min','Adjust the run time in an eight-hour shift.', n=>Math.round(n/480*100)+'% utilization'],
    ['Defect confidence',100,71,'%', 'The camera flags a part at 70% confidence or higher.', n=>n>=70?'Flag for review':'Pass'],
    ['Units dispatched',100,65,'', 'Start with 100 items and change the dispatch quantity.', n=>(100-n)+' in stock']
  ]
}
function simulate(index){
  const [label,max,value,unit,hint,rule]=scenarios[audience][index]
  const picture=$('.demo-picture')
  picture.dataset.project=audience+index
  picture.style.backgroundPosition=index*50+'% center'
  picture.style.backgroundImage='url(assets/'+audience.toLowerCase()+'-builds.webp)'
  const range=$('#sample')
  $('#sim-title').textContent=examples[audience][index][0]
  $('#parameter').textContent=label
  $('#hint').textContent=hint
  range.max=max
  range.value=value
  range.oninput=()=>{
    const n=range.valueAsNumber
    picture.style.setProperty('--value',n/max)
    picture.classList.toggle('running',index===0 && (audience==='Student'?n<30:n>0))
    $('#reading').textContent=n+unit
    $('#response').textContent=rule(n)
    range.setAttribute('aria-valuetext',n+unit+', '+rule(n))
    $('#level').setAttribute('stroke-dasharray',75*n/max+' 100')
  }
  range.oninput()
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
    row.ontoggle=()=>{
      if(!row.open || !row.isConnected)return
      for(const other of section.children)if(other!==row)other.open=false
      simulate(i)
    }
    section.append(row)
  })
  simulate(0)
}
for(const button of $$('[data-audience]'))button.onclick=()=>showExamples(button.dataset.audience)
showExamples(audience)
const hero=$('.hero')
const scene=$('.art')
const story=$('#story')
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const small=matchMedia('(max-width:740px), (max-aspect-ratio:4/5)')
const slides=[
  [story.querySelector('.eyebrow').textContent,'From idea to','prototype.',story.querySelector('p').textContent],
  ['Embedded systems & IoT','Sensors to','systems.','Try this simulation. At 30°C the ESP32 starts the fan. Raise the temperature to speed it up.','IoT'],
  ['Apps & web development','Devices to','dashboards.','Change the temperature to see the fan speed on a simulated mobile dashboard.','Software']
]
let slide=0
function changeSlide(step){
  slide=(slide+step+slides.length)%slides.length
  hero.dataset.slide=slide
  $('.trial').hidden=slide===0
  $('#browse').hidden=slide!==0
  $('#remote-switch').hidden=slide!==2
  $('#see-lab').hidden=slide===0
  const [label,line,end,description,type]=slides[slide]
  for(const [i,img] of [...scene.children].entries())img.classList.toggle('active',i===slide)
  story.querySelector('.eyebrow').textContent=label
  $('h1').firstChild.textContent=line
  $('h1 span').textContent=end
  $('#story p').textContent=description
  $('.intro [data-start]').dataset.type=type||''
  $('.counter strong').textContent='0'+(slide+1)
  $('.counter').style.setProperty('--offset',slide*100+'%')
  if(!reduced.matches)story.animate([{opacity:.1,transform:'translateY(20px)'},{opacity:1,transform:'none'}],{duration:430,easing:'ease-out'})
}
$('#prev').onclick=()=>changeSlide(-1)
$('#next').onclick=()=>changeSlide(1)
hero.addEventListener('keydown',e=>{
  if(e.target.matches('input'))return
  const wasToggle=e.target.matches('#remote-switch,#browse,#see-lab')
  if(e.key==='ArrowLeft' || e.key==='ArrowRight'){
    e.preventDefault()
    changeSlide(e.key==='ArrowLeft'?-1:1)
    if(wasToggle)$('#next').focus({preventScroll:true})
  }
})
let startTouch
hero.addEventListener('touchstart',e=>{
  startTouch=e.touches.length===1&&!e.target.closest('button,a,input')?e.touches[0]:null
},{passive:true})
hero.addEventListener('touchend',e=>{
  if(!startTouch)return
  const dx=e.changedTouches[0].clientX-startTouch.clientX
  const dy=e.changedTouches[0].clientY-startTouch.clientY
  if(Math.abs(dx)>50 && Math.abs(dy)<Math.abs(dx)*.6)changeSlide(dx>0?-1:1)
  startTouch=null
},{passive:true})
const duty=$('#duty')
duty.oninput=()=>{
  const ratio=duty.valueAsNumber/100
  $('.lab-input output').textContent=duty.value+'%'
  $('#diode').style.opacity=Math.sqrt(ratio)
  $('.pulse-track').style.opacity=ratio?1:0
  const high=ratio*96
  // Show five periods, including solid low and high states at the two endpoints.
  const period='V242h'+high+'V294h'+(96-high)
  $('#wave').setAttribute('d',ratio===0?'M58 294h480':ratio===1?'M58 242h480':'M58 294'+period.repeat(5))
}
duty.oninput()

// Give touch screens a full-width stage between the text and the controls.
function placeArt(){
  if(small.matches)$('.intro').after(scene)
  else hero.prepend(scene)
}
placeArt()
small.addEventListener('change',placeArt)

const canvas=$('#sparks')
const ctx=canvas.getContext('2d')
let width,height,frame,visible=true
const pointer={x:-500,y:-500}
function resize(){
  width=hero.clientWidth
  height=hero.clientHeight
  const scale=Math.min(devicePixelRatio,1.5)
  canvas.width=width*scale
  canvas.height=height*scale
  ctx.setTransform(scale,0,0,scale,0,0)
}
new ResizeObserver(resize).observe(hero)
resize()
const particles=Array.from({length:100},()=>({
  x:Math.random(),y:Math.random(),speed:.018+Math.random()*.043,
  phase:Math.random()*Math.PI*2,size:.36+Math.random()**3*1.35
}))
function draw(ms){
  frame=requestAnimationFrame(draw)
  const mobile=small.matches
  const t=ms/1000
  ctx.clearRect(0,0,width,height)
  const start=mobile?height*.53:0
  for(const dot of particles){
    let x=(mobile?dot.x:.39+dot.x*.61)*width+17*Math.sin(t*.47+dot.phase)
    let y=start+(height-start)*((dot.y+1-(t*dot.speed)%1)%1)
    const dx=x-pointer.x,dy=y-pointer.y
    const force=Math.max(0,1-Math.hypot(dx,dy)/180)
    x+=dx*force*.7
    y+=dy*force*.7
    const brightness=Math.min(1,(y-start)/90,(height-y)/95)*(.44+.34*Math.sin(t*1.8+dot.phase))
    ctx.fillStyle='rgba(57,143,255,'+Math.max(0,brightness+force*.35)+')'
    ctx.beginPath()
    ctx.arc(x,y,dot.size+force,0,Math.PI*2)
    ctx.fill()
  }
}
function motion(){
  cancelAnimationFrame(frame)
  if(!visible || reduced.matches || document.hidden || $('dialog[open]')){
    ctx.clearRect(0,0,width,height)
    scene.style.removeProperty('--px')
    scene.style.removeProperty('--py')
    return
  }
  frame=requestAnimationFrame(draw)
}
hero.onpointermove=e=>{
  if(e.pointerType!=='mouse'||reduced.matches||small.matches)return
  pointer.x=e.clientX
  pointer.y=e.clientY+scrollY
  scene.style.setProperty('--px',(pointer.x/width-.5)*-28+'px')
  scene.style.setProperty('--py',(pointer.y/height-.5)*-22+'px')
}
hero.onpointerleave=()=>{
  pointer.x=-500
  scene.style.removeProperty('--px')
  scene.style.removeProperty('--py')
}
new IntersectionObserver(([entry])=>{
  visible=entry.isIntersecting
  motion()
}).observe(hero)
const dialogs=new MutationObserver(motion)
for(const dialog of $$('dialog'))dialogs.observe(dialog,{attributes:true,attributeFilter:['open']})
document.addEventListener('visibilitychange',motion)
reduced.addEventListener('change',motion)

const reveals=new IntersectionObserver(entries=>{
  for(const entry of entries){
    if(!entry.isIntersecting)continue
    const el=entry.target
    reveals.unobserve(el)
    const items=el.matches('ol')?el.children:[el]
    if(!reduced.matches)Array.from(items).forEach((item,i)=>{
      item.animate([{opacity:0,transform:'translateY(40px)'},{opacity:1,transform:'none'}],
        {delay:i*85,duration:680,fill:'backwards',easing:'cubic-bezier(.2,.65,.24,1)'})
    })
  }
},{threshold:.08})
for(const el of $$('.section h2, #process ol, .sim, .kit, #faq details, #contact .wrap'))reveals.observe(el)
function scrollScene(){
  const process=$('#process ol')
  const progress=(innerHeight-process.getBoundingClientRect().top)/(innerHeight*.55)
  process.style.setProperty('--progress',Math.max(0,Math.min(1,progress))*100+'%')
  scene.style.setProperty('--scroll',small.matches||reduced.matches?'0px':Math.min(scrollY*.15,120)+'px')
}
window.addEventListener('scroll',scrollScene,{passive:true})
window.addEventListener('resize',scrollScene)
reduced.addEventListener('change',scrollScene)
scrollScene()

const tech=[
  ['ESP32','M5 5h22v22H5z M10 10h12v12H10z M10 1v4m6-4v4m6-4v4M10 27v4m6-4v4m6-4v4M1 10h4m-4 6h4m-4 6h4m22-12h4m-4 6h4m-4 6h4'],
  ['Arduino','M16 16C4-6-7 29 10 23Q13 22 16 16C28-6 39 29 22 23Q19 22 16 16M5 16h6m10 0h6m-3-3v6'],
  ['Flutter','M4 18 20 2h8L8 22zM12 24l9-9h7l-8 9 6 6h-8z'],
  ['Computer Vision','M2 10V3h7m14 0h7v7M2 22v7h7m14 0h7v-7M3 16Q16 0 29 16Q16 32 3 16ZM20 16a4 4 0 1 1-8 0 4 4 0 0 1 8 0'],
  ['Robotics','M5 11h22v16H5zM16 11V5M14 4h4M11 17v3m10-3v3M2 16v6m28-6v6M13 24h6'],
  ['Web Apps','M3 5h26v22H3zM3 11h26M7 8h1m3 0h1M13 15l-4 4 4 4m6-8 4 4-4 4'],
  ['IoT','M2 11q14-14 28 0M7 16q9-9 18 0M11 21q5-5 10 0M18 26a2 2 0 1 1-4 0 2 2 0 0 1 4 0'],
  ['Embedded C','M16 2 29 9v14l-13 7-13-7V9zM21 12a6.5 6.5 0 1 0 0 8']
]
const strip=document.createElement('div')
for(const [name,path] of tech){
  const item=document.createElement('span')
  item.innerHTML='<svg viewBox="0 0 32 32" aria-hidden="true"><path d="'+path+'"/></svg>'+name
  strip.append(item)
}
$('.stack').append(strip)
const copy=strip.cloneNode(true)
copy.setAttribute('aria-hidden',true)
$('.stack').append(copy)

// One shared simulated device drives the hardware, phone and full lab views.
function setupCoolingDemo(){
  const network=$('.network')
  $('.hardware-shot').append(network.querySelector('.cooler').cloneNode(true))
  $('.phone-shot').append(network.querySelector('.handset').cloneNode(true))

  const initialReadings=[21,22,22,25,26,29,28,30,32,31,30,32]
  const values=initialReadings.slice()
  const controls=$$('.heat input')
  const wifi=$$('.wifi-toggle')
  let online=true
  let temperature=initialReadings.at(-1)
  const nodes=selector=>Array.from($$(selector))
  const text=(selector,value)=>nodes(selector).forEach(el=>el.textContent=value)

  function sync(){
    const running=temperature>=30
    const speed=running?Math.min(100,30+(temperature-30)*5):0
    const reading=temperature+'°C'
    const fan=speed?speed+'% speed':'Fan off'
    for(const input of controls){
      input.value=temperature
      input.setAttribute('aria-valuetext',temperature+' degrees Celsius')
    }
    text('.heat output, .sensor-readout',reading)
    text('.fan-readout',fan)
    text('.phone-temp, .remote-temp',online?reading:'—°C')
    text('.phone-state',online?fan:'No signal')
    text('.phone-link, .remote-state span',online?'Connected':'Offline')
    text('.phone-note',online?'Temperature history':'Waiting for Wi-Fi')
    text('.diagnosis',running?'The fan is running at '+speed+'%.':'The fan is off.')
    text('.cause',online?'The ESP32 switches the fan on at 30°C and sends readings to the phone over Wi-Fi.':'The ESP32 still controls the fan locally. Reconnect Wi-Fi to see fresh readings on the phone.')
    text('.wifi-toggle span',online?'Disconnect Wi-Fi':'Reconnect Wi-Fi')
    for(const button of wifi)button.setAttribute('aria-pressed',online)
    for(const el of nodes('.network, .hardware-shot, .phone-shot')){
      el.classList.toggle('unlinked',!online)
      el.classList.toggle('spinning',running)
      el.style.setProperty('--spin-time',(1.1-speed*.008)+'s')
    }
    const points=values.map((n,i)=>[i*200/(values.length-1),42-(n-16)*40/28].join(',')).join(' ')
    for(const line of $$('.trend polyline'))line.setAttribute('points',points)
  }
  function sample(){
    if(online){
      values.shift()
      values.push(temperature)
    }
    sync()
  }
  for(const input of controls)input.addEventListener('input',()=>{
    temperature=input.valueAsNumber
    sample()
  })
  for(const button of wifi)button.onclick=()=>{
    online=!online
    sample()
  }
  $('#restore').onclick=()=>{
    online=true
    values.splice(0,values.length,...initialReadings)
    temperature=values.at(-1)
    sync()
  }
  sync()
}
setupCoolingDemo()

// The lightweight still is also the fallback if WebGL is unavailable.
function loadPortrait(){
  if (reduced.matches) return
  reduced.removeEventListener('change',loadPortrait)
  const script=document.createElement('script')
  script.src='assets/sentinel.js'
  document.body.append(script)
}
reduced.addEventListener('change',loadPortrait)
loadPortrait()
