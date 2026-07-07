import React from 'react';
import { Icon } from '../core/Icon.jsx';

/**
 * MetricCard — a single KPI: label + optional icon, big display numeral,
 * and an optional delta (green up / red down).
 */
export function MetricCard({ label, value, delta, deltaTone, icon }) {
  return (
    <div className="card" style={{ padding: 18 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, fontSize: 12.5, color: 'var(--ink-mid)' }}>
        <span>{label}</span>
        {icon && <Icon name={icon} size={14} style={{ color: 'var(--ink-faint)' }} />}
      </div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 36, fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1 }}>{value}</div>
        {delta && (
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, fontWeight: 600, color: deltaTone === 'down' ? 'var(--error)' : 'var(--green)' }}>{delta}</div>
        )}
      </div>
    </div>
  );
}
