import React from 'react';
import { HERO } from '../../constants/data';
import Icon from '../common/Icon';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="wrap footer">
      <p>© {new Date().getFullYear()} {HERO.name}</p>
      <a href="#home">Back to top <Icon name="up" size={16} /></a>
    </footer>
  );
}
