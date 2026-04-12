// components/common/Button.jsx
// ─── Liskov Substitution: drop-in for any CTA — renders <a> or <button> ─────

import React from 'react';

/**
 * Polymorphic button — renders as <a> when `href` is provided, else <button>.
 *
 * @param {'primary'|'outline'|'send'} variant
 * @param {string} [href]
 * @param {function} [onClick]
 * @param {boolean} [disabled]
 * @param {React.ReactNode} children
 */
export default function Button({
  variant = 'primary',
  href,
  onClick,
  disabled = false,
  className = '',
  children,
  ...rest
}) {
  const baseStyle = {
    display:        'inline-flex',
    alignItems:     'center',
    gap:            '0.5rem',
    fontSize:       '0.78rem',
    fontWeight:     500,
    letterSpacing:  '0.1em',
    textTransform:  'uppercase',
    textDecoration: 'none',
    border:         'none',
    cursor:         disabled ? 'not-allowed' : 'pointer',
    opacity:        disabled ? 0.6 : 1,
    padding:        '0.9rem 2rem',
    transition:     'background 0.3s, transform 0.2s, color 0.3s, border-color 0.3s',
    fontFamily:     'var(--font-body)',
  };

  const variants = {
    primary: {
      color:      'var(--white)',
      background: 'var(--ink)',
    },
    outline: {
      color:      'var(--ink)',
      background: 'transparent',
      border:     '1px solid var(--sand)',
    },
    send: {
      color:      'var(--ink)',
      background: 'var(--accent-light)',
      padding:    '1rem 2.2rem',
    },
  };

  const style = { ...baseStyle, ...variants[variant] };

  const handleHover = (e, enter) => {
    if (disabled) return;
    if (variant === 'primary') e.currentTarget.style.background = enter ? 'var(--accent)' : 'var(--ink)';
    if (variant === 'outline') {
      e.currentTarget.style.borderColor = enter ? 'var(--ink)' : 'var(--sand)';
    }
    if (variant === 'send') {
      e.currentTarget.style.background = enter ? 'var(--accent)' : 'var(--accent-light)';
      e.currentTarget.style.color      = enter ? 'var(--white)'  : 'var(--ink)';
    }
    e.currentTarget.style.transform = enter ? 'translateY(-2px)' : 'translateY(0)';
  };

  const sharedProps = {
    style,
    className,
    onMouseEnter: (e) => handleHover(e, true),
    onMouseLeave: (e) => handleHover(e, false),
    ...rest,
  };

  if (href) {
    return <a href={href} {...sharedProps}>{children}</a>;
  }

  return (
    <button onClick={onClick} disabled={disabled} {...sharedProps}>
      {children}
    </button>
  );
}