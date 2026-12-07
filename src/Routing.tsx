import { BrowserRouter, Link, Outlet, Routes, Route } from 'react-router-dom'
import Fooldal from './Fooldal'
import Bio from './Bio'
import Jatek from './Jatek'
import Kaszino, { KaszinoJatek, KaszinoTerem } from './kaszino/Kaszino'
import './Aloldal.css'

// Minden aloldal tetején egy "vissza a főoldalra" link van.
const Aloldal = () => (
  <div className="aloldal">
    <Link to="/" className="vissza">
      ← Keve világa
    </Link>
    <Outlet />
  </div>
)

const Routing = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Fooldal />} />
        <Route path="/kaszino" element={<Kaszino />}>
          <Route index element={<KaszinoTerem />} />
          <Route path="rulett" element={<KaszinoJatek jatek="rulett" />} />
          <Route path="blackjack" element={<KaszinoJatek jatek="blackjack" />} />
          <Route path="nyerogep" element={<KaszinoJatek jatek="nyerogep" />} />
          <Route path="crash" element={<KaszinoJatek jatek="crash" />} />
        </Route>
        <Route element={<Aloldal />}>
          <Route path="/jatek" element={<Jatek />} />
          <Route path="/Bio" element={<Bio />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
export default Routing
