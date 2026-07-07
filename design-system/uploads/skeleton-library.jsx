// LastOS · Skeleton Brand Kit — Page 2: Library & Frame.
// The Frame (value range, category multi-select, regions, criteria) defines
// which incoming records qualify. Reference library + auto-filled templates
// with field-mapping that drives generated files.

function TemplatePreview({ tpl, onClose }) {
  return (
    <div className="sk-modal-backdrop" onClick={onClose}>
      <div className="sk-modal" onClick={e => e.stopPropagation()}>
        <div className="sk-xls-head">
          <span className="sk-xls-fileic"><Ic name="file-text" size={18} /></span>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 700, fontSize: 14 }}>{tpl.file}</div>
            <div style={{ fontSize: 11.5, color: 'var(--ink-faint)' }}>{tpl.auto} Felder automatisch befüllt</div>
          </div>
          <button className="icon-btn" onClick={onClose} aria-label="Schliessen"><Ic name="x" size={16} /></button>
        </div>
        <div className="sk-xls-scroll">
          <table className="sk-xls">
            <thead><tr><th className="sk-xls-corner"></th><th>A</th><th>B</th></tr></thead>
            <tbody>
              <tr><th>1</th><td className="sk-xls-title" colSpan={2}>{tpl.name}</td></tr>
              {tpl.fields.map(([k, src], i) => (
                <tr key={i}>
                  <th>{i + 2}</th>
                  <td className="sk-xls-key">{k}</td>
                  <td className="sk-xls-val">{src === 'manuell' ? <span className="sk-xls-cnote">— manuell —</span> : <span className="mono" style={{ color: 'var(--rust)' }}>{'{' + src + '}'}</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="sk-xls-tabs"><span className="sk-xls-tab on">Blatt 1</span><span className="sk-xls-tab">Anhang</span></div>
      </div>
    </div>
  );
}

function FramePanel({ frame, setFrame }) {
  const toggleCat = (k) => setFrame(f => ({ ...f, cats: f.cats.includes(k) ? f.cats.filter(x => x !== k) : [...f.cats, k] }));
  const toggleReg = (k) => setFrame(f => ({ ...f, regions: f.regions.includes(k) ? f.regions.filter(x => x !== k) : [...f.regions, k] }));
  return (
    <div className="card" style={{ padding: 22 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
        <Ic name="sliders" size={18} style={{ color: 'var(--rust)' }} />
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700 }}>Rahmen</div>
      </div>
      <div style={{ fontSize: 12.5, color: 'var(--ink-mid)', lineHeight: 1.5 }}>Filter & Struktur für eingehende Datensätze. Treffer werden automatisch als „Neuer Eintrag" angelegt.</div>

      <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div className="sk-field">
          <span>Wertspanne</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span className="mono" style={{ fontSize: 12.5, fontWeight: 600 }}>{fmtShort(frame.valMin)}</span>
            <input className="sk-range" type="range" min={1_000_000} max={80_000_000} step={1_000_000} value={frame.valMax}
              onChange={e => setFrame(f => ({ ...f, valMax: +e.target.value }))} />
            <span className="mono" style={{ fontSize: 12.5, fontWeight: 600 }}>{fmtShort(frame.valMax)}</span>
          </div>
        </div>

        <div className="sk-field">
          <span>Kategorien</span>
          <div className="sk-chips">
            {SK_ALL_CAT_KEYS.map(k => <ChipSelect key={k} label={SK_CATS[k].label} icon={SK_CATS[k].icon} on={frame.cats.includes(k)} onClick={() => toggleCat(k)} />)}
          </div>
        </div>

        <div className="sk-field">
          <span>Regionen</span>
          <div className="sk-chips">
            {SK_ALL_REGIONS.map(k => <ChipSelect key={k} label={k} on={frame.regions.includes(k)} onClick={() => toggleReg(k)} />)}
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 14px', background: 'var(--surface-low)', border: '1px solid var(--border-soft)', borderRadius: 10 }}>
          <div><div style={{ fontWeight: 600, fontSize: 13 }}>Referenz erforderlich</div><div style={{ fontSize: 11.5, color: 'var(--ink-faint)' }}>Nur Treffer mit passender Referenz</div></div>
          <Toggle on={frame.refRequired} onClick={() => setFrame(f => ({ ...f, refRequired: !f.refRequired }))} />
        </div>
      </div>
    </div>
  );
}

function LibraryView() {
  const [frame, setFrame] = React.useState(SK_DEFAULT_FRAME);
  const [q, setQ] = React.useState('');
  const [preview, setPreview] = React.useState(null);

  const refs = SK_LIBRARY.filter(r => r.name.toLowerCase().includes(q.toLowerCase()) || r.loc.toLowerCase().includes(q.toLowerCase()));

  return (
    <React.Fragment>
      <PageHeader
        eyebrow="Wissen & Bibliothek"
        title="Bibliothek & Rahmen"
        subtitle="Der Rahmen entscheidet, welche eingehenden Datensätze zu Einträgen werden. Referenzen und Vorlagen treiben die generierten Dateien."
      />

      <div style={{ display: 'grid', gridTemplateColumns: '380px 1fr', gap: 20, alignItems: 'start' }}>
        <FramePanel frame={frame} setFrame={setFrame} />

        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
              <SectionTitle note={`· ${refs.length}`}>Referenz-Bibliothek</SectionTitle>
              <div className="sk-inline-search">
                <Ic name="search" size={14} style={{ color: 'var(--ink-faint)' }} />
                <input value={q} onChange={e => setQ(e.target.value)} placeholder="Referenz suchen…" />
              </div>
            </div>
            <div style={{ background: 'var(--surface)', border: '1px solid var(--border-soft)', borderRadius: 'var(--radius)', overflow: 'hidden' }}>
              <div className="sk-pf-head" style={{ gridTemplateColumns: '26px 1fr 120px 90px 110px' }}>
                <span></span><span>Referenz</span><span>Kategorie</span><span>Jahr</span><span style={{ textAlign: 'right' }}>Wert</span>
              </div>
              {refs.map(r => {
                const t = SK_CATS[r.cat];
                return (
                  <div key={r.id} className="sk-pf-row" style={{ gridTemplateColumns: '26px 1fr 120px 90px 110px', borderTop: '1px solid var(--border-soft)' }}>
                    <span className="sk-pf-ic" style={{ background: `color-mix(in srgb, var(--${t.tone === 'plain' ? 'ink-soft' : t.tone}) 14%, transparent)`, color: `var(--${t.tone === 'plain' ? 'ink-mid' : t.tone})` }}><Ic name={t.icon} size={14} /></span>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span style={{ fontWeight: 600, fontSize: 13 }}>{r.name}</span>
                        {r.award && <span className="sk-pf-award"><Ic name="star" size={11} />{r.award}</span>}
                      </div>
                      <div style={{ fontSize: 11.5, color: 'var(--ink-faint)', marginTop: 2 }}>{r.role} · {r.loc}</div>
                    </div>
                    <div><CatBadge cat={r.cat} /></div>
                    <span className="mono" style={{ fontSize: 12.5, color: 'var(--ink-mid)' }}>{r.year}</span>
                    <span className="mono" style={{ fontSize: 12.5, fontWeight: 600, textAlign: 'right' }}>{fmtShort(r.value)}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div>
            <SectionTitle note="· automatisch befüllt">Vorlagen</SectionTitle>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 14 }}>
              {SK_TEMPLATES.map(t => (
                <div key={t.id} className="card" style={{ padding: 18 }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                    <span className="sk-tpl-ic"><Ic name={t.icon} size={18} /></span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontWeight: 700, fontSize: 14 }}>{t.name}</div>
                      <div style={{ fontSize: 12, color: 'var(--ink-mid)', marginTop: 3, lineHeight: 1.45 }}>{t.desc}</div>
                    </div>
                    <span className="mono" style={{ fontSize: 10.5, color: 'var(--green)', background: 'var(--green-tint)', padding: '2px 8px', borderRadius: 999, whiteSpace: 'nowrap' }}>{t.auto} auto</span>
                  </div>
                  <button className="sk-doc-chip" onClick={() => setPreview(t)}>
                    <span className="sk-file-ext" style={{ color: 'var(--green)', borderColor: 'color-mix(in srgb, var(--green) 36%, transparent)' }}>{t.file.split('.').pop().toUpperCase()}</span>
                    <span className="sk-file-name">{t.file}</span>
                    <span className="sk-tpl-open"><Ic name="external" size={12} />Vorschau</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {preview && <TemplatePreview tpl={preview} onClose={() => setPreview(null)} />}
    </React.Fragment>
  );
}

window.LibraryView = LibraryView;
