import React, { useState } from 'react';
import { PROJECTS, HERO } from '../../constants/data';
import Icon from '../common/Icon';
import ProjectCard from './ProjectCard';
import './Projects.css';

export default function Projects() {
  const [index, setIndex] = useState(0);
  const project = PROJECTS[index];
  const github = HERO.socials.find(social => social.id === 'github');

  function navigate(event) {
    const keys = {
      ArrowRight: (index + 1) % PROJECTS.length,
      ArrowLeft: (index + PROJECTS.length - 1) % PROJECTS.length,
      Home: 0,
      End: PROJECTS.length - 1,
    };
    const next = keys[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setIndex(next);
    event.currentTarget.children[next].focus();
  }

  return (
    <section id="projects">
      <div className="wrap section-content">
        <div className="projects-header">
          <h2>Selected projects</h2>
          <a href={github.href + '?tab=repositories'} target="_blank" rel="noreferrer">
            GitHub <Icon name="external" size={16} />
          </a>
        </div>
        <div className="project-tabs" role="tablist" aria-label="Projects" onKeyDown={navigate}>
          {PROJECTS.map(({ id, title }, i) => (
            <button key={id} role="tab" id={id + '-tab'} aria-controls="project-panel"
              aria-selected={index === i} tabIndex={index === i ? 0 : -1}
              onClick={() => setIndex(i)}>
              {title}
            </button>
          ))}
        </div>
        <div id="project-panel" role="tabpanel" aria-labelledby={project.id + '-tab'}>
          <ProjectCard key={project.id} project={project} />
        </div>
      </div>
    </section>
  );
}
