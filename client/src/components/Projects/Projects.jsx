// components/Projects/Projects.jsx
// ─── Section shell: maps PROJECTS[] → ProjectCard atoms ──────────────────────

import React from 'react';
import SectionLabel    from '../common/SectionLabel';
import ProjectCard     from './ProjectCard';
import { PROJECTS }    from '../../constants/data';
import { useScrollFade } from '../../hooks/useScrollFade';
import './Projects.css';

export default function Projects() {
  const ref = useScrollFade();

  return (
    <section id="projects" ref={ref}>
      {/* Header row */}
      <div className="projects-header">
        <div>
          <SectionLabel>Work</SectionLabel>
          <h2 className="projects-title">
            Selected<br /><em>projects</em>
          </h2>
        </div>
      </div>

      {/* Grid */}
      <div className="projects-grid">
        {PROJECTS.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}