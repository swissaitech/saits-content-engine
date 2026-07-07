// LastOS · Skeleton Brand Kit — shared composition primitives.
// Neutral copy of the LastOS agent kit: every page is built from THESE blocks
// so each new "solution" inherits the exact same style. Loaded after lastos-icons.js.

/* ---------- icon bridge (uses LOIcons) ---------- */
function Ic({ name, size = 16, style }) {
  return (
    <span
      style={{ display: 'inline-flex', width: size, height: size, ...style }}
      dangerouslySetInnerHTML={{ __html: (window.LOIcons ? LOIcons.svg(name, size) : '') }}
    />
  );
}

/* ---------- primitives shared by every view ---------- */
function Pill({ tone, mono, children }) {
  return <span className={"pill" + (tone ? " " + tone : "")} style={mono ? { fontFamily: 'var(--font-mono)' } : null}>
    {tone && tone !== 'plain' && <span className="d" />}{children}
  </span>;
}

function PageHeader({ eyebrow, title, subtitle, right }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 20, marginBottom: 24 }}>
      <div>
        {eyebrow && <div className="page-eyebrow"><span className="d" />{eyebrow}</div>}
        <h1 className="page-title" style={{ marginTop: eyebrow ? 6 : 0 }}>{title}</h1>
        {subtitle && <div className="page-subtitle" style={{ maxWidth: 620 }}>{subtitle}</div>}
      </div>
      {right && <div style={{ display: 'flex', gap: 10, flexShrink: 0, paddingTop: 4 }}>{right}</div>}
    </div>
  );
}

function Btn({ kind = 'secondary', icon, iconRight, children, ...rest }) {
  return (
    <button className={"btn " + kind} {...rest}>
      {icon && <Ic name={icon} size={14} />}{children}{iconRight && <Ic name={iconRight} size={14} />}
    </button>
  );
}

function MetricCard({ label, value, delta, deltaTone, icon }) {
  return (
    <div className="card" style={{ padding: 18 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, fontSize: 12.5, color: 'var(--ink-mid)' }}>
        <span>{label}</span>{icon && <Ic name={icon} size={14} style={{ color: 'var(--ink-faint)' }} />}
      </div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 36, fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1 }}>{value}</div>
        {delta && <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, fontWeight: 600, color: deltaTone === 'down' ? 'var(--error)' : 'var(--green)' }}>{delta}</div>}
      </div>
    </div>
  );
}

// Generic, grid-driven data table. cols: [{key,label,align,mono,grow,width}]
function DataTable({ cols, rows, renderCell }) {
  const tmpl = cols.map(c => c.width ? c.width : (c.grow ? `${c.grow}fr` : '1fr')).join(' ');
  return (
    <div style={{ background: 'var(--surface)', border: '1px solid var(--border-soft)', borderRadius: 'var(--radius)', overflow: 'hidden' }}>
      <div style={{ display: 'grid', gridTemplateColumns: tmpl, padding: '12px 18px', background: 'var(--hover)', fontSize: 11, fontFamily: 'var(--font-mono)', letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--ink-faint)' }}>
        {cols.map((c, i) => <div key={i} style={{ textAlign: c.align || 'left' }}>{c.label}</div>)}
      </div>
      {rows.map((r, ri) => (
        <div key={ri} className="dt-row" style={{ display: 'grid', gridTemplateColumns: tmpl, padding: '14px 18px', borderTop: '1px solid var(--border-soft)', alignItems: 'center', fontSize: 13 }}>
          {cols.map((c, ci) => (
            <div key={ci} className={c.mono ? 'mono' : ''} style={{ textAlign: c.align || 'left', color: c.mono ? 'var(--ink-mid)' : null }}>
              {renderCell ? renderCell(r, c) : r[c.key]}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

function SectionTitle({ children, note }) {
  return <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, letterSpacing: '-0.01em', margin: '4px 0 16px' }}>
    {children}{note && <span style={{ color: 'var(--ink-faint)', fontWeight: 400, fontFamily: 'var(--font-body)', fontSize: 14 }}> {note}</span>}
  </div>;
}

function ActionBar({ children }) {
  return <div className="action-bar">{children}</div>;
}

/* ---------- status vocabulary ---------- */
const AGENT_STATUS = {
  running: { dot: 'var(--amber)', label: 'Läuft', tone: 'amber' },
  review:  { dot: 'var(--rust)',  label: 'Review', tone: 'rust' },
  idle:    { dot: 'var(--ink-ghost)', label: 'Bereit', tone: 'plain' },
  ok:      { dot: 'var(--green)', label: 'Aktiv', tone: 'green' },
};

Object.assign(window, { Ic, Pill, PageHeader, Btn, MetricCard, DataTable, SectionTitle, ActionBar, AGENT_STATUS });
