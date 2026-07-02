// components/common/SectionLabel.jsx
// Kept for backward compatibility — the section-num CSS class is used directly now
import React from 'react';

export default function SectionLabel({ children, theme = 'dark' }) {
  return (
    <p className="section-num" style={{
      color: theme === 'light' ? 'var(--pink-light)' : 'var(--violet-light)',
    }}>
      {children}
    </p>
  );
}