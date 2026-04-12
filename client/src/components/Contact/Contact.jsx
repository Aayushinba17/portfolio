// components/Contact/Contact.jsx
// ─── Section shell: composes ContactChannels + ContactForm ────────────────────

import React from 'react';
import SectionLabel    from '../common/SectionLabel';
import ContactChannels from './ContactChannels';
import ContactForm     from './ContactForm';
import { CONTACT }     from '../../constants/data';
import { useScrollFade } from '../../hooks/useScrollFade';
import './Contact.css';

export default function Contact() {
  const ref = useScrollFade();

  return (
    <section id="contact" ref={ref}>
      <div className="contact-grid">

        {/* Left: heading + tagline + social links */}
        <div className="contact-left fade-up">
          <SectionLabel theme="light">Contact</SectionLabel>
          <h2 className="contact-title">
            Let's build<br />something <em>great</em>
          </h2>
          <p className="contact-tagline">{CONTACT.tagline}</p>
          <ContactChannels />
        </div>

        {/* Right: form */}
        <ContactForm />

      </div>
    </section>
  );
}