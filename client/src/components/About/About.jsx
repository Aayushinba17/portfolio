import React from 'react';
import SectionLabel    from '../common/SectionLabel';
import SkillChip       from './SkillChip';
import { ABOUT }       from '../../constants/data';
import { useScrollFade } from '../../hooks/useScrollFade';
import './About.css';

export default function About() {
  const ref = useScrollFade();

  return (
    <section id="about" ref={ref}>
      <SectionLabel>About Me</SectionLabel>
      <h2 className="about-title">
        The stack behind<br />the <em>craft</em>
      </h2>

      <div className="about-grid">
        {/* Bio paragraphs */}
        <div className="about-text fade-up">
          {ABOUT.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        {/* Skills grid */}
        <div className="skills-grid">
          {ABOUT.skills.map((skill, i) => (
            <div
              key={skill.name}
              className={`fade-up delay-${Math.min(i % 4 + 1, 4)}`}
            >
              <SkillChip skill={skill} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}