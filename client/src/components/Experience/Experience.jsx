// components/Experience/Experience.jsx
// ─── Section shell: composes ExperienceItem atoms ────────────────────────────
// Open/Closed: add new entries in data.js — this file never changes.

import React from 'react';
import SectionLabel    from '../common/SectionLabel';
import ExperienceItem  from './ExperienceItem';
import { EXPERIENCES } from '../../constants/data';
import { useScrollFade } from '../../hooks/useScrollFade';
import './Experience.css';

export default function Experience() {
  const ref = useScrollFade();

  return (
    <section id="experience" ref={ref}>
      <div className="exp-layout">
        <div className="exp-intro fade-up">
          <SectionLabel>Experience</SectionLabel>
          <h2 className="section-title">
            Where I've<br /><em>contributed</em>
          </h2>
          <p className="exp-intro-text">
            A timeline of my roles, clubs, and contributions — each one shaping
            how I think about building software.
          </p>
        </div>

        <div className="exp-list">
          {EXPERIENCES.map((item, i) => (
            <ExperienceItem key={item.id} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}