import type { CSSProperties } from 'react'
import hatterKep from './assets/roplabda-hatter.png'
import labdaKep from './assets/roplabda-labda.png'
import kaszinoKapu from './assets/kaszino/kapu.webp'
import './Bannerek.css'

export const KaszinoBanner = () => (
  <div className="banner kaszino-banner">
    <img src={kaszinoKapu} alt="" draggable={false} />
    <span>Kaszinó</span>
  </div>
)

// A strandröplabda kártya: pixel art háttér + külön animált labda.
// Egérrel fölé állva a labda átrepül a háló fölött.
export const RoplabdaBanner = () => (
  <div className="banner roplabda-banner">
    <img className="roplabda-hatter" src={hatterKep} alt="" draggable={false} />
    <span className="roplabda-cim">STRANDRÖPI</span>
    <span className="roplabda-labda-x">
      <span className="roplabda-labda-y">
        <img src={labdaKep} alt="" draggable={false} />
      </span>
    </span>
  </div>
)

export const RolamBanner = () => (
  <div className="banner rolam-banner">
    <span className="rolam-integetes" aria-hidden="true">
      👋
    </span>
    <span className="rolam-cim">Rólam</span>
  </div>
)

type HamarosanProps = {
  cim: string
  hatter: string
  szin: string
  diszek: string[]
  betu?: 'kezirasos' | 'normal'
  sotet?: boolean
}

// Helykitöltő kártya azokhoz az oldalakhoz, amik még nem készültek el.
export const HamarosanBanner = ({ cim, hatter, szin, diszek, betu = 'normal', sotet }: HamarosanProps) => (
  <div
    className={`banner hamarosan-banner betu-${betu}${sotet ? ' sotet' : ''}`}
    style={{ background: hatter, color: szin } as CSSProperties}
  >
    {diszek.map((d, i) => (
      <span key={i} className={`disz disz-${i}`} aria-hidden="true">
        {d}
      </span>
    ))}
    <span className="hamarosan-cim">{cim}</span>
    <span className="hamarosan-cimke">Hamarosan</span>
  </div>
)
