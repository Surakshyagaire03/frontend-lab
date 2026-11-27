# Design tokens

Tokens are CSS variables defined in `src/index.css`. The `data-theme` attribute on `<html>` (set by `ThemeContext`) switches between the light and dark values. `@theme inline` exposes them as Tailwind classes.

| Token | Tailwind class | Light | Dark | Usage |
|---|---|---|---|---|
| `--bg` | `bg-bg` | `#f8fafc` | `#0b1220` | Page background |
| `--surface` | `bg-surface` | `#ffffff` | `#131c2e` | Cards, navbar |
| `--text` | `text-fg` | `#0f172a` | `#e2e8f0` | Main text |
| `--muted` | `text-muted` | `#64748b` | `#94a3b8` | Secondary text, nav links |
| `--primary` | `bg-primary`, `text-primary` | `#0ea5e9` | `#38bdf8` | Buttons, links, focus rings |
| `--primary-contrast` | `text-primary-contrast` | `#ffffff` | `#06202e` | Text on a primary background |
| `--border` | `border-line` | `#e2e8f0` | `#243049` | Borders and dividers |
| `--radius` | `rounded-card` | `0.75rem` | `0.75rem` | Corner radius of cards and buttons |
