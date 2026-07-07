# Skeleton Workspace — UI kit

The reusable LastOS workspace shell, with neutral placeholder content. A locked
two-rail chrome that every LastOS "solution" inherits unchanged — copy it and
swap only the data nouns and nav labels.

## Run
Open `index.html`. It links the design system (`../../styles.css`), the icon
library (`../../assets/lastos-icons.js`), React + Babel, then the page scripts.
The floating Theme toggle switches Light "Archio" ↔ Dark "LangGraph".

## Structure (locked)
```
shell.sk-shell
├─ Rail 1  .lo-rail   collapsed main LastOS nav (los logo · Aktiv / Multi-Agents / Connectors)
├─ Rail 2  .sk-ws     this workspace's sub-nav (kicker · title · 3 pages · pipeline flow)
└─ .main
   ├─ .topbar         breadcrumb · search · bell / settings
   ├─ .content        ← active page
   └─ .bottombar      heartbeat · connector links
+ floating .theme-toggle
```

## The three pages
1. **Quellen** (`skeleton-sources.jsx`) — connectors with on/off toggles; master/detail. Pick a source → its records; each row expands to all fields, detected contact, attached documents.
2. **Bibliothek & Rahmen** (`skeleton-library.jsx`) — the **Frame** (value range, categories, regions, criteria) decides which incoming records qualify. Reference library + auto-filled templates with field-mapping → generated files (preview modal).
3. **Board** (`skeleton-board.jsx`) — pipeline kanban, drag cards between stages. The drawer carries record data, files, an editable message, Send / Schedule, and mirror toggles for external connectors.

## Files
- `index.html` — shell CSS (`.sk-*`) + script loads.
- `skeleton-kit.jsx` — composition primitives (`Ic`, `Pill`, `PageHeader`, `Btn`, `MetricCard`, `DataTable`, `SectionTitle`, `ActionBar`).
- `skeleton-ui.jsx` — shared helpers (`CatBadge`, `RegionBadge`, `MatchBar`, `Toggle`, `ChipSelect`, `FileChip`, `Drawer`, value formatters).
- `skeleton-data.jsx` — the single mock dataset (`SK_*` on window). **← swap this per solution.**
- `skeleton-sources.jsx` / `skeleton-library.jsx` / `skeleton-board.jsx` — the pages.
- `skeleton-app.jsx` — rails, routing, theme. **← rename nav labels only.**

## Relationship to the design system components
The kit's `Btn` / `Pill` / `MetricCard` / `DataTable` / `Toggle` / `FileChip` /
`Drawer` etc. are the *originals*; the design system re-publishes portable
versions of the same vocabulary under `window.LastOSSkeletonDesignSystem_ceda85`
(`Button`, `Pill`, `MetricCard`, `DataTable`, `Toggle`, `FileChip`, `Drawer`,
`ChipSelect`, `Input`, `Avatar`, `MatchBar`, `Icon`). Build new product views
from those; this kit shows the assembled result.

## Note on type
This recreation uses the canonical LastOS display face (**Satoshi**). The legacy
Akquise skeleton overrode the display token to **Manrope** — see the root
README "Caveats" for the open question on which is current.
