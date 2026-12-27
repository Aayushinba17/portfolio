import React from 'react';
import ExperienceItem from './ExperienceItem';
import { EXPERIENCES } from '../../constants/data';
import './Experience.css';

export default function Experience() {
  return (
    <section id="experience">
      <div className="wrap section-content split">
        <h2>Experience</h2>
        <div>
          {EXPERIENCES.map(item => <ExperienceItem key={item.id} item={item} />)}
        </div>
      </div>
    </section>
  );
}
