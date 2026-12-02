import { Link } from 'react-router-dom'
import labdaKep from './assets/roplabda-labda.png'
import { oldalak } from './oldalak'
import './Fooldal.css'

const Fooldal = () => (
  <main className="fooldal">
    <header className="fooldal-fejlec">
      <h1 className="logo">
        <span>KEVE</span>
        <img className="logo-labda" src={labdaKep} alt="" draggable={false} />
        <span>VILÁGA</span>
      </h1>
      <p className="alcim">játékok és mindenféle érdekesség</p>
    </header>

    <ul className="kartyak">
      {oldalak.map((o) => (
        <li key={o.id}>
          {o.utvonal ? (
            <Link to={o.utvonal} className="kartya" aria-label={o.cim}>
              {o.banner}
            </Link>
          ) : (
            <div className="kartya kartya-hamarosan" aria-label={`${o.cim} – hamarosan`}>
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
