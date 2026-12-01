import { BrowserRouter, NavLink, Routes, Route } from 'react-router-dom';
import App from './App';
import Bio from './Bio';
import Jatek from './Jatek';
import './Jatek.css';

const Routing = () => {
    return (
        <BrowserRouter>
            <nav className="fomenu">
                <NavLink to="/" end>Főoldal</NavLink>
                <NavLink to="/jatek">Játék</NavLink>
                <NavLink to="/Bio">Bio</NavLink>
            </nav>
            <Routes>
                <Route path="/" element={<App />} />
                <Route path="/jatek" element={<Jatek />} />
                <Route path="/Bio" element={<Bio />} />
            </Routes>
        </BrowserRouter>
    );
};
export default Routing;
