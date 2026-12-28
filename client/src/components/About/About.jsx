import React from 'react';
import { ABOUT } from '../../constants/data';
import TechStack from './TechStack';
import CodingProfiles from './CodingProfiles';
import './About.css';

export default function About() {
  return (
    <section id="about">
      <div className="wrap section-content">
        <h2>About me</h2>
        <div className="about-intro">
          <div className="about-text">
            {ABOUT.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <div className="education">
            <p>2024 – Present</p>
            <h3>IIIT Allahabad</h3>
            <p>B.Tech in Information Technology</p>
            <p>Semester 6</p>
          </div>
        </div>
        <TechStack />
        <CodingProfiles />
      </div>
    </section>
  );
}
