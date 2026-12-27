import React from 'react';
import { CONTACT, HERO } from '../../constants/data';
import Icon from '../common/Icon';
import AlgorithmLab from './AlgorithmLab';
import './Hero.css';

export default function Hero() {
  return (
    <section id="home">
      <div className="wrap hero">
        <div className="intro">
          <p className="availability">{HERO.badge}</p>
          <h1>{HERO.name}<span>.</span></h1>
          <p className="role">Full-stack &amp; ML developer</p>
          <p className="bio">{HERO.bio}</p>
          <div className="actions">
            <a className="button" href="#projects">View projects <Icon name="down" size={18} /></a>
            {HERO.socials.map(({ id, label, href }) => (
              <a key={id} href={href} aria-label={label} target="_blank" rel="noreferrer">
                <Icon name={id} size={23} />
              </a>
            ))}
            <a href={CONTACT.channels[0].href} aria-label="Email"><Icon name="mail" size={24} /></a>
          </div>
        </div>
        <AlgorithmLab />
      </div>
    </section>
  );
}
