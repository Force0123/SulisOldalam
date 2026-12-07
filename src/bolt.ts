import dzsungel from './assets/bolt/dzsungel.jpg'
import sark from './assets/bolt/sark.jpg'
import type { CSSProperties } from 'react'
export type Ful = 'Háttér' | 'Kiegészítők' | 'Témák'
type Termek = {
  id: string
  nev: string
  ar: number
  ful: Ful
  minta: string
  tinta?: string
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
  hatter('png', 'Saját PNG', 6000, '#dfe5ed'),
  disz('kaktusz', 'Cserepes kaktusz', 80, '🌵'),
  disz('monstera', 'Szobai monstera', 140, '🪴'),
  disz('gomba', 'Gombalámpa', 160, '🍄'),
  disz('lava', 'Lávalámpa', 180, '🫧'),
  disz('akvarium', 'Mini akvárium', 240, '🐠'),
  disz('csillag', 'Függő csillagfüzér', 260, '✦ ✧ ✦'),
  disz('beka', 'Apró béka egy kövön', 300, '🐸'),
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
]
export type Szemelyes = {
  sajat: string[]
  hatter: string
  tema: string
  helyek: (string | null)[]
  png?: string
}
export const alap: Szemelyes = {
  sajat: [],
  hatter: 'feher',
  tema: 'alap',
  helyek: Array(6).fill(null),
}
export type BoltMuvelet = {
  tipus: 'bolt'
  id: string
  akcio: 'vesz' | 'hasznal' | 'hely' | 'eltesz' | 'kep'
  hely?: number
  kep?: string
}
export function boltiModositas(s: Szemelyes, egyenleg: number, m: BoltMuvelet) {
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
  }
  if (t.ful === 'Kiegészítők' && (m.akcio === 'hely' || m.akcio === 'eltesz')) {
    const helyek = s.helyek.map((v) => (v === t.id ? null : v))
    if (m.akcio === 'hely') {
      const h = m.hely
      if (
        h === undefined ||
        !Number.isInteger(h) ||
        h < 0 ||
        h >= 6 ||
        helyek[h]
      )
        return
      helyek[h] = t.id
    }
    uj = { ...s, helyek }
  }
  if (uj !== s) return { egyenleg, szemelyes: uj }
}
export function megjelenes(id: string, s: Szemelyes): CSSProperties {
  const t = katalogus.find((t) => t.id === id)
  return {
    background:
      id === 'png' && s.png ? `center / cover url("${s.png}")` : t?.minta,
    '--tinta': t?.tinta ?? '#272330',
  } as CSSProperties
}
