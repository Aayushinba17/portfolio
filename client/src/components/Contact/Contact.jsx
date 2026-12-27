import React from 'react';
import ContactChannels from './ContactChannels';
import ContactForm from './ContactForm';
import { CONTACT } from '../../constants/data';
import './Contact.css';

export default function Contact() {
  return (
    <section id="contact">
      <div className="wrap section-content contact-grid">
        <div>
          <h2>Get in touch</h2>
          <p className="contact-tagline">{CONTACT.tagline}</p>
          <ContactChannels />
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
