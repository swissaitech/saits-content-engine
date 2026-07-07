import React from 'react';

/**
 * Toggle — on/off switch. Track turns green when on; knob slides right.
 * Controlled: pass `on` and an `onChange`/`onClick` handler.
 */
export function Toggle({ on = false, onChange, onClick, disabled }) {
  const handle = onChange ? () => onChange(!on) : onClick;
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      disabled={disabled}
      onClick={handle}
      style={{
        width: 38, height: 22, borderRadius: 999, border: 0, padding: 0, position: 'relative',
        cursor: disabled ? 'default' : 'pointer', flexShrink: 0,
        background: on ? 'var(--green)' : 'var(--border)',
        opacity: disabled ? 0.5 : 1, transition: 'background 160ms',
      }}
    >
      <span
        style={{
          position: 'absolute', top: 3, left: 3, width: 16, height: 16, borderRadius: '50%',
          background: '#fff', boxShadow: '0 1px 3px rgba(0,0,0,0.25)',
          transform: on ? 'translateX(16px)' : 'none', transition: 'transform 160ms',
        }}
      />
    </button>
  );
}
