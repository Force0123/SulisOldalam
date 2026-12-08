import './Bolt.css'
import { useRef, useState } from 'react'
import type { RefObject } from 'react'
import { fulek, katalogus, megjelenes, szemelyesNormal } from './bolt'
import type { BoltMuvelet, Ful } from './bolt'
import { Disz, JatszoDisz } from './Diszek'
import { Diszlet, Effekt } from './Vilagok'
import { usePenztarca } from './kaszino/usePenztarca'
import { zseton } from './kaszino/szabalyok'
type Props = {
  ablak: RefObject<HTMLDialogElement | null>
  penz: ReturnType<typeof usePenztarca>
  lerak: (id: string) => void
}
function PngValaszto({
  ment,
  tilt,
}: {
  ment: (kep: string) => void
  tilt: boolean
}) {
  const [kep, setKep] = useState('')
  const [hiba, setHiba] = useState('')
  const sor = useRef(0)
  async function olvas(file?: File) {
    const id = ++sor.current
    setKep('')
    setHiba('')
    if (!file) return
    try {
      if (file.size > 5_000_000) throw Error()
      const fej = new Uint8Array(await file.slice(0, 24).arrayBuffer())
      const adat = new DataView(fej.buffer)
      if (
        ![137, 80, 78, 71, 13, 10, 26, 10].every((v, i) => fej[i] === v) ||
        adat.getUint32(16) > 4096 ||
        adat.getUint32(20) > 4096
      )
        throw Error()
      const url = await new Promise<string>((ok, nem) => {
        const r = new FileReader()
        r.onload = () => ok(String(r.result))
        r.onerror = nem
        r.readAsDataURL(file)
      })
      const img = new Image()
      img.src = url
      await img.decode()
      if (id === sor.current) setKep(url)
    } catch {
      if (id === sor.current)
        setHiba(
          'Megnyitható PNG-t válassz, legfeljebb 5 MB és 4096 × 4096 képpont méretben.',
        )
    }
  }
  return (
    <div className="pngeditor">
      <label>
        PNG kiválasztása{' '}
        <input
          type="file"
          accept="image/png"
          onChange={(e) => void olvas(e.target.files?.[0])}
        />
      </label>
      {hiba && <p role="alert">{hiba}</p>}
      {kep && (
        <>
          <div className="kivagas">
            {['Asztali', 'Mobil'].map((n) => (
              <figure key={n}>
                <img src={kep} alt={n + ' kivágás'} />
                <figcaption>{n}</figcaption>
              </figure>
            ))}
          </div>
          <button disabled={tilt} onClick={() => ment(kep)}>
            Kép mentése
          </button>
        </>
      )}
    </div>
  )
}
export function Bolt({ ablak, penz, lerak }: Props) {
  const [ful, setFul] = useState<Ful>('Háttér')
  const [id, valaszt] = useState('feher')
  const t = katalogus.find((t) => t.id === id)!
  const s = szemelyesNormal(penz.allapot?.szemelyes)
  const tulaj = !t.ar || s.sajat.includes(id)
  const osszeg = penz.allapot?.egyenleg ?? 0
  const marad = osszeg - t.ar * 100
  const tilt = !penz.allapot || penz.folyamatban || penz.ideiglenes
  const [uzenet, setUzenet] = useState('')
  async function muvel(akcio: BoltMuvelet['akcio'], kep?: string) {
    const friss = await penz.vegrehajt({ tipus: 'bolt', id, akcio, kep })
    if (!friss) {
      setUzenet('A mentés nem sikerült. Próbáld újra.')
      return
    }
    const sajat = szemelyesNormal(friss.szemelyes)
    const siker =
      akcio === 'vesz'
        ? sajat.sajat.includes(id)
        : akcio === 'kep'
          ? sajat.png === kep
          : akcio === 'eltesz'
            ? !sajat.helyek.includes(id)
            : (ful === 'Témák'
                ? sajat.tema
                : ful === 'Effektek'
                  ? (sajat.effekt ?? 'nincs')
                  : sajat.hatter) === id
    setUzenet(
      siker
        ? akcio === 'vesz'
          ? 'A termék a készletedbe került.'
          : 'Mentve.'
        : 'Közben változott a pénztárcád. Ellenőrizd az egyenleget, majd próbáld újra.',
    )
  }
  function valt(f: Ful) {
    setUzenet('')
    setFul(f)
    valaszt(katalogus.find((t) => t.ful === f)!.id)
  }
  const aktiv =
    ful === 'Háttér'
      ? s.hatter === id
      : ful === 'Témák'
        ? s.tema === id
        : ful === 'Effektek'
          ? (s.effekt ?? 'nincs') === id
          : false
  const disz = ful === 'Kiegészítők'
  const effektFul = ful === 'Effektek'
  // Díszeknél és effekteknél a jelenlegi téma előtt mutatjuk a terméket.
  const kornyezet = disz || effektFul
  const vilag = kornyezet ? s.tema : id
  const kint = s.helyek.includes(id)
  const minta = id === 'alap' ? s.hatter : id
  return (
    <dialog ref={ablak} className="boltablak" aria-labelledby="bolt-cim">
      <header>
        <h2 id="bolt-cim">Testreszabás</h2>
        <strong>{penz.allapot ? zseton(osszeg) : '…'} zseton</strong>
        <button aria-label="Bezárás" onClick={() => ablak.current?.close()}>
          ×
        </button>
      </header>
      <div role="tablist" aria-label="Terméktípus">
        {fulek.map((f, i) => (
          <button
            role="tab"
            id={'ful' + i}
            aria-controls="termekpanel"
            aria-selected={f === ful}
            tabIndex={f === ful ? 0 : -1}
            key={f}
            onClick={() => valt(f)}
            onKeyDown={(e) => {
              const j = (
                {
                  ArrowLeft: (i + fulek.length - 1) % fulek.length,
                  ArrowRight: (i + 1) % fulek.length,
                  Home: 0,
                  End: fulek.length - 1,
                } as Record<string, number>
              )[e.key]
              if (j !== undefined) {
                e.preventDefault()
                valt(fulek[j])
                document.getElementById('ful' + j)?.focus()
              }
            }}
          >
            {f}
          </button>
        ))}
      </div>
      <section
        id="termekpanel"
        role="tabpanel"
        aria-labelledby={'ful' + fulek.indexOf(ful)}
      >
        <div className="termeklista">
          {katalogus
            .filter((p) => p.ful === ful)
            .map((p) => (
              <button
                key={p.id}
                aria-pressed={p.id === id}
                onClick={() => {
                  setUzenet('')
                  valaszt(p.id)
                }}
              >
                {disz ? (
                  <Disz id={p.id} />
                ) : (
                  <i aria-hidden="true" style={megjelenes(p.id, s)}>
                    {p.ikon}
                  </i>
                )}
                <span>
                  {p.nev}
                  <small>
                    {!p.ar
                      ? 'Ingyenes'
                      : s.sajat.includes(p.id)
                        ? 'Saját'
                        : p.ar + ' zseton'}
                  </small>
                </span>
              </button>
            ))}
        </div>
        <article>
          <div
            className="bolt-minta"
            data-vilag={vilag}
            style={megjelenes(
              kornyezet ? (s.tema === 'alap' ? s.hatter : s.tema) : minta,
              s,
            )}
          >
            <Diszlet tema={vilag} />
            {effektFul && <Effekt tipus={id} minta />}
            {disz ? (
              <JatszoDisz key={id} id={id} nev={t.nev} />
            ) : (
              <>
                <b className="mintalogo">KEVE ⚡ VILÁGA</b>
                <span className="mintakartya">Strandröplabda</span>
              </>
            )}
          </div>
          {disz && <p className="bolt-tipp">Kattints a díszre, és megmutatja, mit tud!</p>}
          <h3>{t.nev}</h3>
          <p>{t.ar ? t.ar + ' zseton' : 'Ingyenes'}</p>
          {!tulaj ? (
            <>
              <p>
                {marad < 0
                  ? 'Hiányzik ' + zseton(-marad) + ' zseton.'
                  : 'Vásárlás után ' + zseton(marad) + ' zsetonod marad.'}
              </p>
              <button
                disabled={tilt || marad < 0}
                onClick={() => muvel('vesz')}
              >
                Vásárlás
              </button>
            </>
          ) : disz ? (
            <>
              <button
                disabled={tilt || !s.helyek.includes(null)}
                onClick={() => lerak(id)}
              >
                {kint ? 'Áthelyezés' : 'Lerakás'}
              </button>
              {kint && (
                <button disabled={tilt} onClick={() => muvel('eltesz')}>
                  Vissza a készletbe
                </button>
              )}
              {!s.helyek.includes(null) && (
                <p>
                  Minden hely foglalt. Előbb tegyél vissza egy díszt a
                  készletbe.
                </p>
              )}
            </>
          ) : (
            <button
              disabled={tilt || aktiv || (id === 'png' && !s.png)}
              onClick={() => muvel('hasznal')}
            >
              {aktiv
                ? 'Kiválasztva'
                : ful === 'Háttér' && s.tema !== 'alap'
                  ? 'Mentés a téma alá'
                  : 'Használat'}
            </button>
          )}
          {id === 'png' && tulaj && (
            <>
              <PngValaszto tilt={tilt} ment={(kep) => muvel('kep', kep)} />
              {s.png && (
                <button disabled={tilt} onClick={() => muvel('kep')}>
                  Kép törlése
                </button>
              )}
            </>
          )}
          <p role="status">{uzenet}</p>
          {(penz.hiba || penz.ideiglenes) && (
            <p role="alert">
              A tartós mentés nem elérhető.{' '}
              <button onClick={penz.beolvas}>Újrapróbálás</button>
            </p>
          )}
        </article>
      </section>
    </dialog>
  )
}
