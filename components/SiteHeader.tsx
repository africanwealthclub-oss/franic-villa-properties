'use client';

import { useState } from 'react';
import { LOGO_SRC } from '../lib/logo';

const LINKS = [
  { href: '/', label: 'Home' },
  { href: '/properties', label: 'Properties' },
  { href: '/residential', label: 'Residential' },
  { href: '/commercial', label: 'Commercial' },
  { href: '/investment', label: 'Investment' },
  { href: '/about', label: 'About us' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
];

export default function SiteHeader({ active }: { active?: string }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  return (
    <header className="site-header" id="top">
      <div className="nav-wrap">
        <a className="brand" href="/" aria-label="Franic Villa Properties home">
          <img src={LOGO_SRC} alt="Franic Villa Properties" />
        </a>
        <button
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="primary-nav"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
        </button>
        <nav
          className={`primary-nav${menuOpen ? ' open' : ''}`}
          id="primary-nav"
          aria-label="Main navigation"
        >
          {LINKS.map((l) => (
            <a
              key={l.href}
              onClick={closeMenu}
              href={l.href}
              aria-current={active === l.href ? 'page' : undefined}
              className={active === l.href ? 'nav-active' : undefined}
            >
              {l.label}
            </a>
          ))}
          <a onClick={closeMenu} className="nav-cta" href="/properties">
            Explore properties <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
