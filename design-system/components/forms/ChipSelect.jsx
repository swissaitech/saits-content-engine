import React from 'react';
import { Icon } from '../core/Icon.jsx';

/**
 * ChipSelect — pill-shaped multi-select chip. When `on`, fills with the
 * accent and shows a check; otherwise shows its optional icon.
 */
export function ChipSelect({ label, on = false, onClick, icon }) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 6, height: 30, padding: '0 12px',
        borderRadius: 999, cursor: 'pointer', fontFamily: 'var(--font-body)', fontSize: 12.5, fontWeight: 500,
        transition: 'all 120ms',
        background: on ? 'var(--rust)' : 'var(--surface-low)',
        border: '1px solid ' + (on ? 'var(--rust)' : 'var(--border-soft)'),
        color: on ? 'var(--app-bg)' : 'var(--ink-mid)',
      }}
    >
      {on && <Icon name="check" size={12} />}
      {icon && !on && <Icon name={icon} size={12} />}
      {label}
    </button>
  );
}
