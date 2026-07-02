// components/About/About.jsx
import React from 'react';
import SkillChip         from './SkillChip';
import { ABOUT }         from '../../constants/data';
import { useScrollFade } from '../../hooks/useScrollFade';
import './About.css';

export default function About() {
  const ref = useScrollFade();

  return (
    <section id="about" ref={ref}>
      <div className="about-inner">
        {/* Section label */}
        <p className="section-num">01 — About Me</p>

        <h2 className="about-title">
          The Mind Behind<br />
          the <span className="accent">Code</span>
        </h2>
        <p className="about-subtitle">
          Building with purpose, designing with heart — I craft experiences that users
          actually love to use.
        </p>

        <div className="about-grid">
          {/* Bio paragraphs */}
          <div className="about-text fade-up">
            {ABOUT.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}

            {/* Quick facts card */}
            <div className="about-card fade-up delay-2">
              <p className="about-card__title">What I bring</p>
              <ul className="about-card__list">
                <li>Full-stack MERN development (MongoDB, Express, React, Node)</li>
                <li>UI/UX design with Figma — from wireframe to final product</li>
                <li>Competitive programming & algorithmic thinking</li>
                <li>Experience mentored by DE Shaw engineers</li>
              </ul>
            </div>
          </div>

          {/* Skills grid */}
          <div>
            <p className="section-num" style={{ marginBottom: '1.2rem' }}>Tech Stack</p>
            <div className="skills-grid">
              {ABOUT.skills.map((skill, i) => (
                <div
                  key={skill.name}
                  className={`fade-up delay-${Math.min(i % 5 + 1, 5)}`}
                >
                  <SkillChip skill={skill} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}