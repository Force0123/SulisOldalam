import { Link } from 'react-router-dom'
import { zseton } from './kaszino/szabalyok'
import { usePenztarca } from './kaszino/usePenztarca'
import { oldalak } from './oldalak'
import Thunder from './Thunder'
import './Fooldal.css'

const FooldalEszkozok = () => {
  const { allapot, hiba, ideiglenes, beolvas } = usePenztarca()

  return (
    <div className="fooldal-eszkozok">
      <details className="testreszabas">
        <summary aria-label="Testreszabás">
          <span className="testreszabas-ecset" aria-hidden="true" />
        </summary>
        <div className="testreszabas-panel" />
      </details>
      <div className="fooldal-penztarca">
        <div className="fooldal-egyenleg">
          <span className="fooldal-zseton-ikon" aria-hidden="true" />
          <span>{allapot ? `${zseton(allapot.egyenleg)} zseton` : hiba ? 'Egyenleg nem elérhető' : 'Egyenleg betöltése…'}</span>
          <details className="fooldal-zseton-sugo">
            <summary aria-label="Információ a zsetonokról">i</summary>
            <div className="fooldal-zseton-sugo-panel">
              <h2>Mire jók a zsetonok?</h2>
              <p>A zseton az oldal virtuális fizetőeszköze. A kaszinóban tétként használhatod, és nyereményként visszakerülhet a közös egyenlegedre. Ha elfogy, a takarítórészlegen sepréssel kereshetsz újra.</p>
              <p>Később más játékokban is gyűjthetsz zsetonokat, és az összegyűjtött zsetonokból a weboldal kinézetét szabhatod majd testre.</p>
            </div>
          </details>
        </div>
        {hiba ? (
          <button type="button" className="fooldal-penztarca-ujra" onClick={beolvas}>Újrapróbálás</button>
        ) : ideiglenes && <small role="status">Ideiglenes egyenleg</small>}
      </div>
    </div>
  )
}

const Fooldal = () => (
  <main className="fooldal">
    <FooldalEszkozok />
    <header className="fooldal-fejlec">
      <h1 className="logo">
        <span>KEVE</span>
        <Thunder />
        <span>VILÁGA</span>
      </h1>
      <p className="alcim">Nézzél szét, van és lesz itt mindenféle jóság.</p>
    </header>

    <ul className="kartyak">
      {oldalak.map((o) => (
        <li key={o.id}>
          {o.utvonal ? (
            <Link to={o.utvonal} className="kartya" aria-label={o.cim}>
              {o.banner}
            </Link>
          ) : (
            <div className="kartya kartya-inaktiv">
              {o.banner}
            </div>
          )}
        </li>
      ))}
    </ul>

    <footer className="fooldal-lab">Készítette: Kocsis Király Keve</footer>
  </main>
)

export default Fooldal
