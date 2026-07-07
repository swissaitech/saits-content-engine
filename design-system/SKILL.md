---
name: lastos-design
description: Use this skill to generate well-branded interfaces and assets for LastOS (the LastOS Skeleton workspace design system), either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the `readme.md` file within this skill, and explore the other available files.

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

## Quick map
- `readme.md` — full design guide: content fundamentals, visual foundations, iconography, manifest. **Read this first.**
- `styles.css` — the one stylesheet to link; `@import`s tokens + base shell/component CSS (light "Archio" + dark "LangGraph" themes share one token set).
- `tokens/` — colors, typography, spacing, fonts.
- `base/shell.css` — `.shell` / `.sb` / `.topbar` chrome + `.btn` / `.card` / `.pill` / `.page-*` component classes.
- `assets/lastos-icons.js` — the LOIcons line-icon library (`LOIcons.svg('globe', 20)`); load it on any page that uses icons.
- `assets/los-logo.png` — the "los" wordmark.
- `components/` — React primitives (Button, Pill, Avatar, Icon, Input, Toggle, ChipSelect, MetricCard, DataTable, FileChip, MatchBar, Drawer). Compiled into `_ds_bundle.js`; mount via `const { Button } = window.LastOSSkeletonDesignSystem_ceda85`.
- `ui_kits/skeleton_workspace/` — the full two-rail workspace recreation (Quellen / Bibliothek & Rahmen / Board). Copy it to start a new LastOS "solution"; swap only the data nouns + nav labels.

## House rules (do not break)
- German B2B copy; neutral operational voice; Swiss currency (`€ 1'837`, `€ 58 Mio`); UPPERCASE mono labels; **no emoji**.
- Flat cards (hairline border, no resting shadow); solid backgrounds (no gradients/textures/blur); color-and-not-scale press states; quick restrained motion.
- Brand accent = `--rust` (Forest in light, Sky in dark). Compose from existing tokens — don't invent new ones.
- Icons only via LOIcons; never hand-roll SVG icons or use emoji/unicode glyphs.
