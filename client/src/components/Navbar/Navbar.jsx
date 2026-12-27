import React, { useEffect, useState } from 'react';
import config from '../../constants/config';
import Icon from '../common/Icon';
import './Navbar.css';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('#home');

  useEffect(() => {
    const sections = config.nav.links.map(({ href }) => document.querySelector(href));
    const update = () => {
      const current = sections.filter(section => section.getBoundingClientRect().top <= 110).at(-1);
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
      setActive(atBottom ? '#contact' : '#' + (current?.id || 'home'));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <header className="navbar" onKeyDown={event => {
      if (event.key === 'Escape') setOpen(false);
    }}>
      <nav className="wrap nav-inner" aria-label="Main" onClick={event => {
        if (event.target.closest('a')) setOpen(false);
      }}>
        <a href="#home" className="brand"><span aria-hidden="true">&gt;_</span>aayushi</a>
        <button className="menu" aria-label="Toggle navigation" aria-controls="nav-links"
          aria-expanded={open} onClick={() => setOpen(!open)}>
          <Icon name={open ? 'close' : 'menu'} size={24} />
        </button>
        <div id="nav-links" className={open ? 'links open' : 'links'}>
          {config.nav.links.map(({ href, label }) => (
            <a key={href} href={href} aria-current={active === href ? 'location' : undefined}>{label}</a>
          ))}
        </div>
        <a className="resume" href={config.nav.cta.href} download>
          Resume <Icon name="download" size={17} />
        </a>
      </nav>
    </header>
  );
}
