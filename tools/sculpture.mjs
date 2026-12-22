import {word} from './mark.mjs'
import {Shape, Path, MeshStandardMaterial, ExtrudeGeometry, Mesh, Group} from 'three'

export function sculpture(full){
  const group = new Group()
  group.name = full ? 'XEN64' : 'X'
  const chrome=new MeshStandardMaterial({name:'Satin chrome',color:0xe0e7f1,metalness:0.95,roughness:0.24})
  const steel=new MeshStandardMaterial({name:'Gunmetal',color:0x354362,metalness:0.93,roughness:0.25})
  const blue=new MeshStandardMaterial({name:'Electric blue',color:0x1659ff,emissive:0x0044ff,emissiveIntensity:1.5})
  for(const [i,d] of word.slice(0,full?5:1).entries()){
    const [shape,...holes] = d.split('M').slice(1).map((s,j)=>{
      const loop=j?new Path():new Shape()
      const nums=s.match(/\d+/g).map(Number)
      for(let k=0;k<nums.length;k+=2)loop[k?'lineTo':'moveTo']((nums[k]-(full?1024:493))/1000,(1023-nums[k+1])/1000)
      loop.closePath()
      return loop
    })
    shape.holes=holes
    const depth=full ? .034 : .055
    const gap=full ? .010 : .014
    for(const [z,h,face,edge,bevel] of [[-depth-gap,depth,chrome,steel,true],[-gap,2*gap,blue,blue,false],[gap,depth,chrome,steel,true]]){
      const geo=new ExtrudeGeometry(shape,{depth:h,bevelEnabled:bevel,bevelThickness:.003,bevelSize:.002,bevelSegments:2})
      const mesh=new Mesh(geo,[face,edge])
      mesh.position.z=z
      mesh.name='XEN64'[i]+(bevel?z>0?' face':' back':' light')
      group.add(mesh)
    }
  }
  return group
}
