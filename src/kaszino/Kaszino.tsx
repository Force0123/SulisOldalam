import kocsi from '../assets/kaszino/takarito.png'
import KaszinoIkon from './KaszinoIkon'
import { useCallback, useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { Link, Outlet, useOutletContext } from 'react-router-dom'
import { minimumTet, sepresDija } from './allapot'
import { kepek } from './kepek'
import { jatekok, zseton } from './szabalyok'
import type { Jatek } from './szabalyok'
import { usePenztarca } from './usePenztarca'
import { JatekPanel } from './JatekPanel'
import './Kaszino.css'

type PenztarcaAllapot = ReturnType<typeof usePenztarca>
type KaszinoAdatok = PenztarcaAllapot & { kapuNyitva: boolean; kaputNyit: () => void }

export default function Kaszino() {
  const penztarca = usePenztarca()
  const [kapuNyitva, setKapuNyitva] = useState(false)

  const kaputNyit = useCallback(() => {
    setKapuNyitva(true)
  }, [])

  return (
    <main className="kaszino">
      <div className="kaszino-keret">
        <nav className="kaszino-nav" aria-label="Kaszinó navigáció">
          <Link to="/"><KaszinoIkon nev="vissza" />Keve világa</Link>
        </nav>
        {penztarca.hiba && (
          <p className="kaszino-uzenet" role="alert">
            A zsetonok mentése jelenleg nem elérhető.{' '}
            <button type="button" onClick={penztarca.beolvas}><KaszinoIkon nev="ujra" />Újrapróbálás</button>
          </p>
        )}
        {penztarca.ideiglenes && <p className="kaszino-uzenet" role="status">A zsetonokat ezen a lapon használhatod. Frissítéskor az egyenleg újraindul.</p>}
        <Outlet context={{ ...penztarca, kapuNyitva, kaputNyit } satisfies KaszinoAdatok} />
        {penztarca.allapot && !penztarca.allapot.aktiv && penztarca.allapot.egyenleg < minimumTet && (
          <p className="kaszino-uzenet kaszino-ujrakezd">
            10 zseton alatt újrakezdhetsz.{' '}
            <button type="button" disabled={penztarca.folyamatban || penztarca.hiba} onClick={() => penztarca.vegrehajt({ tipus: 'ujrakezd' })}>
              <KaszinoIkon nev="ujra" />Újrakezdés 1000 zsetonnal
            </button>
          </p>
        )}
        <p className="kaszino-labjegyzet">Játék virtuális zsetonokkal</p>
      </div>
    </main>
  )
}

export function KaszinoTerem() {
  const { allapot, kapuNyitva, kaputNyit, vegrehajt, folyamatban, hiba } = useOutletContext<KaszinoAdatok>()
  const [animacio, setAnimacio] = useState(false)
  const gomb = useRef<HTMLButtonElement>(null)
  const takarito = useRef<HTMLDialogElement>(null)
  const seperhet = !!allapot && !allapot.aktiv && allapot.egyenleg < minimumTet
  const terem = useRef<HTMLDivElement>(null)
  const fokusztKer = useRef(false)

  useEffect(() => {
    const befejez = () => {
      fokusztKer.current = document.activeElement === gomb.current
      setAnimacio(false)
      kaputNyit()
    }
    if (!animacio) return
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    const valtas = (esemeny: MediaQueryListEvent) => { if (esemeny.matches) befejez() }
    const id = window.setTimeout(befejez, 3000)
    media.addEventListener('change', valtas)
    return () => {
      window.clearTimeout(id)
      media.removeEventListener('change', valtas)
    }
  }, [animacio, kaputNyit])

  useEffect(() => {
    if (!animacio && fokusztKer.current) {
      terem.current?.querySelector('a')?.focus()
      fokusztKer.current = false
    }
  }, [animacio, kapuNyitva])

  return (
    <>
      <h1>Kaszinó</h1>
      <div className="kaszino-jelenet kaszino-terem" ref={terem} style={{ backgroundImage: `url(${kepek.terem})` }}>
        <div className="terem-fenyek" aria-hidden="true">
          {Array.from({ length: 20 }, (_, i) => <i key={i} style={{ left: (i * 43 % 96) + '%', top: (i * 29 % 93) + '%', animationDelay: (-i * 1.37) + 's' }} />)}
        </div>
        <Penztarca egyenleg={allapot?.egyenleg} />
        <div className="kaszino-allomasok" inert={!kapuNyitva}>
          <button type="button" className="takarito-bejarat" aria-label="Takarítórészleg" aria-haspopup="dialog"
            onClick={() => takarito.current?.showModal()}>
            <img className="takarito-kocsi" src={kocsi} alt="" />
          </button>
          {(Object.keys(jatekok) as Jatek[]).map((jatek) => (
            <Link className={`kaszino-allomas allomas-${jatek}`} to={jatek} key={jatek} aria-label={jatekok[jatek].nev}>
              <span className="terem-targy" aria-hidden="true">
                {jatek === 'rulett' && <i className="terem-kerek" />}
                {jatek === 'blackjack' && <i className="osztott-lap">A♦</i>}
                {jatek === 'nyerogep' && [0, 1, 2].map(i => <i className="terem-dob" key={i}><b>7<br/>♦<br/>♣<br/>7</b></i>)}
                {jatek === 'crash' && <i className="terem-gep" style={{ '--crash-kep': `url(${kepek.crash})` } as CSSProperties} />}
              </span>
            </Link>
          ))}
        </div>
        {!kapuNyitva && !animacio && (
          <button type="button" className="kaszino-belepes" style={{ backgroundImage: `url(${kepek.kapu})` }} onClick={() => {
            if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
              fokusztKer.current = true
              kaputNyit()
            } else setAnimacio(true)
          }}><span><KaszinoIkon nev="belepes" />Kattints a belépéshez</span></button>
        )}
        {animacio && (
          <div className="kaszino-kapu" style={{ '--kapu-kep': `url(${kepek.kapu})` } as CSSProperties}>
            <span className="kapuszarny bal" />
            <span className="kapuszarny jobb" />
            <button ref={gomb} type="button" onClick={() => {
              fokusztKer.current = true
              setAnimacio(false)
              kaputNyit()
            }}><KaszinoIkon nev="tovabb" />Kapunyitás átugrása</button>
          </div>
        )}
      </div>
      <dialog ref={takarito} className="takarito-szoba" aria-labelledby="takarito-cim">
        <h2 id="takarito-cim">Takarítórészleg</h2>
        <p>10 zseton alatt sepréssel kereshetsz. Minden söprés {zseton(sepresDija)} zsetont ér.</p>
        <button type="button" className="takarito-padlo" disabled={!seperhet || hiba || folyamatban}
          onClick={() => vegrehajt({ tipus: 'sepres' })}>
          <img src={kocsi} alt="" className="takarito-reszlet" /><i key={allapot?.verzio} className="takarito-por" aria-hidden="true" />
          <span>Seprés</span>
        </button>
        <p role="status">{allapot?.aktiv ? 'Előbb fejezd be a folyamatban lévő kört.' :
          !seperhet && allapot ? 'Van elég zsetonod a játékhoz. ' : ''}
          {allapot && `Egyenleg: ${zseton(allapot.egyenleg)} zseton.`}</p>
        <button type="button" onClick={() => takarito.current?.close()}>Vissza a terembe</button>
      </dialog>
      {allapot?.aktiv && kapuNyitva && (
        <p className="kaszino-uzenet"><Link to={allapot.aktiv.jatek}><KaszinoIkon nev="tovabb" />Folyamatban lévő kör folytatása</Link></p>
      )}
    </>
  )
}

function Penztarca({ egyenleg }: { egyenleg?: number }) {
  return (
    <output className="kaszino-penztarca" aria-label="Zsetonegyenleg">
      <span className="kaszino-erme" aria-hidden="true"><KaszinoIkon nev="erme" /></span>
      {egyenleg === undefined ? '…' : zseton(egyenleg)}
      <span className="kaszino-csak-felolvaso"> zseton</span>
    </output>
  )
}

export function KaszinoJatek({ jatek }: { jatek: Jatek }) {
  const penztarca = useOutletContext<KaszinoAdatok>()

  return (
    <>
      <div className="kaszino-jatek-fejlec">
        <Link to="/kaszino"><KaszinoIkon nev="vissza" />Kaszinóterem</Link>
        <h1>{jatekok[jatek].nev}</h1>
      </div>
      <JatekPanel key={jatek} jatek={jatek} penztarca={penztarca} egyenleg={<Penztarca egyenleg={penztarca.allapot?.egyenleg} />} />
    </>
  )
}
