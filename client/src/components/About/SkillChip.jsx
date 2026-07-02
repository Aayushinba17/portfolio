// components/About/SkillChip.jsx
import React from 'react';

export default function SkillChip({ skill }) {
  const { icon, name, type } = skill;

  return (
    <div className="skill-chip">
      <div className="skill-chip__icon">{icon}</div>
      <div>
        <span className="skill-chip__name">{name}</span>
        <span className="skill-chip__type">{type}</span>
      </div>
    </div>
  );
}