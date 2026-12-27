import React, { useState } from 'react';
import Icon from '../common/Icon';
import DiagramIcon from './DiagramIcon';

export default function ProjectCard({ project }) {
  const [selected, setSelected] = useState(0);
  const { id, title, category, tags, desc, github, demo, steps } = project;
  return (
    <article className={`project ${id}`}>
      <div className="project-copy">
        <p className="category">{category}</p>
        <h3>{title}</h3>
        <p className="description">{desc}</p>
        <ul className="stack" aria-label="Technologies">
          {tags.map(tag => <li key={tag}>{tag}</li>)}
        </ul>
        <div className="project-links">
          <a href={github} target="_blank" rel="noreferrer">
            <Icon name="github" size={19} /> Source code <Icon name="external" size={15} />
          </a>
          {demo && <a href={demo} target="_blank" rel="noreferrer">
            Live demo <Icon name="external" size={15} />
          </a>}
        </div>
      </div>
      <div className="diagram">
        <div className="diagram-steps" role="group" aria-label={title + ' architecture'}>
          {steps.map(([name], index) => (
            <button key={name} aria-pressed={index === selected} onClick={() => setSelected(index)}>
              <span className="node"><DiagramIcon project={id} index={index} /></span>
              {name}
            </button>
          ))}
        </div>
        <div className="detail" aria-live="polite">
          <p key={selected}>{steps[selected][1]}</p>
        </div>
      </div>
    </article>
  );
}
