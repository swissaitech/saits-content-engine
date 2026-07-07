# UI Kit · LastOS Skeleton Brand Kit

The **reusable scaffold** behind every LastOS workspace product. It is the Akquise-Portal generalised: the same shell, rails, theme, component vocabulary and **Manrope** type system, but with neutral placeholder content. Copy this folder to start any new solution — never build a workspace product from scratch.

> **One rule:** the structure is locked. Per solution you swap **`skeleton-data.jsx`** (the nouns) and the **nav labels** — nothing else. That is what makes every product "always built the same way".

## Type system (from Akquise — keep it)

- **Display / headings:** `Manrope` (600/700/800)
- **Body:** `Plus Jakarta Sans`
- **Mono / labels / IDs:** `IBM Plex Mono`

Set once in `index.html`: `--font-display: 'Manrope', …`. All colour, spacing, radius and dark-mode come from the canonical `../../kit-shell.css` (Forest `--rust` accent, Sky `--green`). Do not invent new tokens.

## Locked structure (do not change)

```
shell.sk-shell
├─ Rail 1  .lo-rail      collapsed main LastOS nav (los logo · Aktiv/Multi-Agents/Connectors)
├─ Rail 2  .sk-ws        this workspace's sub-nav (kicker · title · 3 pages · pipeline flow)
└─ .main
   ├─ .topbar            breadcrumb · search · bell/settings
   ├─ .content           ← the active page
   └─ .bottombar         heartbeat · connector links
+ floating .theme-toggle (light/dark)
```

## The three pages (always these three)

1. **Sources** (`skeleton-sources.jsx`) — connectors with on/off toggles + "Add source". Master/detail: select a source → its records; each row expands to all fields, detected contact, attached documents.
2. **Library & Frame** (`skeleton-library.jsx`) — the **Frame** (value range, category multi-select, regions, criteria) decides which incoming records qualify. Reference library + auto-filled **templates** with field-mapping → generated files.
3. **Board** (`skeleton-board.jsx`) — pipeline kanban, drag cards between stages. The drawer carries record data, generated files, a prepared (editable) message, **Send / Schedule**, and mirror toggles for external connectors.

## Files

- `index.html` — loads React + the kit + data/ui/pages/app, plus the locked `.sk-*` CSS.
- `skeleton-kit.jsx` — composition primitives (`Ic`, `Pill`, `PageHeader`, `Btn`, `MetricCard`, `DataTable`, `SectionTitle`, `ActionBar`). **Don't edit.**
- `skeleton-ui.jsx` — shared helpers (`CatBadge`, `RegionBadge`, `MatchBar`, `Toggle`, `ChipSelect`, `FileChip`, `Drawer`, value formatters). **Don't edit.**
- `skeleton-data.jsx` — the single mock dataset (`SK_*` on window). **← swap this per solution.**
- `skeleton-sources.jsx` / `skeleton-library.jsx` / `skeleton-board.jsx` — the pages.
- `skeleton-app.jsx` — rails, routing, theme. **← rename nav labels only.**

## How to spin up a new solution

1. Copy the whole `lastos_skeleton/` folder → `ui_kits/<your-solution>/`.
2. In `skeleton-data.jsx`: keep every **shape**, replace the **nouns** — `CATS` (your categories + tone + icon), `SOURCES`, `RECORDS`, `LIBRARY`, `DEFAULT_FRAME`, `TEMPLATES`, `STAGES`, `ITEMS`.
3. In `skeleton-app.jsx`: rename the `NAV` labels, the workspace kicker/title/tag, and the pipeline-flow steps. Leave the markup alone.
4. Re-label page copy (`PageHeader` eyebrow/title/subtitle) to match.
5. **Never** touch the shell grid, rail structure, `.sk-*` CSS, the kit primitives, or the type system — that's the guarantee that all products look identical.

## Extending (same as Akquise)

- **New source:** push to `SOURCES` + add a record array under the same id in `RECORDS`.
- **New category:** add a key to `CATS` (label + tone + icon) — it flows into chips, badges and card accents automatically.
- **New stage:** add to `STAGES` (id + name + tone).
