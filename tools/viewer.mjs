import * as T from 'three'
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {sculpture} from './sculpture.mjs'

function mount(){
  const frame=document.querySelector('#frame')
  const scene=new T.Scene()
  const camera=new T.PerspectiveCamera(36,1,.01,15)
  const renderer=new T.WebGLRenderer({antialias:true,alpha:true})
  renderer.setPixelRatio(Math.min(devicePixelRatio,2))
  renderer.toneMapping=T.ACESFilmicToneMapping
  renderer.toneMappingExposure=1.22
  frame.replaceChildren(renderer.domElement)
  const env=new RoomEnvironment()
  const generator=new T.PMREMGenerator(renderer)
  scene.environment=generator.fromScene(env,0.025).texture
  env.dispose()
  generator.dispose()
  for (const [x,y,z,color,power] of [[4,6,3,0xffffff,2],[-3,-4,1,0x164fff,6],[-1,1,-3,0x256aff,8]]){
    const lamp=new T.DirectionalLight(color,power)
    lamp.position.set(x,y,z)
    scene.add(lamp)
  }
  const controls=new OrbitControls(camera,renderer.domElement)
  controls.enablePan=false
  controls.minDistance=.85
  const models=[sculpture(false),sculpture(true)]
  // Simulate reflected overhead strip lights in the live viewer.
  for (const group of models) {
    const chrome=group.children[0].material[0]
    chrome.onBeforeCompile=shader=>{
      shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
        vec3 dir=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
        float t=dot(dir,normalize(vec3(-.56,1.,.05)));
        float band=0.09+1.6*pow(abs(sin(t*7.2+1.6)),5.0)
          +0.6*pow(abs(sin(t*15.0+1.2)),12.0);
        outgoingLight = outgoingLight*.19 + band*vec3(.74,.83,1.)*.69;
        #include <opaque_fragment>
      `)
    }
  }
  scene.add(...models)
  let index=0
  function render(){if(frame.clientWidth)renderer.render(scene,camera)}
  function reset(){
    if(!frame.clientWidth)return
    camera.aspect=frame.clientWidth/frame.clientHeight
    camera.updateProjectionMatrix()
    renderer.setSize(frame.clientWidth,frame.clientHeight)
    const distance=Math.max(1.5,(index?3.04:1.19)/camera.aspect)
    controls.maxDistance=distance*2.2
    camera.position.set(.39,.17,1).normalize().multiplyScalar(distance)
    controls.update()
    render()
  }
  controls.addEventListener('change',render)
  for(const btn of document.querySelectorAll('[data-model]')){
    btn.onclick=()=>{
      index=Number(btn.dataset.model)
      for(const b of document.querySelectorAll('[data-model]'))b.setAttribute('aria-pressed',b===btn)
      models.forEach((m,i)=>m.visible=i===index)
      document.querySelector('#model-download').href='assets/'+(index?'xen64':'x')+'.glb'
      reset()
    }
  }
  document.querySelector('[data-model="0"]').click()
  document.querySelector('#reset').onclick=reset
  new ResizeObserver(reset).observe(frame)
}
try{mount()}catch{
  document.querySelector('#frame').innerHTML='<img src="assets/core.webp" alt="Chrome X">'
  document.querySelector('#rotate').textContent='3D viewing requires WebGL. Download the X to view it in a 3D app.'
  document.querySelector('.model-options').hidden=true
}
