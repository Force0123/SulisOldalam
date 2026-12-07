import { useEffect, useRef, useState } from 'react'
import type { Eredmeny, Kor } from './allapot'

export function useJatekHang(kor?: Kor, eredmeny?: Eredmeny) {
  const [nemitva, setNemitva] = useState(() => {
    try { return localStorage.getItem('kaszino-nema') === '1' } catch { return false }
  })
  const hang = useRef<AudioContext | null>(null)
  const elozo = useRef<{ id?: string; lapok?: number; lezart?: string } | null>(null)
  function felold(engedelyezett = !nemitva) {
    if (!engedelyezett) return
    try {
      const HangKornyezet = window.AudioContext ?? (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
      if (!HangKornyezet) return
      hang.current ??= new HangKornyezet()
      if (hang.current.state === 'suspended') void hang.current.resume().catch(() => {})
    } catch { /* Hangkimenet nélkül is játszható. */ }
  }
  useEffect(() => {
    const takaras = () => {
      if (document.hidden && hang.current) void hang.current.suspend().catch(() => {})
    }
    document.addEventListener('visibilitychange', takaras)
    return () => {
      document.removeEventListener('visibilitychange', takaras)
      if (hang.current) void hang.current.close().catch(() => {})
      hang.current = null
    }
  }, [])

  const lapok = kor?.jatek === 'blackjack' ? kor.jatekos.length : undefined
  const id = kor?.id
  const jatek = kor?.jatek
  const indult = kor?.indult
  const lezart = eredmeny?.kor.id
  const vegJatek = eredmeny?.kor.jatek
  const jovairas = eredmeny?.jovairas
  useEffect(() => {
    const regi = elozo.current
    elozo.current = { id, lapok, lezart }
    const ctx = hang.current
    if (!regi || !ctx || nemitva || document.hidden) return
    const csomopontok: AudioScheduledSourceNode[] = []
    function hangjegy(kezdet: number, ido: number, hz: number, veg: number, tipus: OscillatorType, ero: number) {
      if (!ctx || kezdet < -.06) return
      const t = ctx.currentTime + Math.max(.005, kezdet)
      const jel = ctx.createOscillator()
      const gain = ctx.createGain()
      jel.type = tipus
      jel.frequency.setValueAtTime(hz, t)
      jel.frequency.exponentialRampToValueAtTime(veg, t + ido)
      gain.gain.setValueAtTime(.0001, t)
      gain.gain.exponentialRampToValueAtTime(ero, t + .008)
      gain.gain.exponentialRampToValueAtTime(.0001, t + ido)
      jel.connect(gain).connect(ctx.destination)
      jel.onended = () => { jel.disconnect(); gain.disconnect() }
      jel.start(t)
      jel.stop(t + ido + .01)
      csomopontok.push(jel)
    }
    function lapSusogas(t: number) {
      if (!ctx) return
      const minta = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * .12), ctx.sampleRate)
      const adatok = minta.getChannelData(0)
      for (let i = 0; i < adatok.length; i++) adatok[i] = (Math.random() * 2 - 1) * (1 - i / adatok.length) ** 3
      const lap = ctx.createBufferSource()
      lap.buffer = minta
      const szuro = ctx.createBiquadFilter()
      szuro.type = 'bandpass'
      szuro.frequency.value = 2100
      const halk = ctx.createGain()
      halk.gain.value = .12
      lap.connect(szuro).connect(halk).connect(ctx.destination)
      lap.onended = () => { lap.disconnect(); szuro.disconnect(); halk.disconnect() }
      lap.start(ctx.currentTime + t)
      csomopontok.push(lap)
    }
    if (id && indult && regi.id !== id) {
      const eltelt = (Date.now() - indult) / 1000
      if (jatek === 'rulett') {
        for (let i = 0; i < 32; i++) hangjegy(i * .067 + i * i * .003 - eltelt,.04,1100-i*14,290,'triangle',.075)
      } else if (jatek === 'nyerogep') {
        hangjegy(0,.35,90,280,'triangle',.06)
        for (let i = 0; i < 5; i++) hangjegy(1.8 + .45 * i - eltelt,.12,330+i*65,160,'triangle',.1)
      } else if (jatek === 'crash') hangjegy(0,1.35,58,185,'sawtooth',.035)
      else for (let i = 0; i < 4; i++) lapSusogas(i * .12)
    } else if (id && lapok !== regi.lapok) lapSusogas(0)
    if (lezart && lezart !== regi.lezart && (regi.id === lezart || Date.now() - (eredmeny?.kor.indult ?? 0) < 1200)) {
      if (vegJatek === 'blackjack') lapSusogas(0)
      if (jovairas) [523,659,784].forEach((hz,i) => hangjegy(.15+i*.095,.22,hz,hz,'sine',.09))
      else if (vegJatek === 'crash') hangjegy(0,.55,240,40,'sawtooth',.06)
      else hangjegy(0,.14,245,140,'triangle',.06)
    }
    return () => { for (const jel of csomopontok) { try { jel.stop() } catch { /* Már leállt. */ } } }
  }, [id, jatek, indult, lapok, lezart, vegJatek, jovairas, eredmeny?.kor.indult, nemitva])

  function valt() {
    const uj = !nemitva
    if (!uj) felold(true)
    else if (hang.current) void hang.current.suspend().catch(() => {})
    setNemitva(uj)
    try { localStorage.setItem('kaszino-nema', uj ? '1' : '0') } catch { /* Helyi beállítás. */ }
  }
  return { felold, valt, nemitva }
}
