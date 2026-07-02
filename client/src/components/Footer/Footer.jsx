// components/Footer/Footer.jsx
import React from 'react';
import { FOOTER } from '../../constants/data';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <a href="#home" className="footer__brand">AB.</a>
      <p className="footer__copy">{FOOTER.copy}</p>
      <p className="footer__stack">{FOOTER.stack}</p>
    </footer>
  );
}