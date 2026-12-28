import {sculpture} from './sculpture.mjs'
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js'
import {writeFileSync,copyFileSync} from 'node:fs'
import {build} from 'esbuild'
globalThis.FileReader=class {
  async readAsArrayBuffer(blob){
    this.result=await blob.arrayBuffer()
    this.onloadend()
  }
}
for (const full of [true,false]){
 const glb=await new GLTFExporter().parseAsync(sculpture(full),{binary:true})
 const name=(full?'xen64':'x')+'.glb'
 writeFileSync('brand/models/'+name,new Uint8Array(glb))
 copyFileSync('brand/models/'+name,'assets/'+name)
}
copyFileSync('node_modules/three/LICENSE','assets/three-license.txt')
await build({entryPoints:['tools/viewer.mjs'],bundle:true,minify:true,outfile:'assets/viewer.js'})
await build({entryPoints:['tools/sentinel.mjs'],bundle:true,minify:true,outfile:'assets/sentinel.js'})
