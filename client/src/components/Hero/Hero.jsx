// components/Hero/Hero.jsx
import React, { useState, useEffect, useRef } from 'react';
import { HERO } from '../../constants/data';
import { useScrollFade } from '../../hooks/useScrollFade';
import './Hero.css';

// Typewriter hook — cycles through an array of strings
function useTypewriter(words, typingSpeed = 80, pauseDuration = 2000) {
  const [displayed, setDisplayed]   = useState('');
  const [wordIndex, setWordIndex]   = useState(0);
  const [charIndex, setCharIndex]   = useState(0);
  const [deleting,  setDeleting]    = useState(false);

  useEffect(() => {
    if (!words || words.length === 0) return;
    const current = words[wordIndex];

    let timeout;
    if (!deleting && charIndex < current.length) {
      timeout = setTimeout(() => {
        setDisplayed(current.slice(0, charIndex + 1));
        setCharIndex((c) => c + 1);
      }, typingSpeed);
    } else if (!deleting && charIndex === current.length) {
      timeout = setTimeout(() => setDeleting(true), pauseDuration);
    } else if (deleting && charIndex > 0) {
      timeout = setTimeout(() => {
        setDisplayed(current.slice(0, charIndex - 1));
        setCharIndex((c) => c - 1);
      }, typingSpeed / 2);
    } else if (deleting && charIndex === 0) {
      setDeleting(false);
      setWordIndex((i) => (i + 1) % words.length);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, deleting, wordIndex, words, typingSpeed, pauseDuration]);

  return displayed;
}

export default function Hero() {
  const sectionRef = useScrollFade(0.05);
  const role = useTypewriter(HERO.role);

  return (
    <section id="home" ref={sectionRef}>
      {/* Glow orbs */}
      <div className="hero-orb-1" aria-hidden="true" />
      <div className="hero-orb-2" aria-hidden="true" />

      {/* Main content */}
      <div className="hero-content">
        {/* Badge */}
        <div className="hero-badge fade-up">
          <span className="hero-badge__dot" />
          {HERO.badge}
        </div>

        {/* Greeting + Name */}
        <p className="hero-greeting fade-up delay-1">Hi there, I'm</p>
        <h1 className="hero-name fade-up delay-1">{HERO.name}</h1>

        {/* Typewriter role */}
        <div className="hero-role-wrap fade-up delay-2" aria-label={`Role: ${role}`}>
          <span className="hero-role-prefix">I am a</span>
          <span className="hero-role" aria-live="polite">{role}</span>
          <span className="hero-cursor" aria-hidden="true" />
        </div>

        {/* Bio */}
        <p className="hero-bio fade-up delay-2">{HERO.bio}</p>

        {/* Actions */}
        <div className="hero-actions fade-up delay-3">
          <a href="#contact" className="hero-btn-primary">
            Get in Touch ↗
          </a>
          <a href="#projects" className="hero-btn-outline">
            View Projects →
          </a>
        </div>

        {/* Stats */}
        <div className="hero-stats fade-up delay-4">
          {HERO.stats.map((s) => (
            <div className="hero-stat" key={s.label}>
              <span className="hero-stat__num">{s.num}</span>
              <span className="hero-stat__label">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero-scroll" aria-hidden="true">
        <div className="hero-scroll__line" />
        <span className="hero-scroll__text">Scroll</span>
      </div>
    </section>
  );
}