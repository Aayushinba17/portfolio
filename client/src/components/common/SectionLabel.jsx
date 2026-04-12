// components/common/SectionLabel.jsx
// ─── Single Responsibility: renders the small labelled eyebrow above headings ─

import React from 'react';

/**
 * @param {string}  children  - Label text, e.g. "Experience"
 * @param {'dark'|'light'} theme - 'light' for use on dark backgrounds
 */
export default function SectionLabel({ children, theme = 'dark' }) {
  const style = {
    fontSize:      '0.7rem',
    fontWeight:    500,
    letterSpacing: '0.2em',
    textTransform: 'uppercase',
    color:         theme === 'light' ? 'var(--accent-light)' : 'var(--accent)',
    marginBottom:  '0.75rem',
    display:       'flex',
    alignItems:    'center',
    gap:           '0.75rem',
  };

  const lineStyle = {
    display:    'inline-block',
    width:      '3rem',
    height:     '1px',
    background: theme === 'light' ? 'rgba(232,168,120,0.4)' : 'var(--accent-light)',
  };

  return (
    <p style={style}>
      {children}
      <span style={lineStyle} />
    </p>
  );
}