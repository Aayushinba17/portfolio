import React from 'react';
import { ABOUT, CONTACT } from '../../constants/data';
import Icon from '../common/Icon';
import './About.css';

export default function About() {
  return (
    <section id="about">
      <div className="wrap section-content split">
        <h2>About me</h2>
        <div className="about-text">
          {ABOUT.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          <h3>Tools I use</h3>
          <p className="tools">{ABOUT.skills.join(' · ')}</p>
          <div className="profiles">
            {CONTACT.channels.slice(3).map(({ id, label, href }) => (
              <a key={id} href={href} target="_blank" rel="noreferrer">
                {label} <Icon name="external" size={15} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
