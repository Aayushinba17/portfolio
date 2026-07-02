// components/Contact/Contact.jsx
import React from 'react';
import ContactChannels from './ContactChannels';
import ContactForm     from './ContactForm';
import { CONTACT }     from '../../constants/data';
import { useScrollFade } from '../../hooks/useScrollFade';
import './Contact.css';

export default function Contact() {
  const ref = useScrollFade();

  return (
    <section id="contact" ref={ref}>
      <div className="contact-inner">
        <p className="section-num">04 — Contact</p>

        <div className="contact-grid">
          {/* Left: heading + tagline + social links */}
          <div className="contact-left fade-up">
            <h2 className="contact-title">
              Let's Build<br />
              <span className="accent">Something Great</span>
            </h2>
            <p className="contact-tagline">{CONTACT.tagline}</p>
            <ContactChannels />
          </div>

          {/* Right: form */}
          <ContactForm />
        </div>
      </div>
    </section>
  );
}