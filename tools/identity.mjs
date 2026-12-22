import { word,mark } from './mark.mjs'
import sharp from 'sharp'
import {writeFileSync, copyFileSync} from 'node:fs'
const tag = {
T:'M0 0H64V16H41V78H23V16H0Z',
E:'M0 0H58V15H17V31H54V46H17V63H59V78H0Z',
C:'M72 11L60 24C42 7 18 15 18 39C18 63 42 71 61 54L73 65C49 91 0 82 0 39C0 -2 47 -13 72 11Z',
H:'M0 0H17V31H49V0H66V78H49V47H17V78H0Z',
N:'M0 0H16L53 48V0H70V78H54L17 29V78H0Z',
O:'M0 39A41 40 0 1 1 82 39A41 40 0 1 1 0 39 M18 39A23 24 0 1 1 64 39A23 24 0 1 1 18 39',
L:'M0 0H17V62H55V78H0Z',
G:'M72 10L61 23C43 8 18 14 18 39C18 60 37 70 57 59V48H40V33H74V67C49 90 0 81 0 39C0 1 44 -13 72 10Z',
I:'M0 0H17V78H0Z',
S:'M60 8L51 21C38 11 20 12 20 21C20 33 62 26 62 55C62 83 24 87 0 67L10 55C25 67 44 67 44 57C44 44 3 51 3 23C3 -2 37 -9 60 8Z'}
const sub=[...'TECHNOLOGIES'].map((c,i)=>`<path transform="translate(${[520,606,684,778,871,964,1070,1140,1242,1343,1388,1466][i]} 1334)" d="${tag[c]}"/>`).join('')
const chrome = '<defs><linearGradient id="silver" x1="0" y1="0" x2=".15" y2="1"><stop stop-color="#6c7c95"/><stop offset=".28" stop-color="#ffffff"/><stop offset=".48" stop-color="#99a6bd"/><stop offset=".5" stop-color="#424f62"/><stop offset=".73" stop-color="#edf3ff"/><stop offset="1" stop-color="#879bb8"/></linearGradient></defs>'
for(const [key,color] of Object.entries({black:'#000000',white:'#ffffff',blue:'#1659ff',chrome:'url(#silver)'})){
  for(const [name,path,view] of [['logo',word.join(' '),'185 633 1678 783'],['x',mark,'185 633 616 780']]){
    let svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${view}">${key==='chrome'?chrome:''}<g fill="${color}" fill-rule="evenodd"><path d="${path}"/>${name==='logo'?sub:''}</g></svg>`
    const out='brand/logos/'+name+'-'+key
    writeFileSync(out+'.svg',svg)
    await sharp(Buffer.from(svg),{density:216}).resize({width:name==='logo'?3000:1500}).png().toFile(out+'.png')
  }
}
copyFileSync('brand/logos/logo-white.svg','assets/logo.svg')
writeFileSync('assets/favicon.svg',`<svg xmlns="http://www.w3.org/2000/svg" viewBox="43 573 900 900"><rect width="900" height="900" x="43" y="573" fill="#1659ff" rx="125"/><path fill="white" d="${mark}"/></svg>`)
for(const font of ['inter','ibm-plex-mono']){
  for(const w of font==='inter'?[400,500,600,700]:[500])copyFileSync(`node_modules/@fontsource/${font}/files/${font}-latin-${w}-normal.woff2`,`assets/${font}-${w}.woff2`)
  copyFileSync('node_modules/@fontsource/'+font+'/LICENSE','assets/'+font+'-license.txt')
}
for(const key of ['core','kit','studio','wear'])await sharp('brand/renders/'+key+'.png').webp({quality:92}).toFile('assets/'+key+'.webp')

