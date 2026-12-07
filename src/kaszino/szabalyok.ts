export const jatekok = {
  rulett: { nev: 'Európai rulett', rovid: 'Rulett', leiras: 'Egy tét számra, színre vagy paritásra.' },
  blackjack: { nev: 'Blackjack', rovid: 'Blackjack', leiras: 'Kerülj közelebb a 21-hez az osztónál.' },
  nyerogep: { nev: 'Nyerőgép', rovid: 'Nyerőgép', leiras: 'Öt dob, négy vízszintes nyerővonal.' },
  crash: { nev: 'Repülős Crash', rovid: 'Crash', leiras: 'Gyűjtsd be a nyereményt a zuhanás előtt.' },
} as const

export type Jatek = keyof typeof jatekok
export const tetek = [10, 20, 50, 100] as const
export type Tet = (typeof tetek)[number]
const formatum = new Intl.NumberFormat('hu-HU', { maximumFractionDigits: 2, useGrouping: 'always' })
export const zseton = (szazad: number) => formatum.format(szazad / 100)

export const rulettSzamok = [0, 32, 15, 19, 4, 21, 2, 25, 17, 34, 6, 27, 13, 36, 11, 30, 8, 23, 10, 5, 24, 16, 33, 1, 20, 14, 31, 9, 22, 18, 29, 7, 28, 12, 35, 3, 26]
export const kulsoTetek = { piros: 'Piros', fekete: 'Fekete', paros: 'Páros', paratlan: 'Páratlan' } as const
export type RulettTet = number | keyof typeof kulsoTetek
const pirosSzamok = new Set([1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36])
export const rulettSzin = (szam: number) => szam === 0 ? 'zold' : pirosSzamok.has(szam) ? 'piros' : 'fekete'

export function rulettSzoro(szam: number, tipp: RulettTet) {
  if (typeof tipp === 'number') return szam === tipp ? 36 : 0
  if (szam === 0) return 0
  if (tipp === 'paros' || tipp === 'paratlan') return (szam % 2 === 0) === (tipp === 'paros') ? 2 : 0
  return rulettSzin(szam) === tipp ? 2 : 0
}

export const szinek = ['♠', '♥', '♣', '♦'] as const
export const ertekek = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'] as const
export type Lap = { szin: (typeof szinek)[number]; ertek: (typeof ertekek)[number] }

export function kezertek(kez: Lap[]) {
  let osszeg = kez.reduce((ertek, lap) => ertek + Math.min(10, ertekek.indexOf(lap.ertek) + 1), 0)
  if (osszeg <= 11 && kez.some((lap) => lap.ertek === 'A')) osszeg += 10
  return osszeg
}

export const blackjack = (kez: Lap[]) => kez.length === 2 && kezertek(kez) === 21

export const jelek = [
  { nev: 'Cseresznye', szoro: 6 },
  { nev: 'Harang', szoro: 8 },
  { nev: 'BAR', szoro: 10 },
  { nev: 'Gyémánt', szoro: 14 },
  { nev: 'Hetes', szoro: 20 },
] as const

export const mintaDobok = [[2, 3, 0, 1, 4], [4, 0, 1, 3, 2], [1, 2, 3, 4, 0], [3, 1, 4, 0, 2]]

export function nyerogepSor(jelekASorban: number[]) {
  const elso = jelekASorban[0]
  const elteres = jelekASorban.findIndex((jel) => jel !== elso)
  const hossz = elteres === -1 ? jelekASorban.length : elteres
  const szoro = hossz >= 3 ? jelek[elso].szoro : hossz === 2 ? 1 : 0
  return { hossz, szoro }
}

const DUPLA_MS = 4000
const MAX_SZORO = 30

export function crashSzoro(eltelt: number) {
  // Századokban tároljuk, hogy a kijelzett szorzóval egyezzen a kifizetés.
  return Math.floor(Math.min(MAX_SZORO, 2 ** (Math.max(0, eltelt) / DUPLA_MS)) * 100)
}

export function crashIdotartam(veletlen: number) {
  const pont = Math.max(1, 0.99 / Math.max(veletlen, Number.EPSILON))
  const repules = Math.log2(Math.min(pont, MAX_SZORO)) * DUPLA_MS
  return Math.ceil(repules + (pont >= MAX_SZORO ? 650 : 0))
}

export function veletlenEgesz(also: number, felso: number) {
  const meret = felso - also
  const hatar = Math.floor(2 ** 32 / meret) * meret
  const minta = new Uint32Array(1)
  do {
    crypto.getRandomValues(minta)
  } while (minta[0] >= hatar)
  return also + minta[0] % meret
}

export function ujPakli() {
  const pakli = szinek.flatMap((szin) => ertekek.map((ertek) => ({ szin, ertek })))
  for (let i = pakli.length - 1; i > 0; i--) {
    const masik = veletlenEgesz(0, i + 1)
    const lap = pakli[i]
    pakli[i] = pakli[masik]
    pakli[masik] = lap
  }
  return pakli
}
