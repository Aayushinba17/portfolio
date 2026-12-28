import React from 'react';

export default function ExperienceItem({ item }) {
  return (
    <li className="experience-item">
      <div className="experience-meta">
        <p className="period">{item.period}</p>
        <h3>{item.org}</h3>
      </div>
      <div className="experience-role">
        <h4>{item.title}</h4>
        <p>{item.desc}</p>
        <ul className="stack" aria-label="Skills">
          {item.skills.map(skill => <li key={skill}>{skill}</li>)}
        </ul>
      </div>
    </li>
  );
}
