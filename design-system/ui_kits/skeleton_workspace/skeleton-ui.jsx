// LastOS · Skeleton Brand Kit — shared helpers used by all three pages.

const fmtVal  = (n) => '€ ' + n.toLocaleString('de-CH').replace(/'/g, '\u2009');
const fmtShort = (n) => n >= 1e6 ? '€ ' + (n / 1e6).toFixed(1).replace('.0', '') + ' Mio' : '€ ' + Math.round(n / 1e3) + 'k';

function CatBadge({ cat }) {
  const t = SK_CATS[cat] || SK_CATS.arch;
  return <Pill tone={t.tone}>{t.label}</Pill>;
}

function RegionBadge({ region }) {
  const c = { R1: 'var(--rust)', R2: 'var(--amber)', R3: 'var(--green)' }[region] || 'var(--ink-mid)';
  return <span className="mono" style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 10.5, fontWeight: 600,
    color: c, background: 'color-mix(in srgb, ' + c + ' 12%, transparent)', padding: '2px 7px', borderRadius: 5, letterSpacing: '0.04em' }}>{region}</span>;
}

function MatchBar({ value, w = 46 }) {
  const tone = value >= 85 ? 'var(--green)' : value >= 70 ? 'var(--amber)' : 'var(--ink-soft)';
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
      <span style={{ width: w, height: 5, borderRadius: 999, background: 'var(--hover)', overflow: 'hidden' }}>
        <span style={{ display: 'block', width: value + '%', height: '100%', background: tone, borderRadius: 999 }} />
      </span>
      <span className="mono" style={{ fontSize: 11.5, fontWeight: 600, color: tone }}>{value}%</span>
    </span>
  );
}

function Toggle({ on, onClick }) {
  return (
    <button className={"sk-toggle" + (on ? " on" : "")} onClick={onClick} role="switch" aria-checked={on}>
      <span className="sk-knob" />
    </button>
  );
}

function ChipSelect({ label, on, onClick, icon }) {
  return (
    <button className={"sk-chip" + (on ? " on" : "")} onClick={onClick}>
      {on && <Ic name="check" size={12} />}{icon && !on && <Ic name={icon} size={12} />}{label}
    </button>
  );
}

function FileChip({ name, kind, size, onClick }) {
  const ext = (kind || name.split('.').pop()).toUpperCase();
  const col = { PDF: 'var(--error)', XLSX: 'var(--green)', DOCX: 'var(--rust)', DWG: 'var(--amber)', IFC: 'var(--amber)' }[ext] || 'var(--ink-mid)';
  return (
    <button className="sk-file" onClick={onClick} title={name}>
      <span className="sk-file-ext" style={{ color: col, borderColor: 'color-mix(in srgb,' + col + ' 36%, transparent)' }}>{ext}</span>
      <span className="sk-file-name">{name}</span>
      {size && <span className="sk-file-size mono">{size}</span>}
      <Ic name="download" size={13} style={{ color: 'var(--ink-faint)' }} />
    </button>
  );
}

function Drawer({ open, onClose, children, width = 540 }) {
  React.useEffect(() => {
    const h = (e) => { if (e.key === 'Escape') onClose(); };
    if (open) window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [open, onClose]);
  return (
    <React.Fragment>
      <div className={"sk-backdrop" + (open ? " show" : "")} onClick={onClose} />
      <aside className={"sk-drawer" + (open ? " show" : "")} style={{ width }}>{open && children}</aside>
    </React.Fragment>
  );
}

Object.assign(window, { fmtVal, fmtShort, CatBadge, RegionBadge, MatchBar, Toggle, ChipSelect, FileChip, Drawer });
