import React from 'react';

/**
 * Pill — compact status/category badge with an optional leading dot.
 * Tones map to the categorical palette: rust (accent), green, amber, plain.
 */
export function Pill({ tone = 'plain', mono, children }) {
  return (
    <span className={'pill' + (tone && tone !== 'plain' ? ' ' + tone : '')} style={mono ? { fontFamily: 'var(--font-mono)' } : undefined}>
      {tone && tone !== 'plain' && <span className="d" />}
      {children}
    </span>
  );
}
