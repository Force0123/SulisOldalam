import type { ReactNode } from 'react'
import { HamarosanBanner, KaszinoBanner, RoplabdaBanner } from './Bannerek'

// Az összes fül/oldal listája a főoldalon.
// Új oldal hozzáadása: írj ide egy új elemet. Ha van `utvonal`, a kártya
// kattintható; ha nincs, a kártya csak a bannert jeleníti meg.
export type Oldal = {
  id: string
  cim: string
  utvonal?: string
  banner: ReactNode
}

const titkosBanner = (
  <HamarosanBanner
    cim="???"
    hatter="repeating-linear-gradient(45deg, #f6f6f6 0 14px, #efefef 14px 28px)"
    szin="#9a9a9a"
    diszek={['🔒', '❓']}
  />
)

export const oldalak: Oldal[] = [
  {
    id: 'roplabda',
    cim: 'Strandröplabda',
    utvonal: '/jatek',
    banner: <RoplabdaBanner />,
  },
  {
    id: 'fotoalbum',
    cim: 'Fotóalbum',
    banner: (
      <HamarosanBanner
        cim="Fotóalbum"
        betu="kezirasos"
        hatter="#fbf5e9"
        szin="#3a2e28"
        diszek={['📷', '🌄', '🎞️', '🖼️']}
      />
    ),
  },
  {
    id: 'hamarosan-1',
    cim: 'Titkos projekt',
    banner: titkosBanner,
  },
  {
    id: 'kaszino',
    cim: 'Kaszinó',
    utvonal: '/kaszino',
    banner: <KaszinoBanner />,
  },
  {
    id: 'hamarosan-2',
    cim: 'Titkos projekt',
    banner: titkosBanner,
  },
  {
    id: 'titok',
    cim: 'Titkos projekt',
    banner: titkosBanner,
  },
]
