import { useRef, useState } from 'react'
import { Bolt, Disz } from './BoltAblak'
import { alap, katalogus, megjelenes } from './bolt'
import { Link } from 'react-router-dom'
import { zseton } from './kaszino/szabalyok'
import { usePenztarca } from './kaszino/usePenztarca'
import { oldalak } from './oldalak'
import Thunder from './Thunder'
import './Fooldal.css'

const Fooldal = () => {
  const penz = usePenztarca()
  const { allapot, hiba, ideiglenes, beolvas } = penz
  const s = allapot?.szemelyes ?? alap
  const ablak = useRef<HTMLDialogElement>(null)
  const ecset = useRef<HTMLButtonElement>(null)
  const [targy, setTargy] = useState('')
  const [helyHiba, setHelyHiba] = useState('')
  const huzott = useRef('')
  function befejez() {
    setTargy('')
    setHelyHiba('')
    ecset.current?.focus()
  }
  async function helyez(i: number) {
    if (!targy || s.helyek[i]) return
    const uj = await penz.vegrehajt({
      tipus: 'bolt',
      akcio: 'hely',
      id: targy,
      hely: i,
    })
    if (uj?.szemelyes?.helyek[i] === targy) befejez()
    else setHelyHiba('A lerakás nem sikerült. Próbáld újra egy szabad helyen.')
  }

  return (
    <main
      className="fooldal"
      data-vilag={s.tema}
      data-hatter={s.hatter}
      style={megjelenes(s.tema === 'alap' ? s.hatter : s.tema, s)}
    >
      <div className="fooldal-eszkozok">
        <button
          ref={ecset}
          className="ecset"
          aria-label="Testreszabás"
          aria-haspopup="dialog"
          onClick={() => {
            setTargy('')
            ablak.current?.showModal()
          }}
        >
          <span className="testreszabas-ecset" />
        </button>
        <Bolt
          ablak={ablak}
          penz={penz}
          lerak={(id) => {
            ablak.current?.close()
            setTargy(id)
            setHelyHiba('')
            requestAnimationFrame(() =>
              document
                .querySelector<HTMLButtonElement>(
                  '.diszhely button:not(:disabled)',
                )
                ?.focus(),
            )
          }}
        />{' '}
        <div className="fooldal-penztarca">
          <div className="fooldal-egyenleg">
            <span className="fooldal-zseton-ikon" aria-hidden="true" />
            <span>
              {allapot
                ? `${zseton(allapot.egyenleg)} zseton`
                : hiba
                  ? 'Egyenleg nem elérhető'
                  : 'Egyenleg betöltése…'}
            </span>
            <details className="fooldal-zseton-sugo">
              <summary aria-label="Információ a zsetonokról">i</summary>
              <div className="fooldal-zseton-sugo-panel">
                <h2>Mire jók a zsetonok?</h2>
                <p>
                  A zseton az oldal virtuális fizetőeszköze. A kaszinóban
                  tétként használhatod, és nyereményként visszakerülhet a közös
                  egyenlegedre. Ha elfogy, a takarítórészlegen sepréssel
                  kereshetsz újra.
                </p>
                <p>
                  Az ecsetgombbal háttereket, díszeket és teljes témákat
                  vásárolhatsz a főoldalhoz.
                </p>
              </div>
            </details>
          </div>
          {hiba ? (
            <button
              type="button"
              className="fooldal-penztarca-ujra"
              onClick={beolvas}
            >
              Újrapróbálás
            </button>
          ) : (
            ideiglenes && <small role="status">Ideiglenes egyenleg</small>
          )}
        </div>
      </div>
      {targy && (
        <div
          className="lerakas"
          onKeyDown={(e) => {
            if (e.key === 'Escape') befejez()
          }}
        >
          <span
            draggable
            onDragStart={(e) => {
              huzott.current = targy
              e.dataTransfer.setData('text/plain', targy)
            }}
            onDragEnd={() => {
              huzott.current = ''
            }}
          >
            <Disz id={targy} />
          </span>
          <strong>{katalogus.find((t) => t.id === targy)?.nev}</strong> Válassz
          szabad helyet, vagy húzd oda a díszt.{' '}
          <button onClick={befejez}>Mégse</button>
          {helyHiba && <p role="alert">{helyHiba}</p>}
        </div>
      )}
      <div
        className="berendezes"
        data-polc={!!targy || s.helyek.some(Boolean)}
        onKeyDown={(e) => {
          if (targy && e.key === 'Escape') befejez()
        }}
      >
        {s.helyek.map((id, i) => (
          <div
            className="diszhely"
            key={i}
            style={{ gridArea: 'h' + i }}
            onDragOver={(e) => {
              if (huzott.current === targy && targy && !id) e.preventDefault()
            }}
            onDrop={(e) => {
              e.preventDefault()
              if (huzott.current === targy && targy) void helyez(i)
            }}
          >
            {id ? (
              <Disz id={id} />
            ) : (
              targy && (
                <button
                  disabled={penz.folyamatban}
                  aria-label={i + 1 + '. szabad hely'}
                  onClick={() => void helyez(i)}
                >
                  ＋
                </button>
              )
            )}
          </div>
        ))}{' '}
        <header className="fooldal-fejlec">
          <h1 className="logo">
            <span>KEVE</span>
            <Thunder />
            <span>VILÁGA</span>
          </h1>
          <p className="alcim">
            Nézzél szét, van és lesz itt mindenféle jóság.
          </p>
        </header>
        <ul className="kartyak">
          {oldalak.map((o) => (
            <li key={o.id}>
              {o.utvonal ? (
                <Link to={o.utvonal} className="kartya" aria-label={o.cim}>
                  {o.banner}
                </Link>
              ) : (
                <div className="kartya kartya-inaktiv">{o.banner}</div>
              )}
            </li>
          ))}
        </ul>
      </div>
      <footer className="fooldal-lab">Készítette: Kocsis Király Keve</footer>
    </main>
  )
}
export default Fooldal
