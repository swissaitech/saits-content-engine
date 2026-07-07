// LastOS · Skeleton Brand Kit — neutral mock data layer.
// THE ONLY FILE YOU SWAP per solution. Keep the SHAPES, replace the nouns.
// One shared dataset for all three pages. Exposed on window (SK_*) so each
// babel script can read it.

/* ============ Category vocabulary (drives color coding) ============ */
// Replace labels/icons per solution; keep 4–8 keys with a tone each.
const CATS = {
  core:    { label: 'Kategorie A', tone: 'green',  icon: 'layers' },
  ext:     { label: 'Kategorie B', tone: 'rust',   icon: 'grid' },
  ops:     { label: 'Kategorie C', tone: 'amber',  icon: 'briefcase' },
  arch:    { label: 'Kategorie D', tone: 'plain',  icon: 'database' },
  flow:    { label: 'Kategorie E', tone: 'green',  icon: 'refresh' },
  signal:  { label: 'Kategorie F', tone: 'rust',   icon: 'star' },
};

/* ============ Sources / Connectors (page 1 master list) ============ */
const SOURCES = [
  { id: 'src-a', name: 'Quelle Alpha',  region: 'R1', kind: 'Eingehender Datenstrom',  host: 'alpha.example.com',
    on: true,  status: 'live',   foundToday: 7,  total: 412, every: '15 Min', last: 'vor 4 Min' },
  { id: 'src-b', name: 'Quelle Beta',   region: 'R1', kind: 'Externer Feed',           host: 'beta.example.com',
    on: true,  status: 'live',   foundToday: 3,  total: 189, every: '30 Min', last: 'vor 12 Min' },
  { id: 'src-c', name: 'Quelle Gamma',  region: 'R2', kind: 'Öffentliches Register',    host: 'gamma.example.org',
    on: true,  status: 'live',   foundToday: 11, total: 837, every: '1 Std',  last: 'vor 22 Min' },
  { id: 'src-d', name: 'Quelle Delta',  region: 'R2', kind: 'Sekundärer Feed',          host: 'delta.example.org',
    on: false, status: 'paused', foundToday: 0,  total: 256, every: '1 Std',  last: 'vor 2 Tagen' },
  { id: 'src-x', name: 'Provider X',    region: 'R3', kind: 'API · Webhook-Pipeline',   host: 'api.providerx.io',
    on: true,  status: 'live',   foundToday: 5,  total: 143, every: 'Webhook', last: 'vor 1 Min', provider: true },
];

/* ============ Records per source (the DB behind each source) ============ */
function doc(name, kind, size) { return { name, kind, size }; }
function rec(id, title, org, loc, cat, value, date, m1, m2, contact, match, docs) {
  return { id, title, org, loc, cat, value, date, m1, m2, contact, match, docs };
}
const RECORDS = {
  'src-a': [
    rec('A-7781', 'Datensatz Eichmatt', 'Organisation Zug', 'Standort R1-01', 'core', 18_400_000, '2026-07-14',
      'Attribut X', 'Attribut Y',
      { name: 'Markus Brunner', role: 'Ansprechpartner', email: 'm.brunner@example.com', phone: '+41 41 728 21 00' },
      92, [doc('Dokument_A.pdf','PDF','2.4 MB'), doc('Tabelle_A.xlsx','XLSX','88 KB'), doc('Plan_A.dwg','DWG','5.1 MB')]),
    rec('A-7769', 'Datensatz Horgen', 'Organisation Horgen', 'Standort R1-02', 'arch', 6_200_000, '2026-06-30',
      'Attribut X', 'Attribut Y',
      { name: 'Sandra Keller', role: 'Ansprechpartner', email: 's.keller@example.com', phone: '+41 44 728 11 00' },
      78, [doc('Dokument_B.pdf','PDF','1.8 MB'), doc('Anhang_B.pdf','PDF','12.0 MB')]),
    rec('A-7742', 'Datensatz Seefeld', 'Organisation Zürich', 'Standort R1-03', 'flow', 24_800_000, '2026-08-05',
      'Attribut X', 'Attribut Y',
      { name: 'Thomas Vogt', role: 'Ansprechpartner', email: 't.vogt@example.com', phone: '+41 44 412 11 11' },
      88, [doc('Dokument_C.pdf','PDF','3.2 MB'), doc('Studie_C.pdf','PDF','7.7 MB'), doc('Tabelle_C.xlsx','XLSX','120 KB')]),
    rec('A-7728', 'Datensatz Affoltern', 'Organisation Affoltern', 'Standort R1-04', 'ops', 9_100_000, '2026-07-02',
      'Attribut X', 'Attribut Y',
      { name: 'Peter Lang', role: 'Ansprechpartner', email: 'p.lang@example.com', phone: '+41 44 762 56 00' },
      64, [doc('Dokument_D.pdf','PDF','2.0 MB'), doc('Plan_D.pdf','PDF','4.3 MB')]),
  ],
  'src-b': [
    rec('B-114', 'Datensatz Buchholz', 'Organisation Uster', 'Standort R1-05', 'core', 32_000_000, '2026-09-12',
      'Attribut X', 'Attribut Y',
      { name: 'Regula Frei', role: 'Ansprechpartner', email: 'kontakt@example.com', phone: '+41 44 944 70 00' },
      95, [doc('Programm_E.pdf','PDF','4.9 MB'), doc('Plan_E.pdf','PDF','6.2 MB'), doc('Formular_E.docx','DOCX','42 KB')]),
    rec('B-098', 'Datensatz Wetzikon', 'Organisation Wetzikon', 'Standort R1-06', 'arch', 14_500_000, '2026-07-28',
      'Attribut X', 'Attribut Y',
      { name: 'Beat Hofmann', role: 'Ansprechpartner', email: 'b.hofmann@example.com', phone: '+41 44 931 32 00' },
      71, [doc('Auftrag_F.pdf','PDF','3.1 MB'), doc('Konzept_F.pdf','PDF','1.4 MB')]),
  ],
  'src-c': [
    rec('C-441208', 'Datensatz Konstanz', 'Organisation Konstanz', 'Standort R2-01', 'core', 21_300_000, '2026-07-19',
      'Attribut X', 'Attribut Y',
      { name: 'Julia Hartmann', role: 'Ansprechpartner', email: 'j.hartmann@example.com', phone: '+49 7531 900 0' },
      90, [doc('Unterlagen_G.pdf','PDF','5.4 MB'), doc('Bogen_G.docx','DOCX','96 KB'), doc('Tabelle_G.xlsx','XLSX','140 KB')]),
    rec('C-440916', 'Datensatz Ravensburg', 'Organisation Ravensburg', 'Standort R2-02', 'flow', 58_000_000, '2026-08-22',
      'Attribut X', 'Attribut Y',
      { name: 'Frank Berger', role: 'Ansprechpartner', email: 'f.berger@example.com', phone: '+49 751 85 0' },
      83, [doc('Wettbewerb_H.pdf','PDF','6.8 MB'), doc('Matrix_H.xlsx','XLSX','110 KB')]),
    rec('C-440755', 'Datensatz Freiburg', 'Organisation Freiburg', 'Standort R2-03', 'ext', 41_000_000, '2026-09-04',
      'Attribut X', 'Attribut Y',
      { name: 'Anna Schuster', role: 'Ansprechpartner', email: 'a.schuster@example.com', phone: '+49 761 201 0' },
      76, [doc('Auslobung_I.pdf','PDF','7.1 MB'), doc('Rahmen_I.pdf','PDF','9.2 MB')]),
  ],
  'src-d': [
    rec('D-3318', 'Datensatz Lörrach (pausiert)', 'Organisation Lörrach', 'Standort R2-04', 'arch', 19_000_000, '2026-07-30',
      'Attribut X', 'Attribut Y',
      { name: 'Klaus Wagner', role: 'Ansprechpartner', email: 'k.wagner@example.com', phone: '+49 7621 415 0' },
      69, [doc('Auslobung_J.pdf','PDF','4.2 MB')]),
  ],
  'src-x': [
    rec('X-0291', 'Pipeline-Eintrag Nord', 'Provider X · Mandant 1', 'Standort R3-01', 'ops', 34_000_000, '2026-08-15',
      'Attribut X', 'Attribut Y',
      { name: 'Sven Olsen', role: 'Ansprechpartner', email: 's.olsen@example.com', phone: '+49 40 300 0' },
      81, [doc('Briefing_K.pdf','PDF','2.9 MB'), doc('Modell_K.ifc','IFC','45 MB'), doc('Tabelle_K.xlsx','XLSX','130 KB')]),
    rec('X-0287', 'Pipeline-Eintrag Süd', 'Provider X · Mandant 2', 'Standort R3-02', 'signal', 76_000_000, '2026-09-20',
      'Attribut X', 'Attribut Y',
      { name: 'Petra Klein', role: 'Ansprechpartner', email: 'p.klein@example.com', phone: '+49 40 60606 0' },
      74, [doc('Steckbrief_L.pdf','PDF','1.6 MB'), doc('Modell_L.ifc','IFC','38 MB')]),
  ],
};

/* ============ Library — reference entries (page 2) ============ */
const LIBRARY = [
  { id: 'REF-01', name: 'Referenz Eins',     cat: 'core',   year: 2023, loc: 'Standort 1', value: 22_000_000, role: 'Rolle · Stufe 1–5', award: 'Auszeichnung' },
  { id: 'REF-02', name: 'Referenz Zwei',     cat: 'flow',   year: 2022, loc: 'Standort 2', value: 28_500_000, role: 'Rolle · Stufe 1–9' },
  { id: 'REF-03', name: 'Referenz Drei',     cat: 'ext',    year: 2024, loc: 'Standort 1', value: 41_000_000, role: 'Rolle · Stufe 2–5', award: 'Auszeichnung' },
  { id: 'REF-04', name: 'Referenz Vier',     cat: 'arch',   year: 2021, loc: 'Standort 3', value: 16_800_000, role: 'Rolle · Stufe 1–5' },
  { id: 'REF-05', name: 'Referenz Fünf',     cat: 'signal', year: 2023, loc: 'Standort 1', value: 12_400_000, role: 'Rolle · Stufe 2–5' },
  { id: 'REF-06', name: 'Referenz Sechs',    cat: 'arch',   year: 2020, loc: 'Standort 4', value: 19_200_000, role: 'Rolle · Stufe 2–5' },
  { id: 'REF-07', name: 'Referenz Sieben',   cat: 'core',   year: 2024, loc: 'Standort 1', value: 8_900_000,  role: 'Rolle · Stufe 2–5' },
  { id: 'REF-08', name: 'Referenz Acht',     cat: 'ops',    year: 2021, loc: 'Standort 1', value: 33_000_000, role: 'Rolle · Stufe 1–5' },
  { id: 'REF-09', name: 'Referenz Neun',     cat: 'ext',    year: 2023, loc: 'Standort 3', value: 52_000_000, role: 'Rolle · Stufe 2–8', award: 'Auszeichnung' },
  { id: 'REF-10', name: 'Referenz Zehn',     cat: 'core',   year: 2020, loc: 'Standort 4', value: 17_500_000, role: 'Rolle · Stufe 1–5', award: 'Auszeichnung' },
  { id: 'REF-11', name: 'Referenz Elf',      cat: 'flow',   year: 2022, loc: 'Standort 1', value: 36_000_000, role: 'Rolle · Stufe 1–9' },
  { id: 'REF-12', name: 'Referenz Zwölf',    cat: 'arch',   year: 2024, loc: 'Standort 1', value: 44_000_000, role: 'Rolle · Stufe 2–5' },
];

/* ============ Frame — selection profile (page 2 config) ============ */
const ALL_CAT_KEYS = Object.keys(CATS);
const DEFAULT_FRAME = {
  valMin: 8_000_000,
  valMax: 60_000_000,
  cats: ['core', 'ext', 'flow', 'arch'],
  regions: ['R1', 'R2', 'R3'],
  stageMin: 1, stageMax: 5,
  minThreshold: 400_000,
  maxDistance: 120,
  refRequired: true,
};
const ALL_REGIONS = ['R1', 'R2', 'R3', 'R4', 'R5'];

/* ============ Templates (auto-filled documents, page 2) ============ */
const TEMPLATES = [
  { id: 'tpl-1', name: 'Vorlage A', file: 'Vorlage_A.xlsx', icon: 'file-text',
    desc: 'Standard-Vorlage, automatisch aus dem Datensatz befüllt.', auto: 14,
    fields: [['Titel', 'record.title'], ['Organisation', 'record.org'], ['Wert', 'record.value'], ['Frist', 'record.date'], ['Attribut X', 'record.m1']] },
  { id: 'tpl-2', name: 'Vorlage B', file: 'Vorlage_B.xlsx', icon: 'pie-chart',
    desc: 'Kalkulations-Vorlage mit abgeleiteten Feldern.', auto: 22,
    fields: [['Basiswert', 'record.value'], ['Stufen', 'record.m2'], ['Ansatz', 'profile.rate']] },
  { id: 'tpl-3', name: 'Vorlage C', file: 'Vorlage_C.xlsx', icon: 'trending-up',
    desc: 'Berechnungs-Vorlage nach Regelwerk.', auto: 9,
    fields: [['Basis', 'record.value'], ['Faktor', 'manuell'], ['Zone', 'manuell']] },
  { id: 'tpl-4', name: 'Vorlage D', file: 'Vorlage_D.docx', icon: 'folder',
    desc: 'Dossier-Vorlage mit passender Referenz-Auswahl.', auto: 6,
    fields: [['Kategorie', 'record.cat'], ['Referenzen', 'library.match'], ['Team', 'profile.team']] },
];

/* ============ Board stages + items (page 3 kanban) ============ */
const STAGES = [
  { id: 'inbox',    name: 'Eingang',      tone: 'amber' },
  { id: 'qual',     name: 'Qualifiziert', tone: 'rust' },
  { id: 'progress', name: 'In Arbeit',    tone: 'rust' },
  { id: 'sched',    name: 'Geplant',      tone: 'green' },
  { id: 'proposed', name: 'Vorgelegt',    tone: 'green' },
  { id: 'done',     name: 'Abgeschlossen', tone: 'green' },
];

function genFiles(which) {
  const map = { a: 'Vorlage_A.xlsx', b: 'Vorlage_B.xlsx', c: 'Vorlage_C.xlsx', d: 'Vorlage_D.docx' };
  return which.map(w => map[w]);
}

const ITEMS = [
  { id: 'I-2041', stage: 'inbox', srcId: 'B-114', title: 'Datensatz Buchholz', org: 'Organisation Uster', loc: 'Standort R1-05',
    cat: 'core', value: 32_000_000, threshold: 2_100_000, date: '2026-09-12', match: 95, owner: 'AB', source: 'Quelle Beta',
    files: genFiles(['a','b','d']), contact: { name: 'Regula Frei', role: 'Ansprechpartner', email: 'kontakt@example.com' } },
  { id: 'I-2040', stage: 'inbox', srcId: 'C-441208', title: 'Datensatz Konstanz', org: 'Organisation Konstanz', loc: 'Standort R2-01',
    cat: 'core', value: 21_300_000, threshold: 1_870_000, date: '2026-07-19', match: 90, owner: 'MK', source: 'Quelle Gamma',
    files: genFiles(['a','b']), contact: { name: 'Julia Hartmann', role: 'Ansprechpartner', email: 'j.hartmann@example.com' } },
  { id: 'I-2039', stage: 'inbox', srcId: 'A-7781', title: 'Datensatz Eichmatt', org: 'Organisation Zug', loc: 'Standort R1-01',
    cat: 'core', value: 18_400_000, threshold: 1_240_000, date: '2026-07-14', match: 92, owner: 'AB', source: 'Quelle Alpha',
    files: genFiles(['a','b','c','d']), contact: { name: 'Markus Brunner', role: 'Ansprechpartner', email: 'm.brunner@example.com' } },
  { id: 'I-2035', stage: 'qual', srcId: 'A-7742', title: 'Datensatz Seefeld', org: 'Organisation Zürich', loc: 'Standort R1-03',
    cat: 'flow', value: 24_800_000, threshold: 1_690_000, date: '2026-08-05', match: 88, owner: 'MK', source: 'Quelle Alpha',
    files: genFiles(['a','b','d']), contact: { name: 'Thomas Vogt', role: 'Ansprechpartner', email: 't.vogt@example.com' } },
  { id: 'I-2034', stage: 'qual', srcId: 'C-440916', title: 'Datensatz Ravensburg', org: 'Organisation Ravensburg', loc: 'Standort R2-02',
    cat: 'flow', value: 58_000_000, threshold: 4_200_000, date: '2026-08-22', match: 83, owner: 'AB', source: 'Quelle Gamma',
    files: genFiles(['a','b']), contact: { name: 'Frank Berger', role: 'Ansprechpartner', email: 'f.berger@example.com' } },
  { id: 'I-2030', stage: 'progress', srcId: 'X-0291', title: 'Pipeline-Eintrag Nord', org: 'Provider X · Mandant 1', loc: 'Standort R3-01',
    cat: 'ops', value: 34_000_000, threshold: 2_240_000, date: '2026-08-15', match: 81, owner: 'MK', source: 'Provider X',
    files: genFiles(['a','b','c','d']), contact: { name: 'Sven Olsen', role: 'Ansprechpartner', email: 's.olsen@example.com' }, sentAt: 'vor 2 Tagen' },
  { id: 'I-2028', stage: 'progress', srcId: 'B-098', title: 'Datensatz Wetzikon', org: 'Organisation Wetzikon', loc: 'Standort R1-06',
    cat: 'arch', value: 14_500_000, threshold: 980_000, date: '2026-07-28', match: 71, owner: 'AB', source: 'Quelle Beta',
    files: genFiles(['a','d']), contact: { name: 'Beat Hofmann', role: 'Ansprechpartner', email: 'b.hofmann@example.com' }, sentAt: 'vor 5 Tagen' },
  { id: 'I-2022', stage: 'sched', srcId: 'C-440755', title: 'Datensatz Freiburg', org: 'Organisation Freiburg', loc: 'Standort R2-03',
    cat: 'ext', value: 41_000_000, threshold: 3_050_000, date: '2026-09-04', match: 76, owner: 'MK', source: 'Quelle Gamma',
    files: genFiles(['a','b','c','d']), contact: { name: 'Anna Schuster', role: 'Ansprechpartner', email: 'a.schuster@example.com' }, meetAt: '24. Juni · 14:00' },
  { id: 'I-2015', stage: 'proposed', srcId: 'A-7769', title: 'Datensatz Horgen', org: 'Organisation Horgen', loc: 'Standort R1-02',
    cat: 'arch', value: 6_200_000, threshold: 410_000, date: '2026-06-30', match: 78, owner: 'AB', source: 'Quelle Alpha',
    files: genFiles(['a','b','c']), contact: { name: 'Sandra Keller', role: 'Ansprechpartner', email: 's.keller@example.com' } },
  { id: 'I-2008', stage: 'done', srcId: 'REF-NEW', title: 'Datensatz Köniz', org: 'Organisation Köniz', loc: 'Standort R1-07',
    cat: 'signal', value: 11_800_000, threshold: 920_000, date: '—', match: 86, owner: 'MK', source: 'Quelle Alpha',
    files: genFiles(['a','b','c','d']), contact: { name: 'Urs Moser', role: 'Ansprechpartner', email: 'u.moser@example.com' } },
];

Object.assign(window, {
  SK_CATS: CATS, SK_SOURCES: SOURCES, SK_RECORDS: RECORDS, SK_LIBRARY: LIBRARY,
  SK_DEFAULT_FRAME: DEFAULT_FRAME, SK_ALL_CAT_KEYS: ALL_CAT_KEYS, SK_ALL_REGIONS: ALL_REGIONS,
  SK_TEMPLATES: TEMPLATES, SK_STAGES: STAGES, SK_ITEMS: ITEMS,
});
