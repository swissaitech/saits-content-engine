// LastOS · Skeleton Brand Kit — Page 1: Sources (master/detail).
// Master list of connectors with on/off toggles; selecting one lists the
// records from its DB. Each row expands to all fields + contact + documents.

function SourceRow({ s, active, onSelect, onToggle }) {
  const st = SK_CATS; // unused, kept for parity
  return (
    <div className={"sk-srow" + (active ? " active" : "")} onClick={() => onSelect(s.id)}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
        <span className="sk-src-ic" style={{ background: s.provider ? 'var(--amber-tint)' : 'var(--rust-tint)', color: s.provider ? 'var(--amber)' : 'var(--rust)' }}>
          <Ic name={s.provider ? 'link' : 'globe'} size={17} />
        </span>
        <div style={{ minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontWeight: 600, fontSize: 13.5 }}>{s.name}</span>
            <RegionBadge region={s.region} />
          </div>
          <div className="mono" style={{ fontSize: 11, color: 'var(--ink-faint)', marginTop: 3 }}>{s.host} · {s.kind}</div>
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexShrink: 0 }}>
        <div style={{ textAlign: 'right' }}>
          <div className="mono" style={{ fontSize: 13, fontWeight: 600 }}>{s.total}</div>
          <div style={{ fontSize: 10, color: 'var(--ink-faint)' }}>Einträge</div>
        </div>
        {s.on
          ? <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 11, color: 'var(--green)', fontWeight: 600 }}><span className="sk-live-dot" />live</span>
          : <span style={{ fontSize: 11, color: 'var(--ink-faint)' }}>pausiert</span>}
        <div onClick={(e) => e.stopPropagation()}><Toggle on={s.on} onClick={() => onToggle(s.id)} /></div>
      </div>
    </div>
  );
}

function RecordRow({ r, open, onToggle }) {
  const tmpl = '120px 1fr 150px 120px 96px 64px';
  return (
    <div style={{ borderTop: '1px solid var(--border-soft)' }}>
      <div className="sk-rec" style={{ gridTemplateColumns: tmpl }} onClick={onToggle}>
        <span className="mono" style={{ fontSize: 11.5, color: 'var(--ink-mid)' }}>{r.id}</span>
        <div style={{ minWidth: 0 }}>
          <div style={{ fontWeight: 600, fontSize: 13, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{r.title}</div>
          <div style={{ fontSize: 11.5, color: 'var(--ink-faint)', marginTop: 2 }}>{r.org} · {r.loc}</div>
        </div>
        <div><CatBadge cat={r.cat} /></div>
        <span className="mono" style={{ fontSize: 12.5, fontWeight: 600 }}>{fmtShort(r.value)}</span>
        <MatchBar value={r.match} />
        <span className="sk-chev" style={{ justifySelf: 'end', transform: open ? 'rotate(90deg)' : 'none' }}><Ic name="chevron-right" size={16} /></span>
      </div>
      {open && (
        <div className="sk-rec-detail">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginTop: 14 }}>
            {[['Frist', r.date], ['Attribut X', r.m1], ['Attribut Y', r.m2], ['Wert', fmtVal(r.value)]].map(([k, v]) => (
              <div key={k}><div className="sk-kv-label">{k}</div><div className="sk-kv-val">{v}</div></div>
            ))}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 18, marginTop: 18 }}>
            <div>
              <div className="sk-kv-label" style={{ marginBottom: 8 }}>Dokumente</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                {r.docs.map((d, i) => <FileChip key={i} name={d.name} kind={d.kind} size={d.size} />)}
              </div>
            </div>
            <div>
              <div className="sk-kv-label" style={{ marginBottom: 8 }}>Kontakt (erkannt)</div>
              <div className="sk-contact">
                <span className="sk-ava">{r.contact.name.split(' ').map(p => p[0]).join('').slice(0, 2)}</span>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontWeight: 600, fontSize: 13 }}>{r.contact.name}</div>
                  <div style={{ fontSize: 11.5, color: 'var(--ink-faint)' }}>{r.contact.role}</div>
                  <div className="mono" style={{ fontSize: 11.5, color: 'var(--rust)', marginTop: 3 }}>{r.contact.email}</div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
                <Btn kind="primary" icon="plus">Als Eintrag anlegen</Btn>
                <Btn icon="external">Öffnen</Btn>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function SourcesView() {
  const [sources, setSources] = React.useState(SK_SOURCES);
  const [active, setActive] = React.useState(SK_SOURCES[0].id);
  const [openRec, setOpenRec] = React.useState(null);

  const toggle = (id) => setSources(ss => ss.map(s => s.id === id ? { ...s, on: !s.on } : s));
  const src = sources.find(s => s.id === active);
  const recs = SK_RECORDS[active] || [];
  const liveCount = sources.filter(s => s.on).length;
  const todayCount = sources.reduce((a, s) => a + (s.on ? s.foundToday : 0), 0);

  return (
    <React.Fragment>
      <PageHeader
        eyebrow="Quellen"
        title="Quellen & Datenströme"
        subtitle="Verbundene Quellen mit Ein/Aus-Schalter. Wähle eine Quelle, um ihre Einträge zu sehen — jede Zeile lässt sich aufklappen."
        right={<Btn kind="primary" icon="plus">Quelle hinzufügen</Btn>}
      />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 24 }}>
        <MetricCard label="Quellen live" value={liveCount + '/' + sources.length} icon="globe" />
        <MetricCard label="Neu heute" value={todayCount} delta="+heute" icon="trending-up" />
        <MetricCard label="Einträge gesamt" value={sources.reduce((a, s) => a + s.total, 0).toLocaleString('de-CH')} icon="database" />
        <MetricCard label="Ø Trefferquote" value="84%" icon="target" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '380px 1fr', gap: 20, alignItems: 'start' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <SectionTitle>Quellen</SectionTitle>
          {sources.map(s => <SourceRow key={s.id} s={s} active={s.id === active} onSelect={setActive} onToggle={toggle} />)}
        </div>
        <div>
          <SectionTitle note={`· ${recs.length} Einträge`}>{src ? src.name : '—'}</SectionTitle>
          <div style={{ background: 'var(--surface)', border: '1px solid var(--border-soft)', borderRadius: 'var(--radius)', overflow: 'hidden' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr 150px 120px 96px 64px', padding: '12px 18px', background: 'var(--hover)', fontSize: 11, fontFamily: 'var(--font-mono)', letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--ink-faint)' }}>
              <span>ID</span><span>Datensatz</span><span>Kategorie</span><span>Wert</span><span>Treffer</span><span></span>
            </div>
            {recs.map(r => <RecordRow key={r.id} r={r} open={openRec === r.id} onToggle={() => setOpenRec(openRec === r.id ? null : r.id)} />)}
            {recs.length === 0 && <div style={{ padding: 40, textAlign: 'center', color: 'var(--ink-faint)', fontSize: 13 }}>Keine Einträge — Quelle pausiert.</div>}
          </div>
        </div>
      </div>
    </React.Fragment>
  );
}

window.SourcesView = SourcesView;
