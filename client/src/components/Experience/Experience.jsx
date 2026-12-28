import React from 'react';
import { EXPERIENCES } from '../../constants/data';
import ExperienceItem from './ExperienceItem';
import './Experience.css';

export default function Experience() {
  return (
    <section id="experience">
      <div className="wrap section-content">
        <h2>Experience</h2>
        <ol className="timeline">
          {EXPERIENCES.map(item => <ExperienceItem key={item.id} item={item} />)}
        </ol>
      </div>
    </section>
  );
}
