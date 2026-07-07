import React from 'react';

/**
 * MatchBar — horizontal score meter + percent. Color steps by value:
 * ≥85 green, ≥70 amber, else muted.
 */
export function MatchBar({ value, w = 46 }) {
  const tone = value >= 85 ? 'var(--green)' : value >= 70 ? 'var(--amber)' : 'var(--ink-soft)';
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
      <span style={{ width: w, height: 5, borderRadius: 999, background: 'var(--hover)', overflow: 'hidden' }}>
        <span style={{ display: 'block', width: value + '%', height: '100%', background: tone, borderRadius: 999 }} />
      </span>
      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, fontWeight: 600, color: tone }}>{value}%</span>
    </span>
  );
}
