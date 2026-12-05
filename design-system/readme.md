# Luiz Castilho — Design System

A visual language for **Luiz Castilho**, a consultancy in Artificial Intelligence, governance, data analysis, process management, project management, risk management and business continuity.

The system shares the identity of the **luizcastilho.com** site (Fase 1): an editorial,
magazine-grade look built on **Fraunces** (serif display) + **Inter** (body), generous paper,
full-bleed photography with dark protection gradients, and thin decorative rules. Instead of a single
accent, it offers **six selectable palettes, chosen per document** with `data-theme` (Decolagem,
Baliza, Vinil, Matinê, Pomar, Saque), on a **60/30/10** discipline — mostly neutral surface, a darker
ink/strong tone, and a **vivid accent used only as fill** (buttons, badges, rules). It is engineered
for **printed reports/documents, an institutional website, and slide decks**.

> Source reference: user-provided screenshot of an annual-report spread (green environmental report). The screenshot filename contained an OS-level combining accent that blocked programmatic pixel sampling, so colors were matched by eye to the reference rather than sampled. Photography in this system uses placeholders — supply real imagery to replace them.

## Content fundamentals

- **Voice:** corporate, modern, clean. Confident and plain-spoken — advisory, never salesy.
- **Person:** institutional third-person / "we" for the practice; "you" when addressing the client.
- **Casing:** section labels/eyebrows in UPPERCASE Inter with wide tracking; display headings in Fraunces, sentence case; body in sentence case.
- **Tone examples:** "Governance that keeps pace with your operations." · "We turn data into decisions your board can defend." · "Continuity is a plan you rehearse, not a document you file."
- **No emoji.** Numerals and short stat call-outs are used for emphasis (big-number blocks), sparingly.

## Visual foundations

- **Color (per-document theme):** pick one palette with `data-theme` on the document root (default `home`/Decolagem; `keynotes`/Saque is dark — slides only; the A4 report stays on a light theme). Each palette defines the semantic tokens `--surface-page/-card/-fill`, `--text-heading/-body/-muted`, `--color-link`, `--color-accent` (fill only) + `--text-on-accent`, `--color-accent-strong` (reversed panels + colored editorial flourishes) + `--text-on-strong`, `--border-hair`. 60/30/10: the vivid `--color-accent` is **fill-only** and never small text; colored flourishes on paper (drop-cap, pull-quote mark, big-stat numeral) use `--color-accent-strong`; labels use `--text-muted`. **One exception:** large display type on a full-bleed **cover over the dark photo scrim** may use `--color-accent` (e.g. the wordmark surname, a one-word accent in the title) — the near-black ground keeps every palette's accent ≥3:1 (AA large), and `--color-accent-strong` would vanish there.
- **Type:** **Fraunces** (serif display — headings, big numerals) paired with **Inter** (humanist body + uppercase labels). Labels ride wide letter-spacing (0.14em). Loaded via `@import` in `tokens/fonts.css`.
- **Layout:** magazine grid, multi-column body, full-bleed hero photos, section labels (muted) sitting above headings, thin 2px accent rules under/near titles.
- **Photography:** cool-to-neutral nature/architecture imagery, full-bleed, with a bottom dark **protection gradient** (`--overlay-photo`) so reversed white type stays legible.
- **Corners:** predominantly hard-edged (`--radius-none`); small 3–6px radius only on interactive controls. No pills except tags/toggles.
- **Cards:** `--surface-card` surface, hairline border or soft shadow (`--shadow-card`), square corners, an accent top-rule or a muted label — never a rounded left-border-accent card. Buttons are pills.
- **Borders/rules:** hairline `--border-hair` for structure; 2px accent rule as a heading underline/kicker motif.
- **Animation:** restrained — 150–200ms ease on hover/press only. No bounces.
- **Hover:** solid controls darken via `filter: brightness`; ghost controls fill with `--color-accent-tint`. **Press:** darken + 1px nudge, no scale.
- **Transparency/blur:** only in photo overlay gradients; UI surfaces are opaque.

## Iconography

No brand icon set was provided. Use **Lucide** (CDN, 1.75px stroke, outline) as the substitute icon system — it matches the clean institutional tone. Emoji are never used. The brand has **no supplied logo**: render the name "LUIZ CASTILHO" set in Fraunces wherever a mark is needed (see Brand cards). Do not fabricate a logomark.

## Index / manifest

- `styles.css` — global entry (imports all tokens + fonts).
- `tokens/` — `colors.css`, `typography.css`, `spacing.css`, `fonts.css`.
- `guidelines/` — foundation specimen cards (Colors, Type, Spacing, Brand).
- `components/` — Button, Badge, Tag, Card, SectionLabel, PullQuote, StatBlock.
- `slides/` — Title, SectionDivider, Content, BigStat, Quote slide templates.
- `documents/` — `ReportA4.html`, an A4 editorial report template (doc_page shell, print-ready).
- `SKILL.md` — portable Agent-Skill manifest.

## Intentional additions

- **SectionLabel, PullQuote, StatBlock** — editorial primitives from the report reference (muted label + accent rule, oversized quotation mark in accent-strong, big-number call-out). Added because the report layout depends on them.
- **Lucide icon set** — substitute for an unspecified icon system (flagged above).
