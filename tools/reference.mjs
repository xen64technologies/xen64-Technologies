import sharp from 'sharp'
import {mark} from './mark.mjs'
await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="900" height="900" viewBox="43 573 900 900"><rect x="43" y="573" width="900" height="900" fill="white"/><path d="${mark}"/></svg>`)).png().toFile('brand/source/x-reference.png')
