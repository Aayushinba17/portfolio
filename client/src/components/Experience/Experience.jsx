// components/Experience/Experience.jsx
import React from 'react';
import ExperienceItem  from './ExperienceItem';
import { EXPERIENCES } from '../../constants/data';
import { useScrollFade } from '../../hooks/useScrollFade';
import './Experience.css';

export default function Experience() {
  const ref = useScrollFade();

  return (
    <section id="experience" ref={ref}>
      <div className="exp-inner">
        <p className="section-num">02 — Experience</p>

        <div className="exp-layout">
          <div className="exp-intro fade-up">
            <h2 className="section-title">
              Where I've<br />
              <span className="accent">Contributed</span>
            </h2>
            <p className="exp-intro-text">
              A timeline of my roles, mentorships, and clubs — each one shaping
              how I think about building great software.
            </p>
          </div>

          <div className="exp-list">
            {EXPERIENCES.map((item, i) => (
              <ExperienceItem key={item.id} item={item} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}