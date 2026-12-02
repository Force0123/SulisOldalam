// Strandröplabda pixel art generátor.
// Futtatás: node scripts/pixel-roplabda.mjs
// Kimenet: src/assets/roplabda-hatter.png (240x90) és src/assets/roplabda-labda.png (10x10)
// A képeket a böngésző "image-rendering: pixelated" beállítással nagyítja fel.
import { deflateSync, crc32 } from 'node:zlib'
import { writeFileSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')

// ---------- PNG író ----------
function png(w, h, px) {
  const raw = Buffer.alloc((w * 4 + 1) * h)
  for (let y = 0; y < h; y++) {
    raw[y * (w * 4 + 1)] = 0
    px.copy(raw, y * (w * 4 + 1) + 1, y * w * 4, (y + 1) * w * 4)
  }
  const chunk = (type, data) => {
    const len = Buffer.alloc(4)
    len.writeUInt32BE(data.length)
    const td = Buffer.concat([Buffer.from(type), data])
    const crc = Buffer.alloc(4)
    crc.writeUInt32BE(crc32(td) >>> 0)
    return Buffer.concat([len, td, crc])
  }
  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(w, 0)
  ihdr.writeUInt32BE(h, 4)
  ihdr[8] = 8 // bitmélység
  ihdr[9] = 6 // RGBA
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ])
}

function canvas(w, h) {
  const px = Buffer.alloc(w * h * 4)
  const hex = (c) => [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)]
  const c = {
    w,
    h,
    px,
    set(x, y, col) {
      x = Math.round(x)
      y = Math.round(y)
      if (x < 0 || y < 0 || x >= w || y >= h || !col) return
      const [r, g, b] = hex(col)
      const i = (y * w + x) * 4
      px[i] = r
      px[i + 1] = g
      px[i + 2] = b
      px[i + 3] = 255
    },
    rect(x, y, rw, rh, col) {
      for (let j = 0; j < rh; j++) for (let i = 0; i < rw; i++) c.set(x + i, y + j, col)
    },
    // térkép: minden karakter egy szín a palettából, '.' átlátszó
    sprite(x, y, map, pal, flip = false) {
      const rows = map.trim().split('\n').map((r) => r.trim())
      const mw = Math.max(...rows.map((r) => r.length))
      rows.forEach((row, j) =>
        [...row].forEach((ch, i) => {
          if (ch !== '.' && pal[ch]) c.set(x + (flip ? mw - 1 - i : i), y + j, pal[ch])
        }),
      )
    },
  }
  return c
}

// Determinisztikus "véletlen", hogy minden futás ugyanazt a képet adja
let seed = 7
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)

// ---------- Háttér: naplementés strand ----------
const W = 240
const H = 90
const HORIZONT = 52
const c = canvas(W, H)

// Ég – naplemente sávok, a sávhatárokon sakktábla-ditheringgel
const egSavok = ['#2e1f5e', '#4a2a78', '#6e3390', '#9c3f98', '#c94f8f', '#ec6a7c', '#fb8f6b', '#ffb46a', '#ffd27c']
const savMagassag = HORIZONT / egSavok.length
for (let y = 0; y < HORIZONT; y++) {
  const f = y / savMagassag
  const idx = Math.floor(f)
  const resz = f - idx
  for (let x = 0; x < W; x++) {
    let col = egSavok[idx]
    // a sáv alsó harmadában dithering a következő színnel
    if (resz > 0.72 && idx + 1 < egSavok.length && (x + y) % 2 === 0) col = egSavok[idx + 1]
    c.set(x, y, col)
  }
}

// Csillagok a sötét égen
for (let i = 0; i < 40; i++) {
  const x = Math.floor(rnd() * W)
  const y = Math.floor(rnd() * 14)
  c.set(x, y, rnd() > 0.5 ? '#ffffff' : '#c9b8ff')
}

// Retró nap csíkokkal (alsó fele a horizont mögött)
const NAP_X = 178
const NAP_Y = HORIZONT - 2
const NAP_R = 21
const napSzinek = ['#fff4a8', '#ffe27a', '#ffc85e', '#ffa64d', '#ff8a4a']
for (let y = NAP_Y - NAP_R; y < HORIZONT; y++) {
  for (let x = NAP_X - NAP_R; x <= NAP_X + NAP_R; x++) {
    const d = Math.hypot(x - NAP_X, y - NAP_Y)
    if (d > NAP_R) continue
    const t = (y - (NAP_Y - NAP_R)) / (NAP_R + 2)
    // vízszintes rések a nap alsó részén, lefelé egyre szélesebbek
    const lent = y - (NAP_Y - 8)
    if (lent >= 0 && lent % 5 < 1 + Math.floor(lent / 6)) continue
    c.set(x, y, napSzinek[Math.min(napSzinek.length - 1, Math.floor(t * napSzinek.length))])
  }
}

// Felhők – lapos pixel felhők
function felho(x, y, len) {
  c.rect(x + 3, y, len - 6, 1, '#ffc0a8')
  c.rect(x, y + 1, len, 2, '#f598a0')
  c.rect(x + 2, y + 3, len - 4, 1, '#c96a99')
}
felho(28, 14, 26)
felho(96, 22, 18)
felho(206, 9, 22)
felho(140, 6, 14)

// Madarak
const madar = `
#...#
.#.#.
`
c.sprite(120, 30, madar, { '#': '#3b2350' })
c.sprite(131, 26, madar, { '#': '#3b2350' })
c.sprite(112, 35, `#.#\n.#.`, { '#': '#3b2350' })

// Tenger
const tengerSzinek = ['#3a3f8f', '#33479a', '#2c52a3', '#2760a8', '#2a70ae', '#3185b5']
const TENGER_ALJ = 64
for (let y = HORIZONT; y < TENGER_ALJ; y++) {
  const col = tengerSzinek[Math.min(tengerSzinek.length - 1, Math.floor(((y - HORIZONT) / (TENGER_ALJ - HORIZONT)) * tengerSzinek.length))]
  c.rect(0, y, W, 1, col)
}
// a nap tükröződése a vízen
for (let y = HORIZONT + 1; y < TENGER_ALJ - 1; y++) {
  const szel = Math.max(2, 18 - (y - HORIZONT) * 1.2)
  for (let i = 0; i < 3; i++) {
    const x = NAP_X - szel / 2 + rnd() * szel
    const len = 2 + Math.floor(rnd() * 5)
    if ((y + i) % 2 === 0) c.rect(x, y, len, 1, y < HORIZONT + 4 ? '#ffe27a' : '#ffb46a')
  }
}
// hullámtaréjak
for (let i = 0; i < 26; i++) {
  const x = Math.floor(rnd() * W)
  const y = HORIZONT + 2 + Math.floor(rnd() * (TENGER_ALJ - HORIZONT - 3))
  c.rect(x, y, 3 + Math.floor(rnd() * 4), 1, '#7fb3dc')
}

// Homok
const homokSzinek = ['#f6cf8f', '#f0c07e', '#e9b06e', '#e0a160']
for (let y = TENGER_ALJ; y < H; y++) {
  const col = homokSzinek[Math.min(homokSzinek.length - 1, Math.floor(((y - TENGER_ALJ) / (H - TENGER_ALJ)) * homokSzinek.length))]
  c.rect(0, y, W, 1, col)
}
// hullámzó hab a parton
for (let x = 0; x < W; x++) {
  const hull = Math.round(Math.sin(x / 7) * 1.2 + Math.sin(x / 3.1) * 0.6)
  c.set(x, TENGER_ALJ + hull, '#ffffff')
  if (hull > 0) c.set(x, TENGER_ALJ + hull - 1, '#bfe3f2')
  c.set(x, TENGER_ALJ + hull + 1, '#d9b987')
}
// homokszemcsék
for (let i = 0; i < 260; i++) {
  const x = Math.floor(rnd() * W)
  const y = TENGER_ALJ + 3 + Math.floor(rnd() * (H - TENGER_ALJ - 3))
  c.set(x, y, rnd() > 0.35 ? '#cf8f52' : '#fff0c8')
}

// Pálmafa (bal oldal, sziluett)
const SZILUETT = '#2a1840'
const SZILUETT2 = '#43275e'
// törzs – ívelt
for (let y = 22; y < 82; y++) {
  const x = 18 + Math.round(Math.sin((y - 22) / 22) * 6)
  c.rect(x, y, 4, 1, SZILUETT)
  if (y % 4 === 0) c.set(x + 3, y, SZILUETT2)
}
// levelek
function level(ox, oy, dx, dy, len, lelog) {
  for (let i = 0; i < len; i++) {
    const t = i / len
    const x = ox + dx * i
    const y = oy + dy * i + lelog * t * t * len
    c.set(x, y, SZILUETT)
    c.set(x, y + 1, SZILUETT)
    // lecsüngő levélkék: a tő felé hosszabbak, a vég felé rövidebbek
    if (i > 1) {
      const lelogo = Math.round((1 - t) * 3) + 1
      for (let k = 2; k < 2 + lelogo; k++) c.set(x + (i % 2 ? dx : 0), y + k, k === 1 + lelogo ? SZILUETT2 : SZILUETT)
    }
  }
}
level(20, 22, 1, -0.3, 22, 0.55)
level(20, 22, -1, -0.3, 18, 0.6)
level(20, 21, 0.6, -0.8, 12, 0.9)
level(20, 21, -0.5, -0.9, 10, 1)
level(20, 23, 1, 0.15, 16, 0.5)
level(20, 23, -1, 0.2, 14, 0.55)
c.rect(18, 20, 6, 4, SZILUETT)
// kókuszdiók
c.rect(19, 24, 2, 2, '#5a3a2a')
c.rect(22, 24, 2, 2, '#5a3a2a')

// Napernyő + törölköző (jobb szél)
const ernyo = `
......rrwwrr......
...rrwwwrrrwwwrr..
.rrwwwrrrrrrrwwwr.
rwwwrrrrrrrrrrrwww
`
c.sprite(212, 60, ernyo, { r: '#e8434b', w: '#fff3e0' })
c.rect(220, 64, 1, 18, '#6b4a3a')
c.rect(208, 80, 18, 3, '#3fb5a8')
c.rect(208, 81, 18, 1, '#ffe27a')

// Háló + oszlopok
const HALO_X1 = 108
const HALO_X2 = 132
const HALO_TETO = 50
const TALAJ = 81
c.rect(HALO_X1, HALO_TETO - 2, 2, TALAJ - HALO_TETO + 2, '#4b3352')
c.rect(HALO_X2, HALO_TETO - 2, 2, TALAJ - HALO_TETO + 2, '#4b3352')
for (let y = HALO_TETO + 1; y < HALO_TETO + 11; y++) {
  for (let x = HALO_X1 + 2; x < HALO_X2; x++) {
    if ((x + y) % 3 === 0 || (x - y) % 3 === 0) c.set(x, y, '#2a1840')
  }
}
c.rect(HALO_X1 + 2, HALO_TETO, HALO_X2 - HALO_X1 - 2, 1, '#ffffff')
c.rect(HALO_X1 + 2, HALO_TETO + 11, HALO_X2 - HALO_X1 - 2, 1, '#ffffff')
// árnyék a homokon
c.rect(HALO_X1 + 2, TALAJ + 1, HALO_X2 - HALO_X1 + 8, 1, '#c98a52')

// Játékosok
const pal1 = { h: '#3b2350', s: '#c98458', t: '#e8434b', n: '#2f6bd6', k: '#8a5634' } // bal: piros trikó
const pal2 = { h: '#ffe27a', s: '#8a5634', t: '#2fb6a0', n: '#ffe27a', k: '#5a3a2a' } // jobb: türkiz trikó

// ugró leütő (jobb karja fent ütésre), jobbra néz
const leuto = `
..........s...
.........ss...
....hhh..s....
...hhhhh.s....
...hhsss.s....
....sss.s.....
.....s..s.....
....ttttt.....
...tttttt.....
..s.ttttt.....
.s..ttttt.....
s...tttt......
....tttt......
....nnnn......
....nnnnn.....
...nn...nn....
...ss....ss...
..ss.....s....
..s.......s...
.kk.......kk..
`
// guggoló játékos, alkarral várja a labdát (tükrözve balra néz)
const allo = `
....hhh.......
...hhhhh......
...hssss......
....sss.......
.....s........
....tttt......
...tttttt.....
...tttttss....
...ttttt.ss...
...tttt...ss..
...tttt....s..
...nnnn.......
..nnnnnn......
..nn...nn.....
..ss....ss....
.ss......s....
.s.......s....
.s.......s....
kk......kk....
`
// bal játékos ugrásban – árnyéka lent a homokon
c.sprite(82, 50, leuto, pal1)
c.rect(84, TALAJ + 1, 10, 1, '#c98a52')
// jobb játékos guggol, balra néz
c.sprite(150, TALAJ - 18, allo, pal2, true)
c.rect(150, TALAJ + 1, 11, 1, '#c98a52')

// homokvár a jobb oldalon
c.sprite(186, 77, `
.#.#.
.###.
#####
#####
`, { '#': '#d99a5e' })

const kimenet = join(ROOT, 'src', 'assets')
mkdirSync(kimenet, { recursive: true })
writeFileSync(join(kimenet, 'roplabda-hatter.png'), png(W, H, c.px))

// ---------- Labda (külön sprite, CSS-sel animáljuk) ----------
const labda = canvas(10, 10)
labda.sprite(0, 0, `
...oooo...
..oywwbo..
.oyywwbbo.
oyyywwbbbo
owwwwwwwwo
obbwwyywwo
obbbwyyywo
.obbwyyyo.
..owwyyo..
...oooo...
`, { o: '#2a1840', w: '#ffffff', y: '#ffd23f', b: '#2f6bd6' })
writeFileSync(join(kimenet, 'roplabda-labda.png'), png(10, 10, labda.px))

// előnézet (4x nagyítás) a scratch mappába, ha meg van adva
if (process.argv[2]) {
  const S = 4
  const big = canvas(W * S, H * S)
  for (let y = 0; y < H * S; y++)
    for (let x = 0; x < W * S; x++) {
      const i = (Math.floor(y / S) * W + Math.floor(x / S)) * 4
      c.px.copy(big.px, (y * W * S + x) * 4, i, i + 4)
    }
  writeFileSync(process.argv[2], png(W * S, H * S, big.px))
}
console.log('Kész: src/assets/roplabda-hatter.png, src/assets/roplabda-labda.png')
