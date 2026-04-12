// components/Navbar/Navbar.jsx
// ─── Single Responsibility: top navigation bar only ───────────────────────────
// Open/Closed: nav links & CTA come from config.js — no edits needed here.

import React, { useState, useEffect } from 'react';
import config from '../../constants/config';
import './Navbar.css';

export default function Navbar() {
  const [scrolled,     setScrolled]     = useState(false);
  const [menuOpen,     setMenuOpen]     = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // Add shadow when user scrolls past 20px
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Highlight active nav link based on scroll position
  useEffect(() => {
    const sectionIds = config.nav.links.map((l) => l.href.replace('#', ''));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { threshold: 0.4 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavClick = () => setMenuOpen(false);

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      {/* Logo */}
      <a href="#home" className="nav-logo" onClick={handleNavClick}><span className="nav-logo__dot">.</span>
      </a>

      {/* Desktop links */}
      <ul className="nav-links">
        {config.nav.links.map((link) => {
          const id = link.href.replace('#', '');
          return (
            <li key={link.href}>
              <a
                href={link.href}
                className={`nav-link ${activeSection === id ? 'nav-link--active' : ''}`}
              >
                {link.label}
              </a>
            </li>
          );
        })}
      </ul>

      {/* CTA button */}
      <a href={config.nav.cta.href} className="nav-cta" target="_blank" rel="noreferrer">
        {config.nav.cta.label}
      </a>

      {/* Hamburger (mobile) */}
      <button
        className={`nav-hamburger ${menuOpen ? 'nav-hamburger--open' : ''}`}
        onClick={() => setMenuOpen((o) => !o)}
        aria-label="Toggle menu"
      >
        <span /><span /><span />
      </button>

      {/* Mobile drawer */}
      <div className={`nav-drawer ${menuOpen ? 'nav-drawer--open' : ''}`}>
        {config.nav.links.map((link) => (
          <a key={link.href} href={link.href} className="nav-drawer__link" onClick={handleNavClick}>
            {link.label}
          </a>
        ))}
        <a href={config.nav.cta.href} className="nav-drawer__cta" onClick={handleNavClick}>
          {config.nav.cta.label}
        </a>
      </div>
    </nav>
  );
}