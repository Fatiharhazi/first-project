import './header.css';
import {  Link } from 'react-router-dom';
import  'bootstrap/dist/css/bootstrap.min.css';
import { FaCartShopping, FaUser, FaMagnifyingGlass } from 'react-icons/fa6';


export default function Header() {
  return (
    <header className="site-header">
      <Link className="brand" to="/" aria-label="RHAZI accueil">
        RHAZI
      </Link>

      <nav className="main-nav" aria-label="Navigation principale">
        <Link to="/">Accueil</Link>
        <Link to="/Homme">Homme</Link>
        <Link to="/Femme">Femme</Link>
        <Link to="/Hoodies">Hoodies</Link>
        <Link to="/T-Shirts">T-Shirts</Link>
        <Link to="/soldes">Soldes</Link>
      </nav>

      <div className="header-actions">
        <Link className="header-icon" to="/Search" aria-label="Rechercher">
           <span className='icons'><FaMagnifyingGlass  /></span>
        </Link>
        <Link className="header-icon" to="/Compte" aria-label="Compte">
          <span className='icons'><FaUser /></span>
        </Link>
        <Link className="header-icon" to="/Panier"  aria-label="Panier">
          <span className='icons'><FaCartShopping /></span>
        </Link>
      </div>
    </header>
  );
}
