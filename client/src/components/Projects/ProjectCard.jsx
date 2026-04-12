// components/Projects/ProjectCard.jsx
// ─── Single Responsibility: renders ONE project card ──────────────────────────

import React from 'react';

/**
 * @param {{ id, num, tags, title, desc, link }} project
 * @param {number} index — for stagger delay
 */
export default function ProjectCard({ project, index }) {
  const { num, tags, title, desc, link } = project;
  const delayClass = `delay-${Math.min(index % 4 + 1, 4)}`;

  return (
    <article className={`project-card fade-up ${delayClass}`}>
      {/* Ghost number */}
      <span className="project-card__num" aria-hidden="true">{num}</span>

      {/* Tags */}
      <ul className="project-card__tags" aria-label="Technologies used">
        {tags.map((tag) => (
          <li key={tag} className="project-card__tag">{tag}</li>
        ))}
      </ul>

      {/* Content */}
      <h3 className="project-card__title">{title}</h3>
      <p  className="project-card__desc">{desc}</p>

      {/* Link */}
      <a href={link} className="project-card__link" target="_blank" rel="noreferrer">
        View Project →
      </a>
    </article>
  );
}