# LastOS Skeleton Design System

The design foundation behind **LastOS** workspace products — the reusable
"skeleton" that every LastOS *solution* is built from. LastOS workspaces are
B2B German-language **multi-agent** tools: connected data **Quellen** (sources)
flow records through a configurable **Rahmen** (frame/filter) into a pipeline
**Board** where prepared actions are sent. The first concrete product was the
*Akquise-Portal*; this skeleton is that product generalised to neutral nouns so
new solutions are "always built the same way".

> **The core promise:** the structure, chrome, type and component vocabulary are
> locked. Per solution you swap the **data nouns** and the **nav labels** — nothing
> else. That is what makes every LastOS product look identical.

## Sources given
This system was reverse-engineered from a code drop (no Figma / repo URL):
- `skeleton-*.jsx` — the workspace kit (kit primitives, shared UI, mock data, 3 pages, app shell).
- `index.html` — the assembled product page.
- `kit-shell.css` — **canonical token + shell/component stylesheet** (source of truth for the palette, themes, layout, `.btn`/`.card`/`.pill`/`.sb`).
- `lastos-icons.js` — the **LOIcons** line-icon library (~70 icons, 5 groups).
- `los-logo.png` — the "los" wordmark.
- Original kit README (the "locked structure" doctrine).

All sources are preserved under `uploads/`.

---

## CONTENT FUNDAMENTALS

**Language: German (Swiss/DACH B2B).** All product copy is German. Currency is
formatted Swiss-style (`€ 1'837`, thin-space thousands; short form `€ 58 Mio`).

**Voice: neutral, operational, third-person.** The UI describes *what the system
does*, not a chatty persona — no "you"/"we" address to the user, no marketing
adjectives. Subtitles are one calm explanatory sentence:
- *"Verbundene Quellen mit Ein/Aus-Schalter. Wähle eine Quelle, um ihre Einträge zu sehen — jede Zeile lässt sich aufklappen."*
- *"Der Rahmen entscheidet, welche eingehenden Datensätze zu Einträgen werden."*

The one place it addresses a person is the **imperative** in actions/empty
states (*"Hierher ziehen"*, *"Wähle eine Quelle"*) and in **generated outbound
messages**, which use formal Sie and Swiss courtesy (*"Guten Tag … freundliche
Grüsse"*).

**Casing.** Sentence case for titles and body. **Mono labels are UPPERCASE** with
open tracking (eyebrows, table headers, breadcrumbs: `MULTI-AGENTS`, `QUELLEN`,
`ID · DATENSATZ · KATEGORIE`). Buttons are sentence case (*"Quelle hinzufügen"*,
*"Anfrage senden"*).

**Nouns are the vocabulary.** Quelle (source), Datensatz/Eintrag (record/item),
Rahmen (frame), Vorlage (template), Referenz (reference), Treffer (match),
Stufe (stage). IDs are mono and ever-present (`A-7781`, `I-2041`, `REF-09`).

**Tone words:** precise, dense, trustworthy, quietly technical. **No emoji.**
Icons + mono codes carry meaning instead of decoration. No exclamation marks.

---

## VISUAL FOUNDATIONS

**Dual theme, one token set.** Every screen works in both themes because both
define the *same* legacy token names. Light **"Archio"** (default) is warm and
papery; Dark **"LangGraph"** is a cool near-black navy. The brand accent lives
under `--rust` and flips per theme — **Forest `#0E3A27` in light, Sky `#9ED2FA`
in dark.** (The token is named "rust" for legacy reasons; it is *not* rust-colored.)

**Color vibe.** Light mode = cream paper (`--app-bg #F6F4ED`), white cards,
forest-green ink (`--ink #163320`) — earthy, calm, editorial. Categorical accents
are muted and desaturated (forest, pine-green `#1F7A4D`, ochre-amber `#8A5712`,
terracotta error `#B1432F`) — never bright/saturated. Dark mode = inky navy with
luminous sky-blue accents.

**Type.** Display **Satoshi** (700, tracking `-0.02em`) for page titles, KPI
numerals, drawer headings. Body **Plus Jakarta Sans** (400/500/600). Mono **IBM
Plex Mono** for IDs, eyebrows, table heads, values, badges — always a touch of
letter-spacing, often uppercase. The mono/sans interplay is the signature.

**Spacing & layout.** Fixed shell: 240px sidebar, 64px topbar, 36px bottombar.
Content gutter 28–36px. Card padding 18–22px. Comfortable but information-dense —
lots of small mono meta under each primary label. Two-rail navigation (collapsed
main rail + workspace sub-rail) is the defining layout motif.

**Corners & cards.** Radii: 8 (buttons/inputs/chips/file rows), 12 (cards/surfaces),
16 (modals), 999 (pills, search, toggles). Cards are **flat**: `--surface` fill,
1px `--border-soft` hairline, **no shadow at rest**. Shadows appear only on
*lifted* things — kanban card hover (`0 6px 18px` at ~10% ink), drawers
(`-16px 0 48px`), modals (`0 30px 80px`). No heavy drop-shadows, no neumorphism.

**Borders over fills.** Structure is drawn with 1px hairlines (`--border`,
`--border-soft`) and dashed separators for "detail" zones, not background blocks.
The secondary button is an outline; the workspace CTA is an outline that fills
with accent on hover.

**Backgrounds.** Solid flat colors only. **No gradients** anywhere except two
functional uses: the `.action-bar` top fade (content→transparent) and modal/
drawer scrim (`rgba(var(--shadow-rgb), …)`). No images, textures, patterns, or
illustration behind content. The canvas is plain paper / plain navy.

**Hover / press.** Hover = subtle wash (`rgba(ink, .05–.07)`) or border darken
to `--border`; primary button swaps ink → accent. Active source/row gets a tinted
fill + accent border (`--rust-tint` + `--rust`). Press states are color, **not
scale** — cards keep size (only `cursor: grab → grabbing` on the board).

**Motion.** Restrained and quick. Transitions 100–240ms ease (background, border,
opacity, transform). Drawer slides on `cubic-bezier(0.4,0,0.2,1)` 240ms; rail
collapse 200ms. The only looping animation is the live **heartbeat dot** pulse
(2.4s) in the bottom bar. No bounces, no parallax, no decorative motion.

**Transparency & blur.** Used sparingly — tints are `color-mix`/rgba over solid
surfaces; scrims are translucent ink. **No backdrop-blur / glassmorphism.**

**Status grammar.** A small colored **dot** = live/agent status. **Pills** =
stage/category (tinted bg + matching dot). **MatchBar** = a tiny meter + mono
percent, color-banded green/amber/muted. **RegionBadge** = mono code in a faint
color-mix chip. Everything categorical is color-coded consistently from the
`CATS` map.

---

## ICONOGRAPHY

**One system: LOIcons** (`assets/lastos-icons.js`). A self-contained library of
~70 line icons on a **24×24 grid, 2px stroke, round caps/joins, no fill,
`currentColor`** — a clean Lucide-style geometric set, bundled in-repo (not a CDN,
not an icon font). See the **Brand → Iconography** card for the full catalogue.

- **API:** `LOIcons.svg('globe', 20)` returns an `<svg>` string; `LOIcons.render(root)`
  hydrates any `<i data-icon="search">`. In React, the `Icon` component (and the
  kit's `Ic`) wrap `LOIcons.svg`.
- **Groups:** Navigation & UI, Real Estate & GIS, Data & Insights, Communication
  & Workflow, Status. (The Real-Estate group betrays the Akquise origin.)
- **Usage:** icons are functional, sized 11–20px inline, tinted with token colors
  (`--ink-faint` for meta, `--rust`/`--green`/`--amber` for categorical). Stroke
  weight is dialled per context (1.5 in topbar, 1.6 nav, 1.8 buttons).
- **No emoji, no unicode-glyph icons, no raster icons.** Always render through
  LOIcons so stroke/scale stays consistent. If a needed glyph is missing, add it
  to `lastos-icons.js` in the same 24-grid style rather than importing another set.

**Logos:** `assets/lastos-wordmark.png` is the **main** wordmark ("lastos");
`assets/los-logo.png` is the **short** mark ("los"), cut from the same
letterforms so the weight matches exactly. Both are a thin geometric lowercase
sans in brand brown `#564639`, on transparent; they invert to light on dark
backgrounds. In the workspace shell the expanded main rail shows **lastos**, the
collapsed rail shows **los** (`--wordmark` / `--symbol` tokens). The canonical
`kit-shell.css` also references dedicated dark-mode off-white and abstract symbol
marks that were not provided — see Caveats.

---

## INDEX / manifest

Root
- `styles.css` — **the entry point** consumers link. `@import`s only.
- `tokens/` — `fonts.css` (Satoshi/Fontshare + Plus Jakarta/IBM Plex/Google),
  `colors.css` (light + dark), `typography.css`, `spacing.css`.
- `base/shell.css` — shell chrome + component base classes (`.btn`, `.card`,
  `.pill`, `.sb`, `.topbar`, `.page-*`, `.mono`, `.action-bar`).
- `assets/` — `los-logo.png`, `lastos-icons.js` (the LOIcons library).
- `uploads/` — original source drop (preserved).
- `SKILL.md` — Agent-Skill front-matter wrapper.

Components — `window.LastOSSkeletonDesignSystem_ceda85` (load `_ds_bundle.js`)
- `core/` — **Button**, **Pill**, **Avatar**, **Icon**
- `forms/` — **Input**, **Toggle**, **ChipSelect**
- `data/` — **MetricCard**, **DataTable**, **FileChip**, **MatchBar**
- `feedback/` — **Drawer**

UI kits
- `ui_kits/skeleton_workspace/` — the full two-rail workspace (Quellen /
  Bibliothek & Rahmen / Board) with theme toggle. Start here for any new solution.

Foundation cards (Design System tab)
- **Colors** (surfaces, ink, accent, status) · **Type** (display, body, mono) ·
  **Spacing** (radius, scale) · **Brand** (wordmark, dual theme, iconography).

---

## Caveats / open questions
- **Display face — Satoshi vs Manrope.** The canonical `kit-shell.css` declares
  the new brand as **Satoshi**, and this system uses it (via the Fontshare CDN).
  But the provided `index.html` overrode the display token to **Manrope**, and the
  original kit README names Manrope. I went with Satoshi as canonical. **Tell me
  which is current** and I'll switch everything in one place (`tokens/typography.css`).
- **Fonts are CDN-linked, not bundled.** Satoshi (Fontshare) + Plus Jakarta Sans
  & IBM Plex Mono (Google). If you need offline/self-hosted `.woff2` files, upload
  them and I'll add local `@font-face` rules.
- **Brand marks.** The **lastos** main wordmark and **los** short mark are in
  place (`assets/lastos-wordmark.png`, `assets/los-logo.png`). Still missing:
  dedicated **dark-mode off-white** variants (currently CSS-inverted) and the
  abstract **symbol** marks (`brand/symbol-forest.png` / `symbol-sky.png`)
  referenced by `kit-shell.css`. Upload these and I'll wire them in.
- **`lastos-tokens.css`** (referenced as the upstream font/palette source in
  `kit-shell.css`) wasn't provided; its values are fully captured here regardless.
