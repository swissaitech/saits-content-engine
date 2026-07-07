import React from 'react';

/**
 * DataTable — grid-driven table. `cols` define layout; cells render either
 * via `renderCell(row,col)` or fall back to row[col.key].
 * col: { key, label, align?, mono?, grow?, width? }
 */
export function DataTable({ cols, rows, renderCell }) {
  const tmpl = cols.map(c => c.width ? c.width : (c.grow ? c.grow + 'fr' : '1fr')).join(' ');
  return (
    <div style={{ background: 'var(--surface)', border: '1px solid var(--border-soft)', borderRadius: 'var(--radius)', overflow: 'hidden' }}>
      <div style={{ display: 'grid', gridTemplateColumns: tmpl, padding: '12px 18px', background: 'var(--hover)', fontSize: 11, fontFamily: 'var(--font-mono)', letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--ink-faint)' }}>
        {cols.map((c, i) => <div key={i} style={{ textAlign: c.align || 'left' }}>{c.label}</div>)}
      </div>
      {rows.map((r, ri) => (
        <div key={ri} style={{ display: 'grid', gridTemplateColumns: tmpl, padding: '14px 18px', borderTop: '1px solid var(--border-soft)', alignItems: 'center', fontSize: 13 }}>
          {cols.map((c, ci) => (
            <div key={ci} style={{ textAlign: c.align || 'left', color: c.mono ? 'var(--ink-mid)' : undefined, fontFamily: c.mono ? 'var(--font-mono)' : undefined, fontSize: c.mono ? 11.5 : undefined }}>
              {renderCell ? renderCell(r, c) : r[c.key]}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
