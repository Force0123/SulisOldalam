import { BrowserRouter, Link, Outlet, Routes, Route } from 'react-router-dom'
import Fooldal from './Fooldal'
import Bio from './Bio'
import Jatek from './Jatek'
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
        <Route element={<Aloldal />}>
          <Route path="/jatek" element={<Jatek />} />
          <Route path="/Bio" element={<Bio />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
export default Routing
