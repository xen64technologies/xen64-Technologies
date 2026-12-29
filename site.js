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
  // Six photos in a three-column sheet, one row per audience.
  const picture=$('.demo-picture img')
  picture.style.transform='translate(-'+((index+.5)*100/3)+'%, -'+(audience==='Student'?25:75)+'%)'
  const range=$('#sample')
  $('#sim-title').textContent=examples[audience][index][0]
  $('#parameter').textContent=label
  $('#hint').textContent=hint
  range.max=max
  range.value=value
  range.oninput=()=>{
    const n=range.valueAsNumber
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

function setupOffers() {
  const rail = $('.deals')
  const tabs = [...$$('.deal-tabs button')]
  function select(index) {
    tabs.forEach((tab,i)=>tab.setAttribute('aria-pressed',i===index))
  }
  function go(index) {
    rail.scrollTo({left:index*rail.clientWidth,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
  }
  tabs.forEach((tab,i)=>{
    tab.onclick=()=>go(i)
    tab.onkeydown=event=>{
      if(!['ArrowLeft','ArrowRight'].includes(event.key))return
      event.preventDefault()
      const next=(i+tabs.length+(event.key==='ArrowRight'?1:-1))%tabs.length
      tabs[next].focus()
      go(next)
    }
  })
  rail.addEventListener('scroll',()=>select(Math.round(rail.scrollLeft/rail.clientWidth)),{passive:true})
  for(const link of $$('a[href="#offers"]'))link.addEventListener('click',()=>go(1))
  if(location.hash==='#offers')go(1)
  const offers={
    Student:'I would like the 10% student discount',
    Industry:'Please quote a bulk order discount',
    First:'Please include the first order discount'
  }
  for(const button of $$('[data-offer]'))button.onclick=()=>{
    const key=button.dataset.offer
    start('',offers[key])
    if(key==='Student')fields.audience.value='Student'
  }
}
setupOffers()
