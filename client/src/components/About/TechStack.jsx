import React, { useState } from 'react';
import { ABOUT, HERO, PROJECTS } from '../../constants/data';
import Icon from '../common/Icon';

export default function TechStack() {
  const [selected, setSelected] = useState('React');
  const [, , description] = ABOUT.skills.find(([name]) => name === selected);
  const tag = { 'C++': 'C++20', MongoDB: 'MongoDB Atlas' }[selected] ?? selected;
  const projects = PROJECTS.filter(project => project.tags.includes(tag));

  return (
    <div className="about-block">
      <h3>Tech stack</h3>
      <div className="tech-stack">
        <div className="tech-grid" role="group" aria-label="Choose a technology">
          {ABOUT.skills.map(([name, logo]) => (
            <button key={name} aria-pressed={selected === name} onClick={() => setSelected(name)}>
              <img src={`/tech/${logo}.png`} alt="" width="30" height="30" />
              {name}
            </button>
          ))}
        </div>
        <div className="tech-detail" aria-live="polite">
          <div key={selected}>
            <h4>{selected}</h4>
            <p>{description}</p>
            <div className="tech-links">
              {projects.map(({ id, title, screenshots }) => (
                <a href={'#' + id} key={id}>
                  <img src={screenshots[0].src} alt="" loading="lazy" />
                  {title} <Icon name="up" size={15} />
                </a>
              ))}
              {selected === 'Git' && <a href={HERO.socials.find(social => social.id === 'github').href} target="_blank" rel="noreferrer">
                GitHub <Icon name="external" size={15} />
              </a>}
              {selected === 'Figma' && <a href="#experience">Design experience <Icon name="up" size={15} /></a>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
