// Xen64 hero. All dimensions are in model space, facing +Z.
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

const pi = Math.PI, tau = pi*2, {sin,cos,abs,pow} = Math
const v = (x,y,z) => new T.Vector3(x,y,z)
function place(parent,object,x=0,y=0,z=0) {
  object.position.set(x,y,z)
  parent.add(object)
  return object
}
const joint = (...args) => place(args[0],new T.Group(),...args.slice(1))
const mesh = (parent,geo,mat,...xyz) => place(parent,new T.Mesh(geo,mat),...xyz)

function surface(parent,mat,fn,nu=36,nv=16) {
  const vertices = [], indices = []
  for(let j=0;j<=nv;j++) for(let i=0;i<=nu;i++){
    vertices.push(...fn(i/nu,j/nv).toArray())
    if(i && j) {
      const k = j*(nu+1)+i
      indices.push(k-nu-2,k-nu-1,k, k,k-1,k-nu-2)
    }
  }
  const g = new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
  g.setIndex(indices)
  g.computeVertexNormals()
  return mesh(parent,g,mat)
}

// Horizontal cross sections, with separate anterior and posterior radii.
function loft(rows) {
  const path = new T.CatmullRomCurve3(rows.map(([y,w,f,b])=>v(w,f,b)),false,'catmullrom',.4)
  return (a,y,add=0) => {
    let k=0
    while(k<rows.length-2 && y>rows[k+1][0]) k++
    const t = T.MathUtils.clamp((y-rows[k][0])/(rows[k+1][0]-rows[k][0]),0,1)
    const r=path.getPoint((k+t)/(rows.length-1))
    return v((r.x+add)*sin(a),y,(r.y+r.z)*.5+((r.y-r.z)*.5+add)*cos(a))
  }
}
function tube(p,m,points,r=.016,steps=32,sides=8) {
  const line = new T.CatmullRomCurve3(points)
  return mesh(p,new T.TubeGeometry(line,steps,r,sides),m)
}
const range = (n,fn) => Array.from({length:n+1},(_,i)=>fn(i/n))
const seam = (p,m,fn,r) => tube(p,m,range(28,fn),r)
function cylinder(parent,m,r,h,x,y,z,angle=0,segments=48) {
  const c=mesh(parent,new T.CylinderGeometry(r,r,h,segments),m,x,y,z)
  c.rotation.z=angle
  return c
}
function arc(p,m,x,r,width,a=0,b=tau){
  return seam(p,m,t=>v(x,r*cos(a+(b-a)*t),r*sin(a+(b-a)*t)),width)
}
function oval(p,m,x,y,z,w,h,d){
  const o=mesh(p,new T.SphereGeometry(1,40,26),m,x,y,z)
  o.scale.set(w,h,d)
  return o
}

// Analytic studio reflections give the curved armor a crisp edge even on mobile.
const vertexShader = `
varying vec3 n,eye;
void main(){
  vec4 mv = modelViewMatrix * vec4(position,1.);
  n=normalMatrix*normal;
  eye=-mv.xyz;
  gl_Position=projectionMatrix*mv;
}`
const fragmentShader = `
varying vec3 n,eye;
uniform vec3 tint;
uniform float polish, reflection;
float panel(vec3 r,vec3 dir,float w,float h,float softness){
  vec3 forward=normalize(dir);
  vec3 side=normalize(cross(forward,vec3(0.,1.,0.)));
  vec3 up=cross(side,forward);
  vec2 q=abs(vec2(dot(r,side),dot(r,up)));
  float mask=max(q.x-w,q.y-h);
  return (1.-smoothstep(-softness,softness,mask))*smoothstep(.12,.45,dot(forward,r));
}
void main(){
  vec3 N=normalize(n),V=normalize(eye);
  if(dot(N,V)<0.)N=-N;
  vec3 R=reflect(-V,N);
  float edge=pow(1.-clamp(dot(V,N),0.,1.),3.);
  float soft=polish;
  vec3 ice=vec3(.62,.79,1.);
  vec3 blue=vec3(.022,.21,1.);
  float top=max(0.,N.y);
  vec3 sky=ice*(.006+.14*top*top);
  sky+=ice*panel(R,vec3(-.7,1.,-.18),.68,.059,soft)*1.25;
  sky+=ice*panel(R,vec3(-.74,.95,.27),.55,.035,soft)*.72;
  sky+=ice*panel(R,vec3(-1.,.16,.14),.024,.65,soft)*.65;
  sky+=ice*panel(R,vec3(.9,.45,-.46),.1,.52,soft)*1.36;
  sky+=blue*panel(R,vec3(.82,.05,-.78),.16,.73,soft)*4.6;
  sky+=blue*panel(R,vec3(-.68,-.35,-.86),.12,.72,soft)*2.6;
  sky+=blue*panel(R,vec3(.34,-.98,.16),.65,.09,soft)*.48;
  sky+=ice*panel(R,vec3(.2,.89,.52),.16,.07,soft+.08)*.21;
  sky+=ice*panel(R,vec3(.85,.1,.6),.036,.35,soft)*.15;
  vec3 light = tint*(.036+top*.24+max(-N.x,0.)*.09);
  light+=sky*(reflection+edge*.27);
  light+=edge*(mix(ice,blue,smoothstep(-.4,.7,N.x))*.28+ice*top*.6);
  light+=blue*pow(max(dot(N,normalize(vec3(.88,.38,-.15))),0.),5.)*.65;
  light+=vec3(.05,.23,1.)*pow(max(dot(N,normalize(vec3(-1.,.2,-.08))),0.),12.)*.49;
  float grain=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.54);
  light*=.94+.12*grain;
  gl_FragColor=vec4(light,1.);
  #include <colorspace_fragment>
}`
function metal(color,reflection,polish) {
  return new T.ShaderMaterial({
    vertexShader,fragmentShader,side:T.DoubleSide,
    uniforms:{tint:{value:new T.Color(color)},reflection:{value:reflection},polish:{value:polish}}
  })
}
const solid = color => new T.MeshBasicMaterial({color,side:T.DoubleSide})
const graphite=metal(0x101b28,.165,.056), obsidian=metal(0x050810,.112,.032)
const visor=metal(0x010307,.022,.025), carbon=metal(0x090f19,.055,.22)
const chrome=metal(0x7390ab,.72,.042), steel=metal(0x303952,.32,.057)
const cobalt=metal(0x063bb4,.47,.058), black=solid(0x010207)
const plasma=solid(0x128bff), white=solid(0xb9faff), blue=solid(0x174fff)
function glowTexture(){
  const tex=document.createElement('canvas')
  tex.width=tex.height=128
  const ctx=tex.getContext('2d')
  const grad=ctx.createRadialGradient(64,64,0,64,64,64)
  for(const [pos,alpha] of [[0,1],[.095,.68],[.25,.29],[.52,.095],[1,0]]) grad.addColorStop(pos,'rgba(255,255,255,'+alpha+')')
  ctx.fillStyle=grad
  ctx.fillRect(0,0,128,128)
  return new T.CanvasTexture(tex)
}
const bloom=glowTexture()
function flare(parent,point,w,h,intensity=.8,color=0x0066ff){
  const sprite=new T.Sprite(new T.SpriteMaterial({color,map:bloom,blending:T.AdditiveBlending,transparent:true,depthWrite:false,opacity:intensity}))
  sprite.scale.set(w,h,1)
  sprite.position.copy(point)
  parent.add(sprite)
  return sprite
}

// Reuse the lightning-cut X from the Xen64 mark.
function emblem(parent,material,size,x,y,z,ry=0){
  const outline=[[189,634],[490,840],[435,829],[512,941],[572,855],[530,856],[800,693],[570,1023],[762,1301],[525,1176],[562,1176],[512,1104],[432,1220],[499,1207],[186,1412],[455,1022]]
  const shape=new T.Shape(outline.map(([a,b])=>new T.Vector2((a-500)*size/780,(1023-b)*size/780)))
  const logo=mesh(parent,new T.ShapeGeometry(shape),material,x,y,z)
  logo.rotation.y=ry
  return logo
}

function helmet(head) {
  const skull=loft([
    [-1.14,.18,.82,.36],[-1.07,.32,.96,.14],[-.84,.49,1.02,-.35],
    [-.52,.69,1.05,-.74],[-.2,.83,1.09,-.92],[.18,.9,1.12,-1.02],
    [.48,.89,1.05,-1.04],[.7,.83,.9,-.98],[.92,.71,.67,-.82],
    [1.1,.48,.39,-.6],[1.19,.25,.15,-.36],[1.22,.001,-.1,-.1]
  ])
  surface(head,carbon,(u,t)=>skull(u*tau,t*2.36-1.14),96,56)
  // Compound brow and sapphire face shield.
  const brow=a=>.075+.23*pow(abs(sin(a)),1.18)+.085*abs(a)
  const jaw=a=>-1.118+.79*pow(abs(a),1.68)
  const glass=(a,t)=>skull(a,jaw(a)+(brow(a)-jaw(a))*t,.034)
  surface(head,visor,(u,t)=>glass((u-.5)*2.12,t),72,40)
  seam(head,steel,t=>glass((t-.5)*2.12,1),.018)
  for(const side of [-1,1]){
    const S=a=>side*a
    // Crown plates with fine parting lines.
    for(const [a,b,m] of [[0,.66,obsidian],[.675,1.28,graphite],[1.312,2.36,obsidian],[2.395,pi,graphite]]){
      function crown(u,t){
        const angle=a+(b-a)*u
        const y0=brow(angle)+.049-.28*Math.max(angle-1.36,0)
        return skull(S(angle),y0+(1.22-y0)*t,.054*(1-pow(t,12)))
      }
      surface(head,m,crown,24,34)
      seam(head,steel,t=>crown(t,0),.009)
      if(a)seam(head,black,t=>crown(0,t),.01)
    }
    seam(head,plasma,t=>skull(S(.72+t*.53),brow(.72+t*.53)+.08,.065),.014)
    for(let i=0;i<3;i++){
      const a=.788+.109*i
      const pin=skull(S(a),brow(a)+.143,.067)
      oval(head,steel,pin.x,pin.y,pin.z,.018,.018,.018)
    }
    // Recessed light blade follows the curvature of the face.
    const eye=(t,d=0)=>{
      const a=.083+.94*t
      return skull(S(a),brow(a)-.105+.022*sin(t*pi)+d,.048)
    }
    seam(head,carbon,t=>eye(t),.032)
    surface(head,blue,(t,k)=>eye(t,(k-.5)*(.075*sin(pi*t)+.035)).add(v(0,0,.027)),44,2)
    seam(head,plasma,t=>eye(t).add(v(0,0,.036)),.022)
    seam(head,white,t=>eye(t).add(v(0,0,.049)),.011)
    for(let i=0;i<7;i++){
      const pt=eye((i+.5)/7).add(v(0,0,.085))
      flare(head,pt,.48,.42,.88,0x006eff)
    }
    flare(head,eye(.19).add(v(0,0,.115)),1.42,.061,1,0x39beff)
    // Faceted cheek and jaw pieces outline a tapered central mask.
    const cheek=(u,t,lift=0)=>{
      const a=.18+.25*t+u*(.52+.35*t)
      const y=-1.09+.19*u+t*(.7+.4*u)
      return skull(S(a),y,.056+lift+.065*sin(u*pi)*sin(t*pi))
    }
    surface(head,obsidian,(u,t)=>cheek(u,t),34,22)
    for(const edge of [t=>cheek(0,t),t=>cheek(1,t),t=>cheek(t,1)])seam(head,steel,edge,.014)
    seam(head,black,t=>cheek(.75,t),.011)
    seam(head,plasma,t=>cheek(.8,t*.47+.37,.01),.011)
    for(let i=0;i<5;i++)seam(head,black,t=>cheek(.45+t*.22,.2+i*.074+t*.05,.012),.017)
    // Tapered temple and lower mandible.
    surface(head,graphite,(u,t)=>{
      const a=.73+.54*u+.43*t
      return skull(S(a),-.95+.59*u+t*(.99-.06*u),.048)
    },28,28)
    seam(head,steel,t=>skull(S(.73+.54*t),-.95+.59*t,.062),.019)
    seam(head,black,t=>skull(S(1.065+.15*t),-.18+.6*t,.058),.024)
    for(let i=0;i<7;i++)seam(head,steel,t=>skull(S(2.14+t*.45),.085-i*.064,.024),.015)
    // Ear drive with recessed bearing, knurled rim and split LED ring.
    const ear=joint(head,S(.81),.007,-.065)
    if(side<0)ear.rotation.y=pi
    for(const [radius,x,m] of [[.47,0,carbon],[.412,.06,steel],[.381,.078,black],[.339,.1,graphite],[.272,.125,steel],[.242,.15,carbon],[.187,.164,obsidian]]){
      cylinder(ear,m,radius,.065,x,0,0,pi/2)
    }
    arc(ear,black,.16,.31,.023)
    for(let i=0;i<3;i++){
      const a=tau*i/3
      arc(ear,plasma,.186,.314,.014,a+.08,a+1.72)
      arc(ear,chrome,.098,.428,.013,a+.41,a+1.82)
      cylinder(ear,chrome,.027,.018,.176,.31*cos(a+1.91),.31*sin(a+1.91),pi/2,6)
    }
    for(let i=0;i<28;i++)arc(ear,steel,.19,.222,.011,i*tau/28,i*tau/28+.11)
    emblem(ear,plasma,.28,.204,0,0,pi/2)
    flare(ear,v(.213,.16,.238),.45,.45,.66)

    for(let i=0;i<4;i++){
      tube(head,i===2?chrome:carbon,[v(S(.61),-.115,-.29-i*.1),v(S(.58),-.49,-.24-i*.112),v(S(.43),-.71,-.22-i*.115),v(S(.26),-.89,-.18-i*.09),v(S(.17),-1.12,-.12-i*.063)],.04)
    }
  }
  seam(head,graphite,t=>skull((t-.5)*1.28,-1.084+.14*abs(2*t-1),.07),.038)
  for(let i=0;i<3;i++)seam(head,steel,t=>skull((t-.5)*.27,-.92-i*.049,.04),.009)
}


function body(torso){
  const chest=loft([
    [-3.8,1.22,.86,-.68],[-2.68,1.47,1.02,-.86],[-1.86,1.83,1.18,-1],
    [-1.28,1.92,1.02,-1.04],[-.87,1.7,.85,-.98],[-.64,1.36,.71,-.87],
    [-.37,.74,.54,-.65],[-.32,.57,.44,-.58]
  ])
  surface(torso,carbon,(u,t)=>chest(tau*u,-3.8+3.48*t),80,38)
  for(let i=0;i<11;i++) {
    cylinder(torso,i%3===1?steel:carbon,.406+.034*cos(i*2.8),.098,0,-.38+i*.105,-.09)
  }
  for(const s of [-1,1]){
    const S=a=>a*s
    for(let i=0;i<9;i++){
      const z=.33-i*.114,x=S(.21+.21*sin(i*pi/8))
      tube(torso,[carbon,obsidian,steel][i%3],[v(x,.81,z),v(x*1.13,.21,z+.06),v(x*1.18,-.16,z+.026),v(x*1.65,-.52,z)],.048)
    }
    // Gorget and collar.
    const collar=(u,t)=>chest(S(u*3.14),-.88+.41*t+.205*sin(u*pi),.079)
    surface(torso,graphite,collar,48,10)
    seam(torso,steel,t=>collar(t,1),.021)
    seam(torso,graphite,t=>collar(t,0),.018)
    seam(torso,cobalt,t=>collar(.05+.4*t,.26),.024)
    const plate=(u,t,d=0)=>{
      const a=.029+.074*t+u*(1.13-.25*t)
      const y=-2.55+.19*u+.255*sin(u*pi)+t*(1.53-.18*u)
      return chest(S(a),y,.084+.18*sin(u*pi)*sin(t*pi)+d)
    }
    surface(torso,obsidian,(u,t)=>plate(u,t),42,26)
    for(const edge of [t=>plate(0,t),t=>plate(t,1),t=>plate(t,0),t=>plate(1,t)])seam(torso,steel,edge,.019)
    seam(torso,black,t=>plate(.72+.12*t,t,.01),.024)
    seam(torso,plasma,t=>plate(.05+.36*t,.945,.024),.014)
    seam(torso,steel,t=>plate(.05+.36*t,.89,.024),.009)
    for(let i=0;i<4;i++)seam(torso,carbon,t=>plate(.523+.036*i+.016*t,.87+.095*t,.012),.013)
    seam(torso,steel,t=>plate(.19+.4*t,.14+.33*t,.012),.01)
    for(let i=0;i<5;i++){
      seam(torso,graphite,t=>chest(S(.08+t*.84),-2.63-i*.125+.32*t,.04),.056)
    }
    const arm=joint(torso,S(1.79),-1.37,-.13)
    if(s<0)arm.rotation.y=pi
    arm.rotation.z=.14
    oval(arm,carbon,0,-.8,0,.62,1.62,.71)
    for(let i=0;i<5;i++)cylinder(arm,i===1?steel:obsidian,.715-i*.014,.12,0,-.73-i*.15,0)
    const pad=loft([[-.94,.48,.58,-.55],[-.64,.695,.78,-.72],[-.16,.79,.9,-.89],[.28,.755,.85,-.85],[.56,.63,.69,-.67],[.79,.38,.42,-.41],[.88,0,0,0]])
    surface(arm,graphite,(u,t)=>pad(u*tau,-.94+t*1.82),80,36)
    const shell=(u,t,d=0)=>{
      const a=.08+u*2.98
      const base=-.012-.58*pow(sin(u*pi),.75)
      return pad(a,base+(.77-base)*t,.027+d)
    }
    surface(arm,obsidian,(u,t)=>shell(u,t),52,36)
    seam(arm,carbon,t=>shell(t,0),.034)
    seam(arm,plasma,t=>shell(.02+.96*t,.012,.038),.027)
    seam(arm,white,t=>shell(.034+.933*t,.012,.062),.008)
    seam(arm,cobalt,t=>shell(.03+.94*t,.046,.012),.013)
    seam(arm,steel,t=>shell(t,1),.018)
    seam(arm,steel,t=>shell(.19+.62*t,.54+.055*sin(t*pi)),.011)
    for(let i=0;i<6;i++)seam(arm,black,t=>shell(.31+.023*i,.47+.09*t,.01),.022)
    flare(arm,shell(.235,.015,.07),.5,.5,.82)
    for(let i=0;i<5;i++){
      const a=.18+.036*i
      seam(arm,plasma,t=>shell(a,.176+t*.073,.016),.012)
    }
    const pivot=joint(arm,.805,-.07,0)
    for(const [r,x,m] of [[.29,-.01,black],[.248,.02,steel],[.225,.031,carbon],[.172,.05,obsidian]]){
      cylinder(pivot,m,r,.04,x,0,0,pi/2)
    }
    arc(pivot,plasma,.068,.191,.014,.38,5.1)
    emblem(pivot,plasma,.246,.075,0,0,pi/2)
  }
  const core=joint(torso,0,-1.52,1.21)
  core.rotation.x=-.22
  emblem(core,black,.64,0,0,.055)
  emblem(core,plasma,.54,0,0,.07)
  emblem(core,white,.42,0,0,.076)
  flare(core,v(0,0,.11),.92,.86,.45)
}

// Reduce the draw calls for rigid groups without joining the two moving parts.
function batch(root){
  root.updateWorldMatrix(true,true)
  const inverse=root.matrixWorld.clone().invert()
  const batches=new Map(), meshes=[]
  root.traverse(obj=>{
    if(!obj.isMesh)return
    const g=obj.geometry
    g.applyMatrix4(new T.Matrix4().multiplyMatrices(inverse,obj.matrixWorld))
    g.deleteAttribute('uv')
    if(!batches.has(obj.material))batches.set(obj.material,[])
    batches.get(obj.material).push(g)
    meshes.push(obj)
  })
  for(const obj of meshes)obj.removeFromParent()
  for(const [material,shapes] of batches){
    mesh(root,mergeGeometries(shapes),material)
    for(const geo of shapes)geo.dispose()
  }
}


function mount(canvas) {
  const stage=canvas.parentElement
  const hero=canvas.closest('.hero')
  const reduce=matchMedia('(prefers-reduced-motion: reduce)')
  const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'})
  const scene=new T.Scene()
  const camera=new T.PerspectiveCamera(29,1,.1,40)
  camera.position.set(0,.03,10.82)
  const torso=joint(scene),head=joint(scene)
  body(torso)
  helmet(head)
  batch(torso)
  batch(head)
  const frameInterval=matchMedia('(pointer:coarse)').matches ? 31 : 15
  let visible=false,frame,last=0,time=0,mouseX=0,mouseY=0,yaw=0,pitch=0
  function draw(now){
    frame=requestAnimationFrame(draw)
    if(now-last<frameInterval)return
    const dt=Math.min(.09,(now-last)/1000)
    last=now
    time+=dt
    const follow=1-Math.exp(-dt*4)
    yaw+=(mouseX-yaw)*follow
    pitch+=(mouseY-pitch)*follow
    const breath=sin(time*1.34)
    const turn=sin(time*.69)
    // Start in profile. Lift the visor and settle into the idle pose.
    const wake=1-T.MathUtils.smootherstep(time,.48,2.6)
    torso.rotation.y=-.86+turn*.093+yaw*.16-wake*.1
    torso.position.y=breath*.026-.14
    torso.rotation.x=-.02+breath*.009
    head.position.set(-.142,1.045+breath*.04,.125)
    head.rotation.set(.116+.047*cos(time*1.06)+pitch*.185+.146*wake,-.94+turn*.245+yaw*.51-.29*wake,.038*sin(time*.9),'YXZ')
    plasma.color.setRGB(.012,.26+.085*sin(time*2.15),1)
    renderer.render(scene,camera)
    if(!stage.classList.contains('live'))stage.classList.add('live')
  }
  function update(){
    cancelAnimationFrame(frame)
    if(reduce.matches && stage.classList.contains('live'))stage.classList.remove('live')
    if(!visible || reduce.matches || document.hidden || !stage.classList.contains('active'))return
    if(!document.querySelector('dialog[open]') && !renderer.getContext().isContextLost()){
      frame=requestAnimationFrame(draw)
    }
  }
  function resize(){
    const w=canvas.clientWidth
    if(!w)return
    const px=Math.min(1280,Math.round(w*Math.min(2,Math.max(1.35,devicePixelRatio))))
    renderer.setSize(px,px,false)
    update()
  }
  hero.addEventListener('pointermove',e=>{
    if(e.pointerType==='touch')return
    const rect=hero.getBoundingClientRect()
    mouseX=(e.clientX-rect.left)/rect.width*2-1
    mouseY=(e.clientY-rect.top)/rect.height*2-1
  })
  hero.addEventListener('pointerleave',()=>mouseX=mouseY=0)
  new ResizeObserver(resize).observe(canvas)
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;update()}).observe(stage)
  const state=new MutationObserver(update)
  state.observe(stage,{attributes:true,attributeFilter:['class']})
  for(const d of document.querySelectorAll('dialog'))state.observe(d,{attributes:true,attributeFilter:['open']})
  reduce.addEventListener('change',update)
  document.addEventListener('visibilitychange',update)
  canvas.addEventListener('webglcontextlost',()=>{stage.classList.remove('live');update()})
  canvas.addEventListener('webglcontextrestored',update)
  resize()
}
try { mount(document.querySelector('#sentinel')) }
catch(error) { console.warn('Using the static Xen64 portrait.',error) }
