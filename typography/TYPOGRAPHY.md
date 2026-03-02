# Hone Typography

## Font Stack

### Display / Headings
```css
font-family: 'SF Pro Display', 'Segoe UI', 'Helvetica Neue', sans-serif;
```

### Body / UI
```css
font-family: 'Inter', 'SF Pro Text', 'Segoe UI', system-ui, sans-serif;
```

### Code / Monospace
```css
font-family: 'JetBrains Mono', 'SF Mono', 'Fira Code', 'Cascadia Code', monospace;
```

## Wordmark Specifications

The "HONE" wordmark uses these exact properties:

```css
.hone-wordmark {
  font-family: 'SF Pro Display', 'Segoe UI', 'Helvetica Neue', sans-serif;
  font-size: 62px;
  font-weight: 600;
  letter-spacing: 0.13em;  /* ~8px at 62px */
  text-transform: uppercase;
}
```

## Subtitle Specifications

The "NATIVE CODE EDITOR" subtitle:

```css
.hone-subtitle {
  font-family: 'JetBrains Mono', 'SF Mono', 'Fira Code', monospace;
  font-size: 11px;
  font-weight: 400;
  letter-spacing: 0.4em;  /* ~4.5px at 11px */
  text-transform: uppercase;
}
```

## Type Scale

| Token | Size | Weight | Line Height | Font |
|-------|------|--------|-------------|------|
| `display` | 48–72px | 600 | 1.1 | Display |
| `h1` | 32px | 600 | 1.25 | Display |
| `h2` | 24px | 600 | 1.3 | Display |
| `h3` | 20px | 600 | 1.4 | Body |
| `body` | 16px | 400 | 1.6 | Body |
| `small` | 14px | 400 | 1.5 | Body |
| `code` | 14px | 400 | 1.5 | Monospace |
| `tiny` | 12px | 500 | 1.4 | Body |

## Loading Fonts

### Google Fonts (Inter + JetBrains Mono)

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap" rel="stylesheet">
```

### CSS Import

```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap');
```
