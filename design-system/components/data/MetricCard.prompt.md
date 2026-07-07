MetricCard — a single KPI tile: caption + optional icon, big display numeral, optional delta.

```jsx
<MetricCard label="Quellen live" value="4/5" icon="globe" />
<MetricCard label="Neu heute" value={26} delta="+heute" icon="trending-up" />
```

Lay out in a `repeat(4, 1fr)` grid. `deltaTone="down"` renders the delta red.