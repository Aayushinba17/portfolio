import React, { useState } from 'react';
import { PROJECTS, HERO } from '../../constants/data';
import Icon from '../common/Icon';
import ProjectCard from './ProjectCard';
import ScreenshotViewer from './ScreenshotViewer';
import './Projects.css';

export default function Projects() {
  const [preview, setPreview] = useState(null);
  const github = HERO.socials.find(social => social.id === 'github');

  return (
    <section id="projects">
      <div className="wrap section-content">
        <div className="projects-header">
          <h2>Selected projects</h2>
          <a href={github.href + '?tab=repositories'} target="_blank" rel="noreferrer">
            <Icon name="github" size={19} /> GitHub <Icon name="external" size={15} />
          </a>
        </div>
        <div className="project-grid">
          {PROJECTS.map(project => (
            <ProjectCard key={project.id} project={project} onPreview={() => setPreview(project)} />
          ))}
        </div>
      </div>
      {preview && <ScreenshotViewer project={preview} onClose={() => setPreview(null)} />}
    </section>
  );
}
