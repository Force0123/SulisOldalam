import { useEffect, useRef, useState } from 'react'
import { roplabdaEsemeny, roplabdaJutalmak } from './kaszino/allapot'
import type { RoplabdaEsemeny } from './kaszino/allapot'
import { zseton } from './kaszino/szabalyok'
import { usePenztarca } from './kaszino/usePenztarca'
import './Jatek.css'

// A Unity WebGL build a public/unity/volleyball mappában van, onnan töltjük be iframe-ben.
// A v= a build tartalmából számolt azonosító (vite.config.ts), hogy a böngésző ne keverje a régit az újjal.
const GAME_URL = `/unity/volleyball/index.html?v=${import.meta.env.VITE_ROPLABDA_VERZIO}`

const esemenyNevek: Record<RoplabdaEsemeny, string> = {
  pont: 'Pont',
  leutes: 'Leütés',
  asz: 'Ász',
  blokk: 'Blokk',
  meccs: 'Meccsgyőzelem',
}

type Jelzes = { id: number; esemeny: RoplabdaEsemeny }
// A játék előtt két tájékoztató jön: előbb a zsetonokról, aztán a betöltésről.
type Lepes = 'zseton' | 'betoltes' | 'jatek'

type TeljesKepernyosElem = HTMLElement & { webkitRequestFullscreen?: () => void }
type TeljesKepernyosDokumentum = Document & { webkitFullscreenElement?: Element | null; webkitExitFullscreen?: () => void }

const Jatek = () => {
  const keretRef = useRef<HTMLDivElement>(null)
  const frameRef = useRef<HTMLIFrameElement>(null)
  const { allapot, hiba, ideiglenes, jovair } = usePenztarca()
  const [lepes, setLepes] = useState<Lepes>('zseton')
  const [jelzesek, setJelzesek] = useState<Jelzes[]>([])
  // Ha a böngésző nem tud valódi teljes képernyőt (pl. iPhone), az oldalt töltjük ki vele.
  const [oldalnyi, setOldalnyi] = useState(false)
  const kovetkezoId = useRef(0)

  useEffect(() => {
    const uzenet = (e: MessageEvent) => {
      // Csak a saját, beágyazott játékunk írhat jóvá zsetont, és csak ismert eseményt.
      if (e.source !== frameRef.current?.contentWindow || e.origin !== window.location.origin) return
      if (e.data?.forras !== 'roplabda' || !roplabdaEsemeny(e.data.esemeny)) return
      const esemeny: RoplabdaEsemeny = e.data.esemeny
      void jovair(esemeny).then((sikerult) => {
        if (!sikerult) return
        const id = kovetkezoId.current++
        setJelzesek((elozo) => [...elozo.slice(-3), { id, esemeny }])
        window.setTimeout(() => setJelzesek((elozo) => elozo.filter((j) => j.id !== id)), 2200)
      })
    }
    window.addEventListener('message', uzenet)
    return () => window.removeEventListener('message', uzenet)
  }, [jovair])

  useEffect(() => {
    if (!oldalnyi) return
    const kilep = (e: KeyboardEvent) => { if (e.key === 'Escape') setOldalnyi(false) }
    window.addEventListener('keydown', kilep)
    document.documentElement.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', kilep)
      document.documentElement.style.overflow = ''
    }
  }, [oldalnyi])

  const jatekFokusz = () => {
    // Teljes képernyő után is a játék kapja a billentyűket.
    window.setTimeout(() => {
      frameRef.current?.focus()
      frameRef.current?.contentDocument?.getElementById('unity-canvas')?.focus()
    }, 100)
  }

  const teljesKepernyo = () => {
    const keret = keretRef.current as TeljesKepernyosElem | null
    const dok = document as TeljesKepernyosDokumentum
    if (!keret) return
    if (oldalnyi) { setOldalnyi(false); return }
    if (document.fullscreenElement || dok.webkitFullscreenElement) {
      if (document.exitFullscreen) void document.exitFullscreen()
      else dok.webkitExitFullscreen?.()
      return
    }
    const tartalek = () => {
      if (document.fullscreenElement || dok.webkitFullscreenElement) return
      setOldalnyi(true)
      jatekFokusz()
    }
    if (keret.requestFullscreen || keret.webkitRequestFullscreen) {
      // Van, ahol a kérés se nem sikerül, se nem hiúsul meg (pl. beágyazott böngészőben),
      // ezért rövid várakozás után az oldalt töltjük ki a játékkal.
      const ora = window.setTimeout(tartalek, 800)
      const kesz = () => { window.clearTimeout(ora); tartalek() }
      if (keret.requestFullscreen) keret.requestFullscreen().then(() => { window.clearTimeout(ora); jatekFokusz() }, kesz)
      else { keret.webkitRequestFullscreen?.(); jatekFokusz() }
    } else {
      setOldalnyi(true)
      jatekFokusz()
    }
  }

  return (
    <section className="jatek">
      <h1>Strandröplabda</h1>

      <div className={`jatek-keret${oldalnyi ? ' jatek-keret-oldalnyi' : ''}`} ref={keretRef}>
        {lepes === 'zseton' && (
          <div className="jatek-bevezeto">
            <div className="jatek-bevezeto-ikon" aria-hidden="true">🪙</div>
            <h2>Ebben a játékban zsetonokat is szerezhetsz!</h2>
            <p>
              A csapatod pontjaiért zseton jár, amit aztán a kaszinóban vagy a
              főoldali boltban költhetsz el.
            </p>
            <button type="button" className="jatek-gomb jatek-gomb-fo" onClick={() => setLepes('betoltes')} autoFocus>
              Tovább
            </button>
          </div>
        )}
        {lepes === 'betoltes' && (
          <div className="jatek-bevezeto">
            <div className="jatek-bevezeto-ikon" aria-hidden="true">⏳</div>
            <h2>Figyelem!</h2>
            <p>
              Ez egy Unityben készült webes játék. Az első betöltés eltarthat
              egy ideig, kérlek, légy türelemmel.
            </p>
            <button type="button" className="jatek-gomb jatek-gomb-fo" onClick={() => setLepes('jatek')} autoFocus>
              Játék indítása
            </button>
          </div>
        )}
        {lepes === 'jatek' && (
          <iframe
            ref={frameRef}
            src={GAME_URL}
            title="Strandröplabda játék"
            allow="fullscreen; autoplay; gamepad"
            allowFullScreen
          />
        )}
        <div className="jatek-jelzesek" role="status" aria-live="polite">
          {jelzesek.map((j) => (
            <div key={j.id} className={`jatek-jelzes${j.esemeny === 'meccs' ? ' jatek-jelzes-nagy' : ''}`}>
              +{zseton(roplabdaJutalmak[j.esemeny])} zseton · {esemenyNevek[j.esemeny]}
            </div>
          ))}
        </div>
        {oldalnyi && (
          <button type="button" className="jatek-kilepes" onClick={() => setOldalnyi(false)} aria-label="Kilépés a teljes képernyőből">
            ✕
          </button>
        )}
      </div>

      <div className="jatek-also">
        <output className="jatek-egyenleg" aria-label="Zsetonegyenleg">
          {hiba ? 'A pénztárca nem érhető el' : allapot ? `${zseton(allapot.egyenleg)} zseton` : '…'}
          {ideiglenes && <small> (ideiglenes)</small>}
        </output>
        <button type="button" className="jatek-gomb" onClick={teljesKepernyo} disabled={lepes !== 'jatek'}>
          Teljes képernyő
        </button>
      </div>
    </section>
  )
}

export default Jatek
