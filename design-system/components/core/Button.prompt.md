Uppercase, pill-shaped action button — use for CTAs and form actions.

```jsx
<Button variant="primary" size="md">Download report</Button>
<Button variant="secondary">Learn more</Button>
<Button variant="ghost" size="sm">Skip</Button>
```

Variants: `primary` (vivid accent fill — the theme's `--color-accent`; use `md`/`lg` for AA on low-contrast accents), `secondary` (accent-strong outline), `ghost` (fills with `--color-accent-tint` on hover), `solidDark` (accent-strong fill, always safe). Sizes: `sm|md|lg`. Pass `iconLeft`/`iconRight` (Lucide SVG).
