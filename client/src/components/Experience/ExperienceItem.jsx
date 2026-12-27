import React from 'react';

export default function ExperienceItem({ item }) {
  return (
    <article className="experience-item">
      <p className="period">{item.period}</p>
      <h3>{item.title}</h3>
      <p className="org">{item.org}</p>
      <p>{item.desc}</p>
    </article>
  );
}
