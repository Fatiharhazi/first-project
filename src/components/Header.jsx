import './header.css';
import { Link } from 'react-router-dom';
import  'bootstrap/dist/css/bootstrap.min.css';

const SearchIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="11" cy="11" r="6.5" />
    <path d="M16 16l4.2 4.2" />
  </svg>
);

const UserIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="8" r="3.2" />
    <path d="M5.8 20c.5-4 2.8-6 6.2-6s5.7 2 6.2 6" />
  </svg>
);

const BagIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 8h14l-1 12H6L5 8z" />
    <path d="M9 9V6a3 3 0 016 0v3" />
  </svg>
);

export default function Header() {
  return (
    <header className="site-header">
      <Link className="brand" to="/" aria-label="Aicha Rhazi accueil">
        AICHA RHAZI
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
          <SearchIcon />
        </Link>
        <Link className="header-icon" to="/Compte" aria-label="Compte">
          <UserIcon />
        </Link>
        <Link className="header-icon" to="/Panier" aria-label="Panier">
          <BagIcon />
        </Link>
      </div>
    </header>
  );
}
