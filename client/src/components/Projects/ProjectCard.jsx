// components/Projects/ProjectCard.jsx
import React from 'react';

export default function ProjectCard({ project, index }) {
  const { num, year, tags, tagline, title, desc, link, github } = project;
  const delayClass = `delay-${Math.min(index % 4 + 1, 4)}`;

  return (
    <article className={`project-card fade-up ${delayClass}`}>
      {/* Ghost number */}
      <span className="project-card__num" aria-hidden="true">{num}</span>

      {/* Year */}
      {year && <p className="project-card__year">{year}</p>}

      {/* Tags */}
      <ul className="project-card__tags" aria-label="Technologies used">
        {tags.map((tag) => (
          <li key={tag} className="project-card__tag">{tag}</li>
        ))}
      </ul>

      {/* Tagline */}
      {tagline && <p className="project-card__tagline">{tagline}</p>}

      {/* Title */}
      <h3 className="project-card__title">{title}</h3>

      {/* Description */}
      <p className="project-card__desc">{desc}</p>

      {/* Footer links */}
      <div className="project-card__footer">
        {link && link !== '#' && (
          <a href={link} className="project-card__link" target="_blank" rel="noreferrer">
            View Project ↗
          </a>
        )}
        {github && github !== '#' && (
          <a href={github} className="project-card__link" target="_blank" rel="noreferrer">
            GitHub →
          </a>
        )}
        {(!link || link === '#') && (!github || github === '#') && (
          <span className="project-card__link" style={{ opacity: 0.4, cursor: 'default' }}>
            Coming Soon
          </span>
        )}
      </div>
    </article>
  );
}