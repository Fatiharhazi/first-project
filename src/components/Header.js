import React from 'react'
import bootstrap from 'bootstrap/dist/css/bootstrap.min.css'
export default function Header() {
  return (
    <header className="container">
      <h1>AICHA</h1>
      <nav className="navbar navbar-expand-lg navbar-light bg-light">
        <ul className="navbar-nav">
          <li className="nav-item">
            <a className="nav-link" href="/">
              Home
            </a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="/about">
              About
            </a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="/contact">
              Contact
            </a>
          </li>
        </ul>
      </nav>
    </header>
  )
}
