import './header.css';
import { Link } from 'react-router-dom';
import  'bootstrap/dist/css/bootstrap.min.css';
export default function Header() {
  return (
    <header className='d-flex justify-content-between  ' >
      <h1>AICHA</h1>
      <nav className="navbar navbar-expand-lg  ">
        <ul className="navbar-nav ">
          <li className="nav-item">
            <Link className="nav-link" to="/">
              Home
            </Link >
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/about">
              About
            </Link >
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/contact">
              Contact
            </Link >
          </li>
        </ul>
      </nav>
    </header>
  )
}
