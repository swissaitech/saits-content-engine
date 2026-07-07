import React from 'react';

/**
 * Avatar — round monogram chip. Pass initials, or a name to derive them.
 * Ink fill, paper text — matches the sidebar user block.
 */
export function Avatar({ name, initials, size = 30 }) {
  const text = initials || (name ? name.split(' ').map(p => p[0]).join('').slice(0, 2) : '');
  return (
    <span
      style={{
        width: size, height: size, borderRadius: '50%',
        background: 'var(--ink)', color: 'var(--app-bg)',
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        fontSize: Math.round(size * 0.37), fontWeight: 600, letterSpacing: '0.02em', flexShrink: 0,
      }}
    >
      {text}
    </span>
  );
}
