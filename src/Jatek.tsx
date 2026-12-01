import { useRef } from 'react'
import './Jatek.css'

// A Unity WebGL build a public/unity/volleyball mappában van, onnan töltjük be iframe-ben.
const GAME_URL = '/unity/volleyball/index.html'

const Jatek = () => {
  const frameRef = useRef<HTMLIFrameElement>(null)

  const teljesKepernyo = () => {
    frameRef.current?.requestFullscreen?.()
  }

  return (
    <section className="jatek">
      <h1>Strandröplabda</h1>
      <p className="jatek-leiras">
        Unityben készült röplabdajáték, közvetlenül a böngészőben. Az első
        betöltés eltarthat egy kis ideig.
      </p>

      <div className="jatek-keret">
        <iframe
          ref={frameRef}
          src={GAME_URL}
          title="Strandröplabda játék"
          allow="fullscreen; autoplay; gamepad"
          allowFullScreen
        />
      </div>

      <button type="button" className="jatek-gomb" onClick={teljesKepernyo}>
        Teljes képernyő
      </button>
    </section>
  )
}

export default Jatek
