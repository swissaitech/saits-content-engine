import React from 'react';
import { Icon } from '../core/Icon.jsx';

const EXT_COLORS = { PDF: 'var(--error)', XLSX: 'var(--green)', DOCX: 'var(--rust)', DWG: 'var(--amber)', IFC: 'var(--amber)' };

/**
 * FileChip — a downloadable file row: color-coded extension tag, name,
 * optional size, download glyph. Border becomes accent on hover.
 */
export function FileChip({ name, kind, size, onClick }) {
  const ext = (kind || name.split('.').pop()).toUpperCase();
  const col = EXT_COLORS[ext] || 'var(--ink-mid)';
  const [hover, setHover] = React.useState(false);
  return (
    <button
      type="button"
      onClick={onClick}
      title={name}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: 'flex', alignItems: 'center', gap: 10, padding: '8px 12px', borderRadius: 8,
        cursor: 'pointer', width: '100%', textAlign: 'left', background: 'var(--surface)',
        border: '1px solid ' + (hover ? 'var(--rust)' : 'var(--border-soft)'), transition: 'border-color 120ms',
      }}
    >
      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9.5, fontWeight: 600, padding: '2px 5px', borderRadius: 4, border: '1px solid', color: col, borderColor: 'color-mix(in srgb,' + col + ' 36%, transparent)', flexShrink: 0 }}>{ext}</span>
      <span style={{ flex: 1, minWidth: 0, fontSize: 12.5, color: 'var(--ink)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{name}</span>
      {size && <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--ink-faint)', flexShrink: 0 }}>{size}</span>}
      <Icon name="download" size={13} style={{ color: 'var(--ink-faint)' }} />
    </button>
  );
}
