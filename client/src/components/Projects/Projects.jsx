// components/Projects/Projects.jsx
import React from 'react';
import ProjectCard     from './ProjectCard';
import { PROJECTS }    from '../../constants/data';
import { useScrollFade } from '../../hooks/useScrollFade';
import './Projects.css';

export default function Projects() {
  const ref = useScrollFade();

  return (
    <section id="projects" ref={ref}>
      <div className="projects-inner">
        <p className="section-num">03 — Projects</p>

        {/* Header row */}
        <div className="projects-header">
          <div>
            <h2 className="projects-title">
              Selected<br />
              <span className="accent">Works</span>
            </h2>
          </div>
          <a
            href="https://github.com/Aayushinba17"
            className="projects-github-link"
            target="_blank"
            rel="noreferrer"
          >
            View All on GitHub ↗
          </a>
        </div>

        {/* Grid */}
        <div className="projects-grid">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}