import { useEffect, useRef, useState } from 'react'
import labdaKep from './assets/roplabda-labda.png'

const sarkok = [[0.88, 0.12], [0.18, 0.82], [0.82, 0.76], [0.06, 0.22], [0.64, 0.9]]

const Thunder = () => {
  const labda = useRef<HTMLImageElement>(null)
  const repuloLabda = useRef<HTMLImageElement>(null)
  const pattanas = useRef<Animation>(null)
  const repules = useRef<Animation>(null)
  const kattintasok = useRef<number[]>([])
  const [repul, setRepul] = useState(false)

  useEffect(() => {
    const megallit = () => repules.current?.cancel()
    const nezet = window.visualViewport
    window.addEventListener('resize', megallit)
    window.addEventListener('scroll', megallit)
    nezet?.addEventListener('resize', megallit)
    nezet?.addEventListener('scroll', megallit)
    return () => {
      window.removeEventListener('resize', megallit)
      window.removeEventListener('scroll', megallit)
      nezet?.removeEventListener('resize', megallit)
      nezet?.removeEventListener('scroll', megallit)
      if (repules.current) {
        repules.current.onfinish = null
        repules.current.oncancel = null
        repules.current.cancel()
      }
      pattanas.current?.cancel()
    }
  }, [])

  function aktival() {
    const kep = labda.current
    const masolat = repuloLabda.current
    if (!kep || !masolat || repules.current) return

    const most = performance.now()
    kattintasok.current = kattintasok.current.filter(ido => most - ido <= 2000)
    kattintasok.current.push(most)
    const nagyPattanas = kattintasok.current.length === 5
    if (nagyPattanas) kattintasok.current = []
    pattanas.current?.cancel()

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      pattanas.current = kep.animate([
        { filter: 'drop-shadow(0 0 0 #9c45e6)' },
        { filter: `drop-shadow(0 0 ${nagyPattanas ? 11 : 6}px #9c45e6)`, offset: 0.35 },
        { filter: 'drop-shadow(0 0 0 #9c45e6)' },
      ], { duration: nagyPattanas ? 550 : 300 })
      return
    }

    if (!nagyPattanas) {
      pattanas.current = kep.animate([
        { transform: 'translateY(0)', easing: 'ease-out' },
        { transform: 'translateY(-32%)', offset: 0.35, easing: 'ease-in' },
        { transform: 'translateY(0)' },
        { transform: 'translateY(-11%)', offset: 0.8 },
        { transform: 'translateY(0)' },
      ], { duration: 440 })
      return
    }

    const { left, top, width, height } = kep.getBoundingClientRect()
    const nezet = window.visualViewport
    const szelesseg = nezet?.width ?? document.documentElement.clientWidth
    const magassag = nezet?.height ?? document.documentElement.clientHeight
    const xEltolas = nezet?.offsetLeft ?? 0
    const yEltolas = nezet?.offsetTop ?? 0
    const pontok = sarkok.map(([x, y]) => [
      xEltolas + (szelesseg - width) * x,
      yEltolas + (magassag - height) * y,
    ])
    const kepkockak = [[left, top], ...pontok, [left, top]].map(([x, y]) => ({
      transform: `translate(${x}px, ${y}px)`,
      opacity: 1,
    }))

    masolat.style.width = `${width}px`
    masolat.style.height = `${height}px`
    const animacio = masolat.animate(kepkockak, { duration: 2000, fill: 'both' })
    repules.current = animacio
    setRepul(true)
    const visszaer = () => {
      animacio.onfinish = null
      animacio.oncancel = null
      animacio.cancel()
      repules.current = null
      setRepul(false)
    }
    animacio.onfinish = visszaer
    animacio.oncancel = visszaer
  }

  return (
    <button
      type="button"
      className="thunder"
      aria-label="Thunder"
      onClick={aktival}
      onKeyDown={esemeny => {
        if (esemeny.repeat && (esemeny.key === 'Enter' || esemeny.key === ' ')) esemeny.preventDefault()
      }}
    >
      <img ref={labda} className={repul ? 'thunder-helyorzo' : undefined} src={labdaKep} alt="" draggable={false} />
      <img ref={repuloLabda} className="thunder-repulo" src={labdaKep} alt="" draggable={false} />
    </button>
  )
}

export default Thunder
