import React, { useState } from 'react';
import Icon from '../common/Icon';
import DiagramIcon from './DiagramIcon';

export default function ProjectCard({ project, onPreview }) {
  const [selected, setSelected] = useState(0);
  const { id, title, category, tags, desc, github, demo, steps, screenshots } = project;
  return (
    <article id={id} className={`project ${id}`}>
      <button className="project-cover" onClick={onPreview} aria-haspopup="dialog"
        aria-label={`View ${title} screenshots`}>
        <img src={screenshots[0].src} alt={screenshots[0].caption} loading="lazy" />
        <span className="expand"><Icon name="expand" size={18} /></span>
      </button>
      <div className="project-copy">
        <p className="category">{category}</p>
        <div className="project-title">
          <h3>{title}</h3>
          <div className="project-links">
            <a href={github} target="_blank" rel="noreferrer" aria-label={title + ' source code'} title="Source code">
              <Icon name="github" size={21} />
            </a>
            {demo && <a href={demo} target="_blank" rel="noreferrer">
              Live demo <Icon name="external" size={15} />
            </a>}
          </div>
        </div>
        <p className="description">{desc}</p>
        <ul className="stack" aria-label="Technologies">
          {tags.map(tag => <li key={tag}>{tag}</li>)}
        </ul>
        <details className="architecture">
          <summary>How it works <Icon name="down" size={16} /></summary>
          <div className="diagram-steps" role="group" aria-label={title + ' architecture'}>
            {steps.map(([name], index) => (
              <button key={name} aria-pressed={index === selected} onClick={() => setSelected(index)}>
                <DiagramIcon project={id} index={index} />
                {name}
              </button>
            ))}
          </div>
          <p className="detail" aria-live="polite">{steps[selected][1]}</p>
        </details>
      </div>
    </article>
  );
}
