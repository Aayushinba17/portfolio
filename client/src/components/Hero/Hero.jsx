import React from 'react';
import Button           from '../common/Button';
import { HERO }         from '../../constants/data';
import { useScrollFade } from '../../hooks/useScrollFade';
import './Hero.css';

export default function Hero() {
  const ref = useScrollFade(0.05);

  return (
    <section id="home" ref={ref}>
      {/* ── Left column ─────────────────────────────── */}
      <div className="hero-left">
        <div className="hero-badge fade-up">
          <span className="hero-badge__dot" />
          {HERO.badge}
        </div>

        <h1 className="hero-name fade-up delay-1">
          Hi, I'm<br />
          <em>{HERO.firstName} {HERO.lastName}</em>
        </h1>

        <p className="hero-role fade-up delay-2">{HERO.role}</p>

        <p className="hero-bio fade-up delay-2">{HERO.bio}</p>

        <div className="hero-actions fade-up delay-3">
          <Button variant="primary" href="#contact">Get in Touch</Button>
          <Button variant="outline" href="#projects">View Work</Button>
        </div>
      </div>

      {/* ── Right column — decorative card ──────────── */}
      <div className="hero-right fade-up delay-2">
        <div className="hero-card">
          <div className="hero-card__deco" />
          <div className="hero-card__initials" aria-hidden="true">
            {HERO.firstName[0]}{HERO.lastName[0]}
          </div>
          <p className="hero-card__tag">{HERO.cardSubtitle}</p>
          <h2 className="hero-card__title">
            {HERO.firstName} {HERO.lastName}
          </h2>
          <div className="hero-card__stats">
            {HERO.stats.map((s) => (
              <div className="stat" key={s.label}>
                <span className="stat__num">{s.num}</span>
                <span className="stat__label">{s.label}</span>
              </div>
            ))}
          </div>
          <div className="hero-card__float-tag">Open to Work</div>
        </div>
      </div>
    </section>
  );
}