import { Link } from 'react-router-dom'
import Logo from './Logo.jsx'
import { contact } from '../data/site.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__row">
        <Link to="/" aria-label="Findland Realty home">
          <Logo variant="row" tone="dark" />
        </Link>
        <nav className="footer__links" aria-label="Footer">
          <Link to="/#featured">Featured</Link>
          <Link to="/listings">Listings</Link>
          <Link to="/#services">Services</Link>
          <Link to="/#about">About</Link>
          <Link to="/#contact">Contact</Link>
        </nav>
        <div className="footer__contact">
          <a href={`tel:${contact.phone.replace(/\s/g, '')}`}>{contact.phone}</a>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </div>
      </div>
      <div className="container footer__base">
        <span>© {new Date().getFullYear()} Findland Realty, Thrissur</span>
        <span>{contact.address} · {contact.hours}</span>
      </div>
    </footer>
  )
}
