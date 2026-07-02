// components/Experience/ExperienceItem.jsx
import React from 'react';

export default function ExperienceItem({ item, index }) {
  const { num, period, title, org, tags = [], desc } = item;
  const delayClass = `delay-${Math.min(index + 1, 5)}`;

  return (
    <div className={`exp-item fade-up ${delayClass}`}>
      <p className="exp-period">{period}</p>
      <h3 className="exp-title">{title}</h3>
      <p className="exp-org">{org}</p>

      {tags.length > 0 && (
        <div className="exp-tags">
          {tags.map((tag) => (
            <span key={tag} className="exp-tag">{tag}</span>
          ))}
        </div>
      )}

      <p className="exp-desc">{desc}</p>
    </div>
  );
}