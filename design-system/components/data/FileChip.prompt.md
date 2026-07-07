FileChip — downloadable file row with a color-coded extension tag (PDF red, XLSX green, DOCX rust, DWG/IFC amber).

```jsx
<FileChip name="Dokument_A.pdf" size="2.4 MB" onClick={open} />
```

Extension is derived from the name unless you pass `kind`.