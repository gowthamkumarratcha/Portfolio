import { useState } from 'react';
import './Navbar.css';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Me', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

const RESUME_URL =
  'https://drive.google.com/file/d/13xURr-_zANzsBQbfC4v7PCkqonpRddpR/view?usp=sharing';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('Home');

  const handleLinkClick = (label) => {
    setActiveLink(label);
    setMenuOpen(false);
  };

  return (
    <nav className="navbar" role="navigation" aria-label="Main navigation">
      <div className="navbar-container">
        <a href="#home" className="navbar-logo" onClick={() => handleLinkClick('Home')}>
          Gowtham Kumar
        </a>

        <button
          className="hamburger"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {menuOpen ? '✕' : '☰'}
        </button>

        <ul className={`navbar-links${menuOpen ? ' open' : ''}`}>
          {navLinks.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                className={activeLink === label ? 'active' : ''}
                onClick={() => handleLinkClick(label)}
              >
                {label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={activeLink === 'Resume' ? 'active' : ''}
              onClick={() => handleLinkClick('Resume')}
            >
              Resume
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
