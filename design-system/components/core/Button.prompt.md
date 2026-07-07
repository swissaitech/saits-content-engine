Button — the LastOS action button (primary / secondary / ghost) with optional leading or trailing LOIcons glyph.

```jsx
<Button kind="primary" icon="send">Anfrage senden</Button>
<Button kind="secondary" icon="plus">Quelle hinzufügen</Button>
<Button kind="ghost" iconRight="chevron-right">Mehr</Button>
```

- `kind`: primary = ink fill that hovers to the forest/sky accent (one per view, max); secondary = outline; ghost = text.
- `icon` / `iconRight`: any LOIcons name. Requires lastos-icons.js on the page.