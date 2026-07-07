// LastOS · Skeleton Brand Kit — app root.
// LOCKED STRUCTURE — do not change per solution. Only swap nav LABELS + data.
// Rail 1 = collapsed main LastOS nav (los logo). Rail 2 = this workspace's
// sub-nav (same .sb style). Then topbar · content · bottombar.

// Workspace pages — rename labels per solution; keep 3 views + the views map.
const NAV = [
  { id: 'sources', label: 'Quellen',            icon: 'globe',    view: 'SourcesView' },
  { id: 'library', label: 'Bibliothek & Rahmen', icon: 'database', view: 'LibraryView' },
  { id: 'board',   label: 'Board',               icon: 'grid',     view: 'BoardView', badge: '10' },
];

// Canonical LastOS main categories (don't change).
const MAIN_NAV = [
  { id: 'aktiv',      label: 'Aktiv',        icon: 'grid' },
  { id: 'agents',     label: 'Multi-Agents', icon: 'users', active: true },
  { id: 'connectors', label: 'Connectors',   icon: 'link' },
];

/* ---- Rail 1: collapsed main LastOS navigation ---- */
function MainRail({ open, onToggle }) {
  return (
    <aside className={"sb lo-rail" + (open ? " open" : "")}>
      <div className="lo-rail-top">
        {open
          ? <span className="sb-wordmark" role="img" aria-label="LastOS" />
          : <img className="sk-logo" src={(window.__resources && window.__resources.losLogo) || "los-logo.png"} alt="LastOS" />}
        <button className="sk-collapse" onClick={onToggle} title={open ? 'Einklappen' : 'Ausklappen'} aria-label="Hauptmenü ein-/ausklappen">
          <Ic name={open ? 'chevron-left' : 'chevron-right'} size={15} />
        </button>
      </div>
      <button className="sb-cta" title="Workflow / Agent"><Ic name="plus" size={13} /><span className="sk-lbl">Workflow / Agent</span></button>
      <nav className="sb-nav">
        {MAIN_NAV.map(n => (
          <button key={n.id} className={"sb-item" + (n.active ? " active" : "")} title={n.label}>
            <Ic name={n.icon} size={17} />
            <span className="sk-lbl" style={{ flex: 1, textAlign: 'left' }}>{n.label}</span>
          </button>
        ))}
      </nav>
      <div className="sb-user" title="Account">
        <span className="av">RV</span>
        <div className="who sk-lbl"><span className="name">Vorname Name</span><span className="role">Organisation</span></div>
        <Ic name="more" size={14} style={{ color: 'var(--ink-faint)' }} className="sk-lbl" />
      </div>
    </aside>
  );
}

/* ---- Rail 2: this workspace's sub-nav (same .sb style) ---- */
function WorkspaceRail({ active, onNav }) {
  return (
    <aside className="sb sk-ws">
      <div className="sk-ws-head">
        <span className="sk-ws-kicker"><Ic name="users" size={12} /> Multi-Agents</span>
        <div className="sk-ws-title">Workspace</div>
        <div className="sk-ws-tag">Skeleton</div>
      </div>
      <button className="sb-cta"><Ic name="plus" size={13} /> Neuer Vorgang</button>
      <nav className="sb-nav">
        {NAV.map(n => (
          <button key={n.id} className={"sb-item" + (active === n.id ? " active" : "")} onClick={() => onNav(n.id)} title={n.label}>
            <Ic name={n.icon} size={17} />
            <span style={{ flex: 1, textAlign: 'left' }}>{n.label}</span>
            {n.badge && <span className="sk-navbadge">{n.badge}</span>}
          </button>
        ))}
      </nav>
      <div className="sk-flow-wrap">
        <div className="sk-sb-section">Pipeline-Flow</div>
        <div className="sk-flow">
          {['Quelle', 'Rahmen', 'Eintrag', 'Aktion', 'Abschluss'].map((s, i, a) => (
            <React.Fragment key={s}>
              <span className="sk-flow-step">{s}</span>
              {i < a.length - 1 && <span className="sk-flow-arr"><Ic name="chevron-right" size={11} /></span>}
            </React.Fragment>
          ))}
        </div>
      </div>
    </aside>
  );
}

function ThemeToggle({ theme, onChange }) {
  return (
    <div className="theme-toggle">
      <span className="tt-label">Theme</span>
      {['light', 'dark'].map(m => (
        <button key={m} className={theme === m ? 'on' : ''} onClick={() => onChange(m)}>
          <Ic name={m === 'light' ? 'sun' : 'moon'} size={13} />{m === 'light' ? 'Light' : 'Dark'}
        </button>
      ))}
    </div>
  );
}

const VIEWS = { SourcesView, LibraryView, BoardView };

function SkeletonApp() {
  const [active, setActive] = React.useState(() => localStorage.getItem('sk-nav') || 'sources');
  const [theme, setTheme] = React.useState(() => localStorage.getItem('lastos-kit-theme') || 'light');
  const [mainOpen, setMainOpen] = React.useState(() => localStorage.getItem('sk-mainopen') === '1');
  React.useEffect(() => {
    if (theme === 'dark') document.body.dataset.theme = 'dark'; else delete document.body.dataset.theme;
    localStorage.setItem('lastos-kit-theme', theme);
  }, [theme]);
  React.useEffect(() => { localStorage.setItem('sk-nav', active); }, [active]);
  React.useEffect(() => { localStorage.setItem('sk-mainopen', mainOpen ? '1' : '0'); }, [mainOpen]);

  const nav = NAV.find(n => n.id === active) || NAV[0];
  const View = VIEWS[nav.view];

  return (
    <React.Fragment>
      <div className={"shell sk-shell" + (mainOpen ? " mainopen" : "")}>
        <MainRail open={mainOpen} onToggle={() => setMainOpen(o => !o)} />
        <WorkspaceRail active={active} onNav={setActive} />
        <div className="main">
          <header className="topbar">
            <div className="crumb">
              <span className="mono">MULTI-AGENTS</span>
              <Ic name="chevron-right" size={13} style={{ color: 'var(--ink-faint)' }} />
              <span>Workspace</span>
              <Ic name="chevron-right" size={13} style={{ color: 'var(--ink-faint)' }} />
              <span style={{ color: 'var(--ink-mid)', fontWeight: 500 }}>{nav.label}</span>
            </div>
            <input className="search" placeholder="Eintrag, Organisation oder Ort suchen…" />
            <div className="top-right">
              <button className="icon-btn has-dot" aria-label="Benachrichtigungen"><Ic name="bell" size={16} /></button>
              <button className="icon-btn" aria-label="Einstellungen"><Ic name="settings" size={16} /></button>
            </div>
          </header>
          <main className="content" key={active}>
            <View />
          </main>
          <footer className="bottombar">
            <div className="heartbeat"><span className="dot" /> 4 Quellen live · letzter Lauf vor 1 Min</div>
            <div className="spacer" style={{ flex: 1 }} />
            <div className="link">Sync</div>
            <div className="link">CRM</div>
            <div className="link">Audit Log</div>
          </footer>
        </div>
      </div>
      <ThemeToggle theme={theme} onChange={setTheme} />
    </React.Fragment>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<SkeletonApp />);
