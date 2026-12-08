import dzsungel from './assets/bolt/dzsungel.jpg'
import sark from './assets/bolt/sark.jpg'
import type { CSSProperties } from 'react'
export type Ful = 'Háttér' | 'Kiegészítők' | 'Témák' | 'Effektek'
export const fulek: Ful[] = ['Háttér', 'Kiegészítők', 'Témák', 'Effektek']
type Termek = {
  id: string
  nev: string
  ar: number
  ful: Ful
  minta: string
  tinta?: string
  ikon?: string
}
const hatter = (
  id: string,
  nev: string,
  ar: number,
  minta: string,
  tinta = '#292630',
): Termek => ({ id, nev, ar, minta, tinta, ful: 'Háttér' })
const disz = (id: string, nev: string, ar: number, minta: string): Termek => ({
  id,
  nev,
  ar,
  minta,
  ful: 'Kiegészítők',
})
const effekt = (id: string, nev: string, ar: number, ikon: string, minta: string): Termek => ({
  id,
  nev,
  ar,
  ikon,
  minta,
  ful: 'Effektek',
})
export const katalogus: Termek[] = [
  hatter('feher', 'Eredeti fehér', 0, '#fff'),
  hatter('vaj', 'Vajkrém', 25, '#fff2cd'),
  hatter('menta', 'Mentazöld', 25, '#cef4dc'),
  hatter('levendula', 'Levendula', 25, '#e8dcff'),
  hatter('ej', 'Éjkék', 25, '#162345', '#fff'),
  hatter(
    'barack',
    'Barackos napkelte',
    60,
    'linear-gradient(145deg,#ffeeb7,#ffb49a,#dea2c0)',
  ),
  hatter(
    'alkony',
    'Lila alkony',
    60,
    'linear-gradient(150deg,#372758,#815083,#653b61)',
    '#fff',
  ),
  hatter(
    'fuzet',
    'Kockás füzet',
    120,
    'repeating-linear-gradient(0deg,transparent 0 19px,#abcbd9 19px 20px),repeating-linear-gradient(90deg,#faf9ea 0 19px,#abcbd9 19px 20px)',
  ),
  hatter(
    'padlas',
    'Csillagos padlás',
    150,
    'radial-gradient(circle at 25% 35%,#fff5b4 1px,transparent 2px) 0 0/47px 59px,linear-gradient(150deg,#352544,#152643)',
    '#fff',
  ),
  hatter(
    'hegy',
    'Ködfátyolos hegyek',
    180,
    'linear-gradient(145deg,transparent 55%,#94b9b7 55%,transparent 82%),linear-gradient(215deg,transparent 60%,#a7c7c1 60%,#e0e9df),#dceae9',
  ),
  hatter(
    'pottyos',
    'Pöttyös tejeskávé',
    70,
    'radial-gradient(circle,#c99f7a66 3px,transparent 4px) 0 0/28px 28px,#f6ebdd',
  ),
  hatter(
    'ocean',
    'Óceánmély',
    90,
    'repeating-linear-gradient(100deg,#ffffff0a 0 40px,transparent 40px 110px),linear-gradient(#11598a,#073152 55%,#03182b)',
    '#fff',
  ),
  hatter(
    'szivarvany',
    'Szivárványos pasztell',
    200,
    'linear-gradient(160deg,#ffd6e0,#ffe9c7,#fffbc7,#d6f5d6,#cfe8ff,#e3d6ff)',
  ),
  hatter('png', 'Saját PNG', 6000, '#dfe5ed'),
  disz('kaktusz', 'Cserepes kaktusz', 80, '🌵'),
  disz('monstera', 'Szobai monstera', 140, '🪴'),
  disz('gomba', 'Gombalámpa', 160, '🍄'),
  disz('lava', 'Lávalámpa', 180, '🫧'),
  disz('akvarium', 'Mini akvárium', 240, '🐠'),
  disz('csillag', 'Függő csillagfüzér', 260, '✦ ✧ ✦'),
  disz('beka', 'Apró béka egy kövön', 300, '🐸'),
  disz('hogomb', 'Hógömb', 300, '❄'),
  disz('faklya', 'Lobogó fáklya', 320, '🔥'),
  disz('pingvin', 'Pingvin a jégen', 340, '🐧'),
  disz('macska', 'Alvó cica', 360, '🐈'),
  disz('bolygo', 'Gyűrűs bolygó', 380, '🪐'),
  disz('raketa', 'Mini űrrakéta', 420, '🚀'),
  disz('kakukk', 'Kakukkos óra', 440, '🕰'),
  disz('lada', 'Kincsesláda', 480, '💰'),
  disz('ufo', 'Lebegő UFO', 520, '🛸'),
  disz('tojas', 'Sárkánytojás', 650, '🥚'),
  { id: 'alap', nev: 'Alapmegjelenés', ar: 0, ful: 'Témák', minta: '#fff' },
  {
    id: 'dzsungel',
    nev: 'Dzsungel',
    ar: 1800,
    ful: 'Témák',
    minta: `center / cover url(${dzsungel})`,
    tinta: '#ffefbc',
  },
  {
    id: 'sark',
    nev: 'Északi-sark',
    ar: 1800,
    ful: 'Témák',
    minta: `center / cover url(${sark})`,
    tinta: '#fff',
  },
  {
    id: 'ur',
    nev: 'Világűr',
    ar: 2400,
    ful: 'Témák',
    minta:
      'radial-gradient(ellipse at 18% 28%,#6a2f9a88,transparent 50%),radial-gradient(ellipse at 82% 62%,#1d5fa588,transparent 48%),radial-gradient(ellipse at 55% 8%,#c2337a44,transparent 40%),linear-gradient(#090b22,#05060f)',
    tinta: '#eaf2ff',
  },
  {
    id: 'kozepkor',
    nev: 'Középkori vár',
    ar: 2400,
    ful: 'Témák',
    minta: 'linear-gradient(#1b2547,#3f3567 38%,#8c5a6e 68%,#d98a5c 88%,#efb873)',
    tinta: '#f8e9c4',
  },
  effekt('nincs', 'Nincs effekt', 0, '∅', '#f3f1f5'),
  effekt('hopehely', 'Hóesés', 350, '❄', 'linear-gradient(#bfe3f5,#eaf6fc)'),
  effekt('buborek', 'Buborékok', 400, '○', 'linear-gradient(#8fd3f0,#2d8fc4)'),
  effekt('level', 'Őszi levelek', 450, '🍂', 'linear-gradient(#ffd59a,#e07a3c)'),
  effekt('szentjanos', 'Szentjánosbogarak', 550, '✧', 'linear-gradient(#24363a,#0d1a1c)'),
  effekt('konfetti', 'Konfettieső', 600, '🎉', 'conic-gradient(#ff5d8f,#ffd23f,#3bceac,#5d9bff,#ff5d8f)'),
  effekt('hullocsillag', 'Hullócsillagok', 700, '☄', 'linear-gradient(#141a3c,#3a2d6b)'),
]
export type Szemelyes = {
  sajat: string[]
  hatter: string
  tema: string
  helyek: (string | null)[]
  png?: string
  effekt?: string
}
export const HELYEK = 10
export const alap: Szemelyes = {
  sajat: [],
  hatter: 'feher',
  tema: 'alap',
  helyek: Array(HELYEK).fill(null),
}
// A régi mentésekben még 6 hely volt: kipótoljuk, hogy mindig HELYEK darab legyen.
export function szemelyesNormal(s?: Szemelyes): Szemelyes {
  if (!s) return alap
  if (s.helyek.length === HELYEK) return s
  return {
    ...s,
    helyek: Array.from({ length: HELYEK }, (_, i) => s.helyek[i] ?? null),
  }
}
export type BoltMuvelet = {
  tipus: 'bolt'
  id: string
  akcio: 'vesz' | 'hasznal' | 'hely' | 'eltesz' | 'kep'
  hely?: number
  kep?: string
}
export function boltiModositas(eredeti: Szemelyes, egyenleg: number, m: BoltMuvelet) {
  const s = szemelyesNormal(eredeti)
  const t = katalogus.find((t) => t.id === m.id)
  if (!t) return
  const birtokol = !t.ar || s.sajat.includes(t.id)
  if (m.akcio === 'vesz') {
    if (!birtokol && egyenleg >= t.ar * 100)
      return {
        egyenleg: egyenleg - t.ar * 100,
        szemelyes: { ...s, sajat: [...s.sajat, t.id] },
      }
    return
  }
  if (!birtokol) return
  let uj = s
  if (m.akcio === 'kep' && t.id === 'png')
    uj = {
      ...s,
      png: m.kep,
      hatter: !m.kep && s.hatter === 'png' ? 'feher' : s.hatter,
    }
  if (m.akcio === 'hasznal' && (t.id !== 'png' || s.png)) {
    if (t.ful === 'Háttér') uj = { ...s, hatter: t.id }
    if (t.ful === 'Témák') uj = { ...s, tema: t.id }
    if (t.ful === 'Effektek') uj = { ...s, effekt: t.id }
  }
  if (t.ful === 'Kiegészítők' && (m.akcio === 'hely' || m.akcio === 'eltesz')) {
    const helyek = s.helyek.map((v) => (v === t.id ? null : v))
    if (m.akcio === 'hely') {
      const h = m.hely
      if (
        h === undefined ||
        !Number.isInteger(h) ||
        h < 0 ||
        h >= HELYEK ||
        helyek[h]
      )
        return
      helyek[h] = t.id
    }
    uj = { ...s, helyek }
  }
  if (uj !== eredeti) return { egyenleg, szemelyes: uj }
}
export function megjelenes(id: string, s: Szemelyes): CSSProperties {
  const t = katalogus.find((t) => t.id === id)
  return {
    background:
      id === 'png' && s.png ? `center / cover url("${s.png}")` : t?.minta,
    '--tinta': t?.tinta ?? '#272330',
  } as CSSProperties
}
