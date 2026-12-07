import { useEffect, useRef } from 'react'
import type { Kor } from './allapot'
import { rulettSzamok, rulettSzin } from './szabalyok'

const fordulat = Math.PI * 2
const rekesz = fordulat / rulettSzamok.length
const sugar = 250

function korlap(ctx: CanvasRenderingContext2D, r: number, festek: string | CanvasGradient) {
  ctx.fillStyle = festek
  ctx.beginPath()
  ctx.arc(0, 0, r, 0, fordulat)
  ctx.fill()
}

function fem(ctx: CanvasRenderingContext2D, r: number, szinek: string[]) {
  const feny = ctx.createLinearGradient(-r, -r, r, r)
  szinek.forEach((szin, i) => feny.addColorStop(i / (szinek.length - 1), szin))
  return feny
}

function rotorKep(meret: number) {
  const kep = document.createElement('canvas')
  kep.width = kep.height = meret
  const ctx = kep.getContext('2d')!
  ctx.translate(meret / 2, meret / 2)
  ctx.scale(meret / 500, meret / 500)
  const rez = fem(ctx, 200, ['#69320e', '#f8d294', '#71421e', '#f9dfa6'])
  korlap(ctx, 204, rez)
  rulettSzamok.forEach((szam, i) => {
    ctx.save()
    ctx.rotate(i * rekesz)
    const szin = rulettSzin(szam)
    const festek = szin === 'piros' ? '#a32232' : szin === 'zold' ? '#067654' : '#20212a'
    ctx.beginPath()
    ctx.arc(0, 0, 201, -Math.PI / 2 - rekesz / 2, -Math.PI / 2 + rekesz / 2)
    ctx.arc(0, 0, 141, -Math.PI / 2 + rekesz / 2, -Math.PI / 2 - rekesz / 2, true)
    ctx.closePath()
    ctx.fillStyle = festek
    ctx.fill()
    ctx.strokeStyle = '#c9a06a'
    ctx.lineWidth = 1.4
    ctx.stroke()
    ctx.fillStyle = '#fff5db'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.font = 'bold 19px Georgia'
    ctx.fillText(String(szam), 0, -184)
    ctx.beginPath()
    ctx.arc(0, 0, 169, -Math.PI / 2 - rekesz / 2, -Math.PI / 2 + rekesz / 2)
    ctx.stroke()
    ctx.restore()
  })
  korlap(ctx, 141, rez)
  const fa = ctx.createRadialGradient(-26, -38, 0, 0, 0, 139)
  ;['#d39b5d', '#623018', '#a76537', '#482015', '#a6683d'].forEach((szin, i) => fa.addColorStop(i / 4, szin))
  korlap(ctx, 138, fa)
  for (const r of [128, 124, 81, 77, 42]) {
    ctx.strokeStyle = '#dba66899'
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.arc(0, 0, r, 0, fordulat)
    ctx.stroke()
  }
  for (let i = 0; i < 4; i++) {
    ctx.rotate(Math.PI / 2)
    ctx.fillStyle = rez
    ctx.fillRect(-4, -59, 8, 59)
    ctx.save()
    ctx.translate(0, -58)
    korlap(ctx, 7, rez)
    ctx.restore()
  }
  korlap(ctx, 25, rez)
  korlap(ctx, 15, fem(ctx, 15, ['#fff8c6', '#dfaa63', '#70451f']))
  return kep
}

export default function RulettKerek({ kor, folyik }: { kor?: Extract<Kor, { jatek: 'rulett' }>; folyik: boolean }) {
  const vaszon = useRef<HTMLCanvasElement>(null)
  const indult = kor?.indult ?? 0
  const hatarido = kor?.hatarido ?? 0
  const szam = kor?.szam
  useEffect(() => {
    const canvas = vaszon.current!
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    const index = rulettSzamok.indexOf(szam ?? 0)
    const celSzog = index * rekesz
    let kep: HTMLCanvasElement
    let id = 0

    function rajzol() {
      if (!ctx) return
      const t = folyik ? Math.min(1, Math.max(0, (Date.now() - indult) / (hatarido - indult))) : 1
      const mozgas = !media.matches
      const forgas = mozgas ? (2 * fordulat - celSzog) * (1 - (1 - t) ** 2) : -celSzog
      ctx.setTransform(canvas.width / 500, 0, 0, canvas.height / 500, canvas.width / 2, canvas.height / 2)
      korlap(ctx, sugar, fem(ctx, sugar, ['#260e12', '#b86b33', '#381711', '#94572b', '#240e0b']))
      korlap(ctx, 239, fem(ctx, 239, ['#704724', '#fff1be', '#73451e', '#e3b478']))
      korlap(ctx, 235, fem(ctx, 235, ['#512e25', '#281619', '#925539', '#271316']))
      for (let i = 0; i < 12; i++) {
        ctx.save()
        ctx.rotate(i * fordulat / 12)
        ctx.translate(0, -212)
        ctx.rotate(Math.PI / 4)
        ctx.fillStyle = '#d6ad70'
        ctx.fillRect(-3, -3, 6, 6)
        ctx.restore()
      }
      ctx.save()
      ctx.rotate(forgas)
      ctx.drawImage(kep, -250, -250, 500, 500)
      ctx.restore()
      if (szam !== undefined && (mozgas || t === 1)) {
        const eses = Math.min(1, Math.max(0, (t - .68) / .22))
        const landolas = Math.min(1, Math.max(0, (t - .83) / .17))
        const pattanas = Math.abs(Math.sin(landolas * Math.PI * 3)) * (1 - landolas)
        const palya = 226 + 31 * Math.max(0, 1 - t / .07) - 70 * eses ** 2 * (3 - 2 * eses) + 10 * pattanas
        const kerekszog = forgas + celSzog - Math.PI / 2
        const szog = kerekszog + (6 * fordulat + .65 - celSzog) * (1 - t) ** 1.85 + .09 * pattanas
        const x = Math.cos(szog) * palya
        const y = Math.sin(szog) * palya
        ctx.save()
        ctx.translate(x, y)
        ctx.shadowColor = '#150c0b'
        ctx.shadowBlur = 3 + 5 * pattanas
        ctx.shadowOffsetY = 2 + 5 * pattanas
        const golyo = ctx.createRadialGradient(-2.2, -3, .4, 0, 0, 7)
        golyo.addColorStop(0, '#fff')
        golyo.addColorStop(.48, '#fff6db')
        golyo.addColorStop(1, '#a78c69')
        korlap(ctx, 6.5 + pattanas, golyo)
        ctx.restore()
      }
      if (folyik && t < 1 && mozgas) id = requestAnimationFrame(rajzol)
    }
    function frissit() {
      cancelAnimationFrame(id)
      const meret = Math.max(500, Math.round(canvas.clientWidth * Math.min(devicePixelRatio, 2)))
      canvas.width = canvas.height = meret
      kep = rotorKep(meret)
      rajzol()
    }
    frissit()
    const meretezo = new ResizeObserver(frissit)
    meretezo.observe(canvas)
    media.addEventListener('change', frissit)
    return () => {
      cancelAnimationFrame(id)
      meretezo.disconnect()
      media.removeEventListener('change', frissit)
    }
  }, [indult, hatarido, folyik, szam])
  return <canvas ref={vaszon} className="rulett-kerek" role="img" aria-label={folyik ? 'A rulettgolyó gurul' : szam === undefined ? 'Európai rulettkerék' : `A golyó a ${szam} rekeszben áll`} />
}
