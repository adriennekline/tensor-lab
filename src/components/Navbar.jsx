import { useState } from 'react'
import { NavLink } from 'react-router-dom'

const links = [
  ['Home', '/'],
  ['Research', '/research'],
  ['Team', '/team'],
  ['Publications', '/publications'],
  ['Software', '/software'],
  ['In the News', '/news'],
  ['Join us', '/join'],
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="nav-inner container">
        <NavLink className="brand" to="/" onClick={() => setOpen(false)} aria-label="TENSOR Lab home">
          <img className="brand-mark" src={`${import.meta.env.BASE_URL}images/TENSOR%20logo.svg`} alt="" />
          <span>TENSOR<span className="brand-light"> LAB</span><small>Technology &amp; Engineering Novel Solutions &amp; Optimization Research Lab</small></span>
        </NavLink>
        <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="primary-navigation" onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'} <span aria-hidden="true">{open ? '×' : '☰'}</span>
        </button>
        <nav id="primary-navigation" className={open ? 'nav-links is-open' : 'nav-links'} aria-label="Main navigation">
          {links.map(([label, path]) => (
            <NavLink key={path} to={path} onClick={() => setOpen(false)}>{label}</NavLink>
          ))}
          <NavLink className="nav-contact" to="/contact" onClick={() => setOpen(false)}>Get in touch <span aria-hidden="true">↗</span></NavLink>
        </nav>
      </div>
    </header>
  )
}
