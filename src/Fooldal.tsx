import { useRef, useState } from 'react'
import { Bolt } from './BoltAblak'
import { katalogus, megjelenes, szemelyesNormal } from './bolt'
import { Disz, JatszoDisz } from './Diszek'
import { Diszlet, Effekt } from './Vilagok'
import { Link } from 'react-router-dom'
import { zseton } from './kaszino/szabalyok'
import { usePenztarca } from './kaszino/usePenztarca'
import { oldalak } from './oldalak'
import Thunder from './Thunder'
import './Fooldal.css'
import './Polc.css'

// A díszhelyek csoportjai: bal és jobb oldali falipolcok, alul egy hosszú polc.
const polcsorok = [
  { nev: 'bal', helyek: [0, 1, 2] },
  { nev: 'jobb', helyek: [3, 4, 5] },
  { nev: 'also', helyek: [6, 7, 8, 9] },
]
const nevek = (id: string) => katalogus.find((t) => t.id === id)?.nev ?? id

const Fooldal = () => {
  const penz = usePenztarca()
  const { allapot, hiba, ideiglenes, beolvas } = penz
  const s = szemelyesNormal(allapot?.szemelyes)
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
      <Diszlet tema={s.tema} />
      <Effekt tipus={s.effekt} />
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
                  '.diszhely > button:not(.disz-gomb):not(:disabled)',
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
                  A zseton az oldal virtuális fizetőeszköze, és sok játékban
                  szerezhetsz belőle: a Strandröplabdában a pontjaidért, a
                  kaszinóban nyereményként, és ha minden kötél szakad, a
                  takarítórészlegen sepréssel is.
                </p>
                <p>
                  A zsetonjaidat itt, a főoldal díszítésére költheted el: az
                  ecsetgombbal háttereket, teljes témákat, effekteket és a
                  polcokra rakható díszeket vásárolhatsz. A díszek élnek:
                  kattints rájuk!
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
          <strong>{nevek(targy)}</strong> Válassz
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
        {polcsorok.map((sor) => (
          <div key={sor.nev} className={'polcsor polcsor-' + sor.nev}>
            {sor.helyek.map((i) => {
              const id = s.helyek[i]
              return (
                <div
                  className="diszhely"
                  key={i}
                  onDragOver={(e) => {
                    if (huzott.current === targy && targy && !id) e.preventDefault()
                  }}
                  onDrop={(e) => {
                    e.preventDefault()
                    if (huzott.current === targy && targy) void helyez(i)
                  }}
                >
                  {id ? (
                    <JatszoDisz id={id} nev={nevek(id)} />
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
                  <span className="polclap" aria-hidden="true" />
                </div>
              )
            })}
            <span className="polclap polclap-hosszu" aria-hidden="true" />
          </div>
        ))}
      </div>
      <footer className="fooldal-lab">Készítette: Kocsis Király Keve</footer>
    </main>
  )
}
export default Fooldal
