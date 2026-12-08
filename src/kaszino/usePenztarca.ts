import { crashCelIdo } from './allapot'
import { useCallback, useEffect, useRef, useState } from 'react'
import { taroltAllapot } from './allapot'
import type { Allapot, Muvelet, RoplabdaEsemeny } from './allapot'

export function usePenztarca() {
  const [allapot, setAllapot] = useState<Allapot>()
  const [hiba, setHiba] = useState(false)
  const [ideiglenes, setIdeiglenes] = useState(false)
  const [folyamatban, setFolyamatban] = useState(false)
  const csatorna = useRef<BroadcastChannel>(null)
  const iras = useRef(false)

  const beolvas = useCallback(async () => {
    try {
      const friss = await taroltAllapot()
      setAllapot((elozo) => elozo && elozo.verzio > friss.allapot.verzio ? elozo : friss.allapot)
      setHiba(false)
      setIdeiglenes(friss.ideiglenes)
      if (friss.valtozott) csatorna.current?.postMessage(friss.allapot.verzio)
    } catch {
      setHiba(true)
    }
  }, [])

  useEffect(() => {
    if ('BroadcastChannel' in window) {
      try {
        csatorna.current = new BroadcastChannel('sulisoldalam-kaszino')
        csatorna.current.onmessage = beolvas
      } catch { /* A frissítés csatorna nélkül is működik. */ }
    }
    const amikorLathato = () => {
      if (!document.hidden) void beolvas()
    }
    const kezdes = window.setTimeout(beolvas, 0)
    const tartalek = window.setInterval(amikorLathato, 2000)
    window.addEventListener('focus', amikorLathato)
    document.addEventListener('visibilitychange', amikorLathato)
    return () => {
      window.clearTimeout(kezdes)
      window.clearInterval(tartalek)
      window.removeEventListener('focus', amikorLathato)
      document.removeEventListener('visibilitychange', amikorLathato)
      csatorna.current?.close()
      csatorna.current = null
    }
  }, [beolvas])

  const kor = allapot?.aktiv
  const hatarido = kor?.jatek === 'crash' ? Math.min(crashCelIdo(kor), kor.hatarido) : kor && kor.jatek !== 'blackjack' ? kor.hatarido : undefined
  useEffect(() => {
    if (hatarido === undefined) return
    const id = window.setTimeout(beolvas, Math.max(0, hatarido - Date.now()) + 5)
    return () => window.clearTimeout(id)
  }, [beolvas, hatarido])

  async function vegrehajt(muvelet: Muvelet) {
    if (!allapot || iras.current) return
    iras.current = true
    setFolyamatban(true)
    try {
      const friss = await taroltAllapot(muvelet, allapot.verzio)
      setAllapot((elozo) => elozo && elozo.verzio > friss.allapot.verzio ? elozo : friss.allapot)
      setHiba(false)
      setIdeiglenes(friss.ideiglenes)
      if (friss.valtozott) csatorna.current?.postMessage(friss.allapot.verzio)
      return friss.allapot
    } catch {
      setHiba(true)
    } finally {
      iras.current = false
      setFolyamatban(false)
    }
  }

  // A röplabda jutalmait sorban írjuk jóvá, a többi művelet zárától függetlenül.
  const jovairasok = useRef<Promise<unknown>>(Promise.resolve())
  const jovair = useCallback((esemeny: RoplabdaEsemeny) => {
    const kovetkezo = jovairasok.current.then(async () => {
      try {
        const friss = await taroltAllapot({ tipus: 'roplabda', esemeny })
        setAllapot((elozo) => elozo && elozo.verzio > friss.allapot.verzio ? elozo : friss.allapot)
        setHiba(false)
        setIdeiglenes(friss.ideiglenes)
        if (friss.valtozott) csatorna.current?.postMessage(friss.allapot.verzio)
        return friss.valtozott
      } catch {
        setHiba(true)
        return false
      }
    })
    jovairasok.current = kovetkezo
    return kovetkezo
  }, [])

  return { allapot, hiba, ideiglenes, folyamatban, vegrehajt, beolvas, jovair }
}

