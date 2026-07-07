DataTable — grid-driven table with a mono uppercase header. Columns set layout; cells render via `renderCell` or fall back to `row[col.key]`.

```jsx
<DataTable
  cols={[
    { key: 'id', label: 'ID', mono: true, width: '110px' },
    { key: 'title', label: 'Datensatz', grow: 2 },
    { key: 'value', label: 'Wert', align: 'right', mono: true, width: '110px' },
  ]}
  rows={rows}
  renderCell={(r, c) => c.key === 'value' ? fmt(r.value) : r[c.key]}
/>
```

`width` (fixed) overrides `grow` (fr units).