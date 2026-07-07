// LastOS · Skeleton Brand Kit — Page 3: Board (kanban + drawer).
// Sales/processing pipeline; drag cards between stages. The drawer carries
// record data, generated files, a prepared (editable) message, action buttons
// and mirror toggles for external connectors.

function ItemCard({ item, onOpen, onDragStart }) {
  const t = SK_CATS[item.cat];
  return (
    <div className="sk-card" draggable onDragStart={e => onDragStart(e, item.id)} onClick={() => onOpen(item)}>
      <div className="sk-card-flag" style={{ color: `var(--${t.tone === 'plain' ? 'ink-mid' : t.tone})` }}>
        <Ic name={t.icon} size={13} />{t.label}
      </div>
      <div style={{ fontWeight: 600, fontSize: 13.5, lineHeight: 1.25 }}>{item.title}</div>
      <div style={{ fontSize: 11.5, color: 'var(--ink-faint)', marginTop: 4 }}>{item.org} · {item.loc}</div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 12 }}>
        <span className="mono" style={{ fontSize: 12, fontWeight: 600 }}>{fmtShort(item.value)}</span>
        <MatchBar value={item.match} w={36} />
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 10, paddingTop: 10, borderTop: '1px solid var(--border-soft)' }}>
        <span className="mono" style={{ fontSize: 10.5, color: 'var(--ink-faint)' }}>{item.id}</span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          {item.files.length > 0 && <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 10.5, color: 'var(--ink-faint)' }}><Ic name="folder" size={11} />{item.files.length}</span>}
          <span className="sk-ava" style={{ width: 22, height: 22, fontSize: 9.5 }}>{item.owner}</span>
        </span>
      </div>
    </div>
  );
}

function ItemDrawer({ item, onClose }) {
  const [tab, setTab] = React.useState('overview');
  const [msg, setMsg] = React.useState('');
  const [mirrors, setMirrors] = React.useState({ planner: true, crm: false });
  React.useEffect(() => {
    if (item) { setTab('overview'); setMsg(`Guten Tag ${item.contact.name},\n\nwir haben „${item.title}" (${item.org}) erfasst und möchten unser Interesse anmelden.\n\nFreundliche Grüsse`); }
  }, [item]);
  if (!item) return null;
  const t = SK_CATS[item.cat];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div className="sk-drawer-head">
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
          <span className="sk-card-flag" style={{ color: `var(--${t.tone === 'plain' ? 'ink-mid' : t.tone})`, margin: 0 }}><Ic name={t.icon} size={13} />{t.label}</span>
          <button className="icon-btn" onClick={onClose} aria-label="Schliessen"><Ic name="x" size={18} /></button>
        </div>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 23, fontWeight: 700, letterSpacing: '-0.01em', lineHeight: 1.15, margin: '8px 0 0' }}>{item.title}</h2>
        <div style={{ fontSize: 13, color: 'var(--ink-mid)', marginTop: 6 }}>{item.org} · {item.loc}</div>
        <div style={{ display: 'flex', gap: 8, marginTop: 14, flexWrap: 'wrap' }}>
          <span className="sk-stat"><span className="sk-stat-l">Wert</span>{fmtShort(item.value)}</span>
          <span className="sk-stat"><span className="sk-stat-l">Schwelle</span>{fmtShort(item.threshold)}</span>
          <span className="sk-stat"><span className="sk-stat-l">Treffer</span>{item.match}%</span>
          <span className="sk-stat"><span className="sk-stat-l">Frist</span>{item.date}</span>
        </div>
      </div>
      <div className="sk-drawer-tabs">
        {[['overview', 'Übersicht'], ['files', 'Dateien'], ['message', 'Nachricht']].map(([id, lbl]) => (
          <button key={id} className={"sk-dtab" + (tab === id ? " on" : "")} onClick={() => setTab(id)}>{lbl}</button>
        ))}
      </div>
      <div className="sk-drawer-body">
        {tab === 'overview' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div className="sk-contact">
              <span className="sk-ava">{item.contact.name.split(' ').map(p => p[0]).join('').slice(0, 2)}</span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 600, fontSize: 13 }}>{item.contact.name}</div>
                <div style={{ fontSize: 11.5, color: 'var(--ink-faint)' }}>{item.contact.role}</div>
              </div>
              <a className="mono" href={`mailto:${item.contact.email}`} style={{ fontSize: 11.5, color: 'var(--rust)' }}>{item.contact.email}</a>
            </div>
            <div>
              <div className="sk-kv-label" style={{ marginBottom: 8 }}>Externe Spiegelung</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div className="sk-mirror">
                  <span className="sk-mirror-ic"><Ic name="grid" size={17} /></span>
                  <div style={{ flex: 1 }}><div style={{ fontWeight: 600, fontSize: 13 }}>Task-Board</div><div style={{ fontSize: 11.5, color: 'var(--ink-faint)' }}>Aufgabe spiegeln</div></div>
                  <Toggle on={mirrors.planner} onClick={() => setMirrors(m => ({ ...m, planner: !m.planner }))} />
                </div>
                <div className="sk-mirror">
                  <span className="sk-mirror-ic"><Ic name="users" size={17} /></span>
                  <div style={{ flex: 1 }}><div style={{ fontWeight: 600, fontSize: 13 }}>CRM</div><div style={{ fontSize: 11.5, color: 'var(--ink-faint)' }}>Kontakt & Vorgang spiegeln</div></div>
                  <Toggle on={mirrors.crm} onClick={() => setMirrors(m => ({ ...m, crm: !m.crm }))} />
                </div>
              </div>
            </div>
          </div>
        )}
        {tab === 'files' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div className="sk-kv-label" style={{ marginBottom: 4 }}>Generierte Dateien</div>
            {item.files.map((f, i) => <FileChip key={i} name={f} />)}
            {item.files.length === 0 && <div style={{ color: 'var(--ink-faint)', fontSize: 13 }}>Noch keine Dateien generiert.</div>}
          </div>
        )}
        {tab === 'message' && (
          <div className="sk-field">
            <span>Vorbereitete Nachricht</span>
            <textarea className="sk-input sk-textarea" style={{ minHeight: 220 }} value={msg} onChange={e => setMsg(e.target.value)} />
          </div>
        )}
      </div>
      <div className="sk-drawer-foot">
        <Btn kind="primary" icon="send">Anfrage senden</Btn>
        <Btn icon="calendar">Termin vereinbaren</Btn>
        <div style={{ flex: 1 }} />
        <Btn icon="more" aria-label="Mehr" />
      </div>
    </div>
  );
}

function BoardView() {
  const [items, setItems] = React.useState(SK_ITEMS);
  const [drag, setDrag] = React.useState(null);
  const [over, setOver] = React.useState(null);
  const [open, setOpen] = React.useState(null);

  const onDragStart = (e, id) => { setDrag(id); e.dataTransfer.effectAllowed = 'move'; };
  const onDrop = (stageId) => {
    if (drag) setItems(it => it.map(i => i.id === drag ? { ...i, stage: stageId } : i));
    setDrag(null); setOver(null);
  };

  return (
    <React.Fragment>
      <PageHeader
        eyebrow="Board"
        title="Vorgangs-Board"
        subtitle="Pipeline der erfassten Einträge. Karten zwischen Phasen ziehen; öffnen für Daten, Dateien, Nachricht und externe Spiegelung."
        right={<Btn kind="primary" icon="plus">Neuer Eintrag</Btn>}
      />
      <div className="sk-board">
        {SK_STAGES.map(st => {
          const cards = items.filter(i => i.stage === st.id);
          return (
            <div key={st.id} className={"sk-col" + (over === st.id ? " over" : "")}
              onDragOver={e => { e.preventDefault(); setOver(st.id); }}
              onDragLeave={() => setOver(o => o === st.id ? null : o)}
              onDrop={() => onDrop(st.id)}>
              <div className="sk-col-head">
                <Pill tone={st.tone}>{st.name}</Pill>
                <span className="sk-col-count">{cards.length}</span>
              </div>
              <div className="sk-col-body">
                {cards.map(c => <ItemCard key={c.id} item={c} onOpen={setOpen} onDragStart={onDragStart} />)}
                {cards.length === 0 && <div className="sk-col-empty">Hierher ziehen</div>}
              </div>
            </div>
          );
        })}
      </div>
      <Drawer open={!!open} onClose={() => setOpen(null)} width={540}>
        <ItemDrawer item={open} onClose={() => setOpen(null)} />
      </Drawer>
    </React.Fragment>
  );
}

window.BoardView = BoardView;
