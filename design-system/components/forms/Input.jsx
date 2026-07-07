import React from 'react';

/**
 * Input — labelled text field. Mono uppercase label above an 8px-radius
 * box; border becomes the accent on focus. Set `textarea` for multiline.
 */
export function Input({ label, textarea, style, ...rest }) {
  const base = {
    height: textarea ? 'auto' : 38,
    padding: textarea ? 12 : '0 12px',
    borderRadius: 8,
    border: '1px solid var(--border)',
    background: 'var(--surface)',
    color: 'var(--ink)',
    fontFamily: 'var(--font-body)',
    fontSize: textarea ? 12.5 : 13,
    lineHeight: textarea ? 1.55 : undefined,
    outline: 'none',
    resize: textarea ? 'vertical' : undefined,
    width: '100%',
    ...style,
  };
  const field = textarea
    ? <textarea style={base} {...rest} />
    : <input style={base} {...rest} />;
  if (!label) return field;
  return (
    <label style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, letterSpacing: '0.05em', textTransform: 'uppercase', color: 'var(--ink-faint)' }}>{label}</span>
      {field}
    </label>
  );
}
