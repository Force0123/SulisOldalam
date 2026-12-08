import { alap, boltiModositas } from '../bolt'
import type { BoltMuvelet, Szemelyes } from '../bolt'
import { blackjack, crashIdotartam, crashSzoro, jelek, kezertek, nyerogepSor, rulettSzoro, ujPakli, veletlenEgesz } from './szabalyok'
import type { Jatek, Lap, RulettTet, Tet } from './szabalyok'

type AlapKor = { id: string; tet: number; indult: number }
type RulettKor = AlapKor & { jatek: 'rulett'; hatarido: number; szam: number; tipp: RulettTet }
type BlackjackKor = AlapKor & { jatek: 'blackjack'; pakli: Lap[]; jatekos: Lap[]; oszto: Lap[] }
type NyerogepKor = AlapKor & { jatek: 'nyerogep'; hatarido: number; dobok: number[][] }
type CrashKor = AlapKor & { jatek: 'crash'; hatarido: number; cel?: number }
export type Kor = RulettKor | BlackjackKor | NyerogepKor | CrashKor
export type Eredmeny = { kor: Kor; jovairas: number; uzenet: string; szoro?: number }

export type Allapot = {
  szemelyes?: Szemelyes
  repulesek?: { id: string; szoro: number; jovairas: number }[]
  verzio: number
  egyenleg: number
  aktiv: Kor | null
  eredmenyek: Partial<Record<Jatek, Eredmeny>>
}

type Inditas = { tipus: 'inditas' } & (
  { jatek: 'rulett'; tipp: RulettTet; tet: Tet } | { jatek: 'blackjack'; tet: number } | { jatek: 'nyerogep'; tet: Tet } | { jatek: 'crash'; tet: Tet; cel?: number }
)

type Dontes = { tipus: 'lap' | 'megall' | 'dupla' | 'begyujt'; id: string }
export type Muvelet = BoltMuvelet | Inditas | Dontes | { tipus: 'ujrakezd' } | { tipus: 'sepres' } | { tipus: 'roplabda'; esemeny: RoplabdaEsemeny }

// A Strandröplabdában a saját csapatod pontjaiért járó zseton (egyenlegegységben, 100 = 1 zseton).
export const roplabdaJutalmak = { pont: 1500, leutes: 2000, asz: 2500, blokk: 2500, meccs: 15000 }
export type RoplabdaEsemeny = keyof typeof roplabdaJutalmak
export const roplabdaEsemeny = (e: unknown): e is RoplabdaEsemeny => typeof e === 'string' && Object.hasOwn(roplabdaJutalmak, e)

export const kezdetiAllapot: Allapot = { verzio: 0, egyenleg: 100_000, aktiv: null, eredmenyek: {} }
export const minimumTet = 1000
export const sepresDija = 200

function lezar(allapot: Allapot, kor: Kor, jovairas: number, uzenet: string, szoro?: number): Allapot {
  return {
    ...allapot,
    egyenleg: allapot.egyenleg + jovairas,
    aktiv: null,
    ...(kor.jatek === 'crash' && szoro !== undefined ? {
      repulesek: [{ id: kor.id, szoro, jovairas }, ...(allapot.repulesek ?? [])].slice(0, 8),
    } : {}),
    eredmenyek: { ...allapot.eredmenyek, [kor.jatek]: { kor, jovairas, uzenet, szoro } },
  }
}

export function crashCelIdo(kor: CrashKor) {
  return kor.cel ? kor.indult + Math.ceil(4000 * Math.log2(kor.cel / 100)) : Infinity
}

function elszamolLejart(allapot: Allapot, most: number): Allapot {
  const kor = allapot.aktiv
  if (!kor || kor.jatek === 'blackjack') return allapot
  if (kor.jatek === 'crash' && kor.cel && crashCelIdo(kor) < kor.hatarido && most >= crashCelIdo(kor)) {
    return lezar(allapot, kor, kor.tet * kor.cel, 'Automatikus begyűjtés!', kor.cel)
  }
  if (kor.hatarido > most) return allapot
  if (kor.jatek === 'crash') {
    return lezar(allapot, kor, 0, 'A gép lezuhant.', crashSzoro(kor.hatarido - kor.indult))
  }
  if (kor.jatek === 'rulett') {
    const szoro = rulettSzoro(kor.szam, kor.tipp)
    return lezar(allapot, kor, kor.tet * 100 * szoro, szoro ? 'Nyertél!' : 'Ez a tét most nem nyert.')
  }
  // A teljes tét negyede jut minden vízszintes vonalra.
  const szorokOsszege = kor.dobok.reduce((osszeg, sor) => osszeg + nyerogepSor(sor).szoro, 0)
  return lezar(allapot, kor, kor.tet * 25 * szorokOsszege, szorokOsszege ? 'Fizető nyerővonal!' : 'Nem volt fizető nyerővonal.')
}

function blackjackKifizetes(allapot: Allapot, kor: BlackjackKor, szoro: number, uzenet: string) {
  return lezar(allapot, kor, kor.tet * 100 * szoro, uzenet)
}

function osztoKore(allapot: Allapot, kor: BlackjackKor) {
  const jatekosErtek = kezertek(kor.jatekos)
  if (jatekosErtek > 21) return blackjackKifizetes(allapot, kor, 0, 'Túllépted a 21-et.')
  const oszto = [...kor.oszto]
  const pakli = [...kor.pakli]
  while (kezertek(oszto) < 17) oszto.push(pakli.pop()!)
  const eredmeny = { ...kor, oszto, pakli }
  const osztoErtek = kezertek(oszto)
  if (osztoErtek > 21 || jatekosErtek > osztoErtek) return blackjackKifizetes(allapot, eredmeny, 2, 'Nyertél!')
  if (jatekosErtek === osztoErtek) return blackjackKifizetes(allapot, eredmeny, 1, 'Döntetlen. A tét visszajár.')
  return blackjackKifizetes(allapot, eredmeny, 0, 'Az osztó nyert.')
}

function ujKor(allapot: Allapot, muvelet: Inditas, most: number): Allapot {
  if (!Number.isSafeInteger(muvelet.tet) || muvelet.tet < 10 || muvelet.tet % 10 !== 0) return allapot
  if (allapot.aktiv || allapot.egyenleg < muvelet.tet * 100) return allapot
  const azonosito = crypto.getRandomValues(new Uint32Array(4))
  const alap = { id: Array.from(azonosito, n => n.toString(16).padStart(8, '0')).join(''), tet: muvelet.tet, indult: most }
  const terhelt = { ...allapot, egyenleg: allapot.egyenleg - muvelet.tet * 100 }
  switch (muvelet.jatek) {
    case 'rulett':
      return { ...terhelt, aktiv: { ...alap, jatek: 'rulett', hatarido: most + 5200, szam: veletlenEgesz(0, 37), tipp: muvelet.tipp } }
    case 'nyerogep': {
      const dobok = Array.from({ length: 4 }, () => Array.from({ length: 5 }, () => veletlenEgesz(0, jelek.length)))
      return { ...terhelt, aktiv: { ...alap, jatek: 'nyerogep', hatarido: most + 3600, dobok } }
    }
    case 'crash': {
      if (muvelet.cel !== undefined && (!Number.isInteger(muvelet.cel) || muvelet.cel < 101 || muvelet.cel > 3000)) return allapot
      const ido = crashIdotartam(veletlenEgesz(0, 2 ** 32) / 2 ** 32)
      return elszamolLejart({ ...terhelt, aktiv: { ...alap, jatek: 'crash', cel: muvelet.cel, hatarido: most + ido } }, most)
    }
    case 'blackjack': {
      let pakli = ujPakli()
      if (veletlenEgesz(0, 3) === 0) {
        // A házi változatban a kiosztás előtt választunk erősebb kezdőkezet.
        while (kezertek([pakli[51], pakli[49]]) < 19) pakli = ujPakli()
      }
      const elso = pakli.pop()!
      const masodik = pakli.pop()!
      const kor: BlackjackKor = { ...alap, jatek: 'blackjack', jatekos: [elso, pakli.pop()!], oszto: [masodik, pakli.pop()!], pakli }
      const jatekos = blackjack(kor.jatekos)
      const oszto = blackjack(kor.oszto)
      if (jatekos && oszto) return blackjackKifizetes(terhelt, kor, 1, 'Mindkét kéz blackjack. A tét visszajár.')
      if (jatekos) return blackjackKifizetes(terhelt, kor, 2.5, 'Blackjack!')
      if (oszto) return blackjackKifizetes(terhelt, kor, 0, 'Az osztónak blackjackje van.')
      return { ...terhelt, aktiv: kor }
    }
  }
}

function dontes(allapot: Allapot, muvelet: Dontes, most: number): Allapot {
  const kor = allapot.aktiv
  if (!kor || kor.id !== muvelet.id) return allapot
  if (muvelet.tipus === 'begyujt') {
    if (kor.jatek !== 'crash') return allapot
    const szoro = crashSzoro(most - kor.indult)
    return lezar(allapot, kor, kor.tet * szoro, 'Sikeres begyűjtés!', szoro)
  }
  if (kor.jatek !== 'blackjack') return allapot
  if (muvelet.tipus === 'megall') return osztoKore(allapot, kor)
  const dupla = muvelet.tipus === 'dupla'
  if (dupla && (kor.jatekos.length !== 2 || allapot.egyenleg < kor.tet * 100)) return allapot
  const pakli = [...kor.pakli]
  const jatekos = [...kor.jatekos, pakli.pop()!]
  const uj = { ...kor, pakli, jatekos, tet: dupla ? kor.tet * 2 : kor.tet }
  const terhelt = dupla ? { ...allapot, egyenleg: allapot.egyenleg - kor.tet * 100 } : allapot
  return dupla || kezertek(jatekos) >= 21 ? osztoKore(terhelt, uj) : { ...terhelt, aktiv: uj }
}

export function frissit(elozo: Allapot, most: number, muvelet?: Muvelet, vartVerzio?: number) {
  let allapot = elszamolLejart(elozo, most)
  if (muvelet?.tipus === 'roplabda') {
    // A játék eseményei gyorsan jöhetnek egymás után, ezért nem várunk adott verziót.
    if (roplabdaEsemeny(muvelet.esemeny)) allapot = { ...allapot, egyenleg: allapot.egyenleg + roplabdaJutalmak[muvelet.esemeny] }
  } else if (muvelet && vartVerzio === elozo.verzio) {
    if (muvelet.tipus === 'bolt') {
      const uj = boltiModositas(allapot.szemelyes ?? alap, allapot.egyenleg, muvelet)
      if (uj) allapot = { ...allapot, ...uj }
    } else if (muvelet.tipus === 'inditas') allapot = ujKor(allapot, muvelet, most)
    else if (muvelet.tipus === 'sepres') {
      if (!allapot.aktiv && allapot.egyenleg < minimumTet) {
        allapot = { ...allapot, egyenleg: allapot.egyenleg + sepresDija }
      }
    }
    else if (muvelet.tipus !== 'ujrakezd') allapot = dontes(allapot, muvelet, most)
    else if (!allapot.aktiv && allapot.egyenleg < minimumTet) allapot = { ...kezdetiAllapot, szemelyes: allapot.szemelyes }
  }
  return allapot === elozo ? elozo : { ...allapot, verzio: elozo.verzio + 1 }
}

const nev = 'sulisoldalam-kaszino'
const tarolo = 'penztarca'
let kapcsolat: Promise<IDBDatabase> | undefined

function adatbazis() {
  kapcsolat ??= new Promise<IDBDatabase>((resolve, reject) => {
    const keres = indexedDB.open(nev, 1)
    keres.onupgradeneeded = () => keres.result.createObjectStore(tarolo)
    keres.onsuccess = () => {
      keres.result.onversionchange = () => {
        keres.result.close()
        kapcsolat = undefined
      }
      resolve(keres.result)
    }
    keres.onerror = () => {
      kapcsolat = undefined
      reject(keres.error)
    }
    keres.onblocked = () => reject(new Error('A zsetonadatbázis foglalt.'))
  })
  return kapcsolat
}

async function adatbazisAllapot(muvelet?: Muvelet, vartVerzio?: number) {
  const adat = await adatbazis()
  return new Promise<{ allapot: Allapot; valtozott: boolean }>((resolve, reject) => {
    // Egy readwrite tranzakció olvas, ellenőrzi a kört és ír. A lapok sorban kapják meg a tárolót.
    const tranzakcio = adat.transaction(tarolo, 'readwrite')
    const bolt = tranzakcio.objectStore(tarolo)
    const keres = bolt.get('allapot')
    let allapot: Allapot
    let valtozott = false
    keres.onsuccess = () => {
      const elozo: Allapot = keres.result ?? kezdetiAllapot
      allapot = frissit(elozo, Date.now(), muvelet, vartVerzio)
      valtozott = allapot !== elozo
      if (valtozott) bolt.put(allapot, 'allapot')
    }
    tranzakcio.oncomplete = () => resolve({ allapot, valtozott })
    tranzakcio.onabort = () => reject(tranzakcio.error)
  })
}

const tartalekKulcs = 'sulisoldalam-kaszino-tartalek'
let tartalek = false
let legutobbi = kezdetiAllapot

export async function taroltAllapot(muvelet?: Muvelet, vartVerzio?: number) {
  if (!tartalek) {
    try {
      // Ha már van tartalék mentés, folytassuk ugyanazt a pénztárcát.
      try { tartalek = localStorage.getItem(tartalekKulcs) !== null } catch { /* IndexedDB még elérhető lehet. */ }
      if (!tartalek) {
        const eredmeny = await adatbazisAllapot(muvelet, vartVerzio)
        legutobbi = eredmeny.allapot
        return { ...eredmeny, ideiglenes: false }
      }
    } catch (hiba) {
      if (muvelet?.tipus === 'bolt') throw hiba
      tartalek = true
    }
  }

  const ment = () => {
    let elozo = legutobbi
    try {
      const mentett = localStorage.getItem(tartalekKulcs)
      if (mentett) {
        const allapot: Allapot = JSON.parse(mentett)
        if (allapot.verzio >= elozo.verzio) elozo = allapot
      }
    } catch { /* A megnyitott oldal memóriájában folytatjuk. */ }
    const allapot = frissit(elozo, Date.now(), muvelet, vartVerzio)
    let ideiglenes = false
    try { localStorage.setItem(tartalekKulcs, JSON.stringify(allapot)) } catch (hiba) { if (muvelet?.tipus === 'bolt') throw hiba; ideiglenes = true }
    legutobbi = allapot
    return { allapot, valtozott: allapot !== elozo, ideiglenes }
  }
  if (muvelet?.tipus === 'bolt' && !navigator.locks) throw new Error('A biztonságos mentés nem elérhető.')
  return navigator.locks ? navigator.locks.request(tartalekKulcs, ment) : ment()
}

