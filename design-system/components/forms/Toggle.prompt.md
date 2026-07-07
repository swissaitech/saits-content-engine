Toggle — on/off switch. Green track + knob slides right when on.

```jsx
const [on, setOn] = React.useState(true);
<Toggle on={on} onChange={setOn} />
```

Controlled — pass `on` plus `onChange(next)` (or a raw `onClick`).