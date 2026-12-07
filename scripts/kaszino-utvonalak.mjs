import { copyFile, mkdir } from 'node:fs/promises'
import { jatekok } from '../src/kaszino/szabalyok.ts'

// Az FTP-n közzétett statikus oldalak közvetlen megnyitásnál is betöltik a React-alkalmazást.
const belepo = new URL('../dist/index.html', import.meta.url)
const terem = new URL('../dist/kaszino/', import.meta.url)
for (const utvonal of [terem, ...Object.keys(jatekok).map((jatek) => new URL(jatek + '/', terem))]) {
  await mkdir(utvonal, { recursive: true })
  await copyFile(belepo, new URL('index.html', utvonal))
}
