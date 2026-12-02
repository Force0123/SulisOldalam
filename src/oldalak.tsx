import type { ReactNode } from 'react'
import { HamarosanBanner, RolamBanner, RoplabdaBanner } from './Bannerek'

// Az összes fül/oldal listája a főoldalon.
// Új oldal hozzáadása: írj ide egy új elemet. Ha van `utvonal`, a kártya
// kattintható; ha nincs, "Hamarosan" kártyaként jelenik meg.
export type Oldal = {
  id: string
  cim: string
  utvonal?: string
  banner: ReactNode
}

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
    id: 'trandropi',
    cim: 'Trandropi',
    banner: (
      <HamarosanBanner
        cim="Trandropi"
        hatter="linear-gradient(135deg, #e3f6ff 0%, #f3e9ff 100%)"
        szin="#2b2d6e"
        diszek={['✨', '🌀', '⭐', '💫']}
      />
    ),
  },
  {
    id: 'kaszino',
    cim: 'Kaszinó',
    banner: (
      <HamarosanBanner
        cim="Kaszinó"
        hatter="radial-gradient(circle at 50% 40%, #1f7a4d 0%, #0e4a2e 75%)"
        szin="#ffd75e"
        sotet
        diszek={['🎲', '🃏', '🎰', '🪙']}
      />
    ),
  },
  {
    id: 'rolam',
    cim: 'Rólam',
    utvonal: '/Bio',
    banner: <RolamBanner />,
  },
  {
    id: 'titok',
    cim: 'Titkos projekt',
    banner: (
      <HamarosanBanner
        cim="???"
        hatter="repeating-linear-gradient(45deg, #f6f6f6 0 14px, #efefef 14px 28px)"
        szin="#9a9a9a"
        diszek={['🔒', '❓']}
      />
    ),
  },
]
