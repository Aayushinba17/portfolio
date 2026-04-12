// components/About/SkillChip.jsx
// ─── Single Responsibility: renders ONE skill chip ────────────────────────────
// Liskov Substitution: drop-in reusable atom — just pass a skill object.

import React from 'react';

/**
 * @param {{ icon: string, name: string, type: string }} skill
 */
export default function SkillChip({ skill }) {
  const { icon, name, type } = skill;

  return (
    <div className="skill-chip">
      <div className="skill-chip__icon" aria-hidden="true">{icon}</div>
      <div className="skill-chip__info">
        <span className="skill-chip__name">{name}</span>
        <span className="skill-chip__type">{type}</span>
      </div>
    </div>
  );
}