Drawer — right-side slide-over with dimmed backdrop. Closes on Escape / backdrop click. Children mount only while open.

```jsx
<Drawer open={!!sel} onClose={() => setSel(null)} width={540}>
  <ItemDetail item={sel} />
</Drawer>
```

The canonical detail surface across the kit (board cards, source records).