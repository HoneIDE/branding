# Hone Brand Guidelines

## Brand Identity

### Name

**Hone** — from the verb "to hone," meaning to sharpen, refine, and make more precise.

This captures what the Hone ecosystem does: it takes TypeScript and hones it into sharp, native binaries. The name works for both the IDE and the broader ecosystem of developer tools.

- **Full product name**: Hone (or "Hone IDE" when disambiguation is needed)
- **Ecosystem packages**: hone-editor, hone-terminal, hone-core, hone-api
- **npm scope**: `@honeide`
- **GitHub org**: `nicehone`
- **Domain**: hone.dev

### Tagline

> *Sharpen your code, natively.*

Alternative taglines for specific contexts:

- **Technical**: *TypeScript → Native. No runtime overhead.*
- **Editor component**: *The native code editor component.*
- **Ecosystem**: *Native developer tools, written in TypeScript.*

---

## Logo

### The Mark

The Hone mark is a vertically oriented diamond split into two facets — a darker left facet and a brighter right facet — joined by a luminous center edge with a precision point at the apex.

**What it represents:**

- A blade being honed to a sharp edge
- A gemstone faceted with precision
- The transformation from raw (left/dark) to refined (right/bright)
- The bright edge symbolizes the compiled, optimized output

### Logo Variants

| Variant | File | Use case |
|---------|------|----------|
| **Primary** | `hone-logo-primary.svg` | Dark backgrounds, websites, docs |
| **Light** | `hone-logo-light.svg` | Light/white backgrounds |
| **Monochrome** | `hone-logo-mono.svg` | Single-color contexts, printing |
| **Icon** | `hone-icon.svg` | Favicons, small contexts, social avatars |
| **Icon Rounded** | `hone-icon-rounded.svg` | macOS/iOS app icons, badges |
| **Wordmark** | `hone-wordmark.svg` | When icon is already visible nearby |

### Clear Space

Maintain a minimum clear space around the logo equal to the height of the letter "H" in the wordmark on all sides. No other elements should intrude into this space.

### Minimum Size

- **Full logo** (icon + wordmark): minimum 120px wide
- **Icon only**: minimum 16px (favicon), recommended 32px+
- **Wordmark only**: minimum 80px wide

### Logo Don'ts

- Do not rotate the logo
- Do not stretch or distort the proportions
- Do not change the gradient colors
- Do not add drop shadows or outer glows
- Do not place the full logo on busy/photo backgrounds without a container
- Do not rearrange the icon and wordmark
- Do not use the old/draft versions of the logo

---

## Color System

### Primary Palette

The Hone palette is built around a teal-to-blue gradient representing the honing process — from raw to refined.

| Name | Hex | RGB | HSL | Role |
|------|-----|-----|-----|------|
| **Hone Teal** | `#00D4AA` | 0, 212, 170 | 168°, 100%, 42% | Primary brand, CTAs, links |
| **Hone Cyan** | `#00B4D8` | 0, 180, 216 | 190°, 100%, 42% | Secondary accent, hover states |
| **Hone Blue** | `#0077B6` | 0, 119, 182 | 201°, 100%, 36% | Depth, shadows, secondary elements |
| **Hone Mint** | `#00FFD0` | 0, 255, 208 | 169°, 100%, 50% | Highlights, active states, sparks |

### Dark Theme (Default)

| Name | Hex | Role |
|------|-----|------|
| **BG Primary** | `#0D1117` | Main background |
| **BG Surface** | `#161B22` | Cards, panels, elevated surfaces |
| **BG Elevated** | `#1C2128` | Hover states, active panels |
| **Border Default** | `#30363D` | Borders, dividers |
| **Border Muted** | `#21262D` | Subtle dividers |
| **Text Primary** | `#E6EDF3` | Headings, body text |
| **Text Secondary** | `#8B949E` | Captions, labels, muted text |
| **Text Tertiary** | `#484F58` | Disabled text, placeholders |

### Light Theme

| Name | Hex | Role |
|------|-----|------|
| **BG Primary** | `#FFFFFF` | Main background |
| **BG Surface** | `#F6F8FA` | Cards, panels |
| **BG Elevated** | `#EAEEF2` | Hover states |
| **Border Default** | `#D0D7DE` | Borders, dividers |
| **Border Muted** | `#D8DEE4` | Subtle dividers |
| **Text Primary** | `#1F2328` | Headings, body text |
| **Text Secondary** | `#656D76` | Captions, labels |
| **Text Tertiary** | `#8B949E` | Disabled, placeholders |

### Semantic Colors

| Role | Dark Theme | Light Theme |
|------|------------|-------------|
| Success | `#3FB950` | `#1A7F37` |
| Warning | `#D29922` | `#9A6700` |
| Error | `#F85149` | `#CF222E` |
| Info | `#58A6FF` | `#0969DA` |

### Gradient

The brand gradient flows from Hone Teal to Hone Blue:

```css
background: linear-gradient(135deg, #00D4AA 0%, #00B4D8 50%, #0077B6 100%);
```

Use sparingly — primarily for the logo mark, hero sections, and key UI accents.

---

## Typography

### Primary Font

**Inter** — for UI, body text, and general content.

- Available via Google Fonts or bundled
- Weights used: 400 (Regular), 500 (Medium), 600 (SemiBold), 700 (Bold)
- Use for all body copy, UI labels, navigation, and general content

### Display Font

**SF Pro Display** / **Segoe UI** / **Helvetica Neue** — for the wordmark and large headings.

- Use the system-appropriate display font
- Weight: 600 (SemiBold) for the wordmark
- Letter-spacing: +0.15em for the wordmark

### Monospace Font

**JetBrains Mono** — for code, terminal output, and the "NATIVE CODE EDITOR" subtitle.

- Available via Google Fonts or bundled
- Weights used: 400 (Regular), 500 (Medium), 700 (Bold)
- Use for all code samples, terminal text, technical labels, and the tagline subtitle

### Type Scale

| Name | Size | Weight | Line Height | Use |
|------|------|--------|-------------|-----|
| Display | 48–72px | 600 | 1.1 | Hero headings, landing page |
| H1 | 32px | 600 | 1.25 | Page titles |
| H2 | 24px | 600 | 1.3 | Section headings |
| H3 | 20px | 600 | 1.4 | Subsection headings |
| Body | 16px | 400 | 1.6 | Paragraphs, descriptions |
| Small | 14px | 400 | 1.5 | Captions, labels |
| Code | 14px | 400 (mono) | 1.5 | Code blocks, terminal |
| Tiny | 12px | 500 | 1.4 | Badges, micro-labels |

---

## Iconography

### Style

- Line icons, 1.5px stroke weight
- Rounded line caps and joins
- 24x24px base grid
- Consistent with Lucide or Phosphor icon families

### Custom Icons

For Hone-specific iconography (file types, tool actions), maintain the same stroke weight and style as the icon library used.

---

## Voice & Tone

### Personality

Hone is **sharp, confident, and technically precise** — but not arrogant.

- **Direct**: Say what you mean. No fluff, no marketing buzzwords.
- **Technical**: Respect the developer audience. Don't over-explain.
- **Confident**: Hone is genuinely better for performance. State it plainly.
- **Warm**: Be approachable. Open source is about community.

### Writing Style

- Use active voice
- Keep sentences short and scannable
- Lead with the benefit, follow with the technical detail
- Use code examples liberally
- Avoid superlatives ("revolutionary", "groundbreaking") — let benchmarks speak

### Examples

**Good**: "Hone compiles to native binaries. No V8. No Electron. Just your code, running at full speed."

**Bad**: "Hone is a revolutionary next-generation IDE that leverages cutting-edge compiler technology to deliver unprecedented performance gains."

---

## Social & Marketing

### Social Avatars

Use `hone-icon-rounded.svg` for all social profiles (GitHub, X/Twitter, Discord, etc.)

### Open Graph / Social Cards

- Dark background (`#0D1117`)
- Logo centered or top-left
- Clean, minimal text
- Use the brand gradient sparingly for visual interest

### GitHub Profile

- Organization avatar: `hone-icon-rounded.svg`
- Repository social previews: Use the dark theme with logo and repo description
- README badges: Use the Hone Teal (`#00D4AA`) for custom badges

---

## Co-branding with Perry

Hone is built on Perry (the TypeScript-to-native compiler). When referencing both:

- "Hone, powered by Perry" — for marketing contexts
- "Built with Perry" — for technical contexts
- The Perry logo/mark should appear smaller than Hone's
- Maintain each brand's independent identity and color palette
