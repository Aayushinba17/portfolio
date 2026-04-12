// components/Experience/ExperienceItem.jsx
// ─── Single Responsibility: renders ONE experience entry ──────────────────────
// Experience.jsx maps over EXPERIENCES[] and renders this for each item.

import React from 'react';

/**
 * @param {{ id, period, title, org, desc }} item
 * @param {number} index - used for stagger delay class
 */
export default function ExperienceItem({ item, index }) {
  const { period, title, org, desc } = item;

  const delayClass = index > 0 ? `delay-${Math.min(index, 4)}` : '';

  return (
    <div className={`exp-item fade-up ${delayClass}`}>
      <p className="exp-period">{period}</p>
      <h3 className="exp-title">{title}</h3>
      <p className="exp-org">{org}</p>
      <p className="exp-desc">{desc}</p>
    </div>
  );
}