// components/Footer/Footer.jsx
// ─── Single Responsibility: site footer only ──────────────────────────────────

import React from 'react';
import { FOOTER } from '../../constants/data';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <span className="footer__brand">{FOOTER.brand}</span>
      <p    className="footer__copy">{FOOTER.copy}</p>
      <p    className="footer__stack">{FOOTER.stack}</p>
    </footer>
  );
}