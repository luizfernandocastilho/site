# Luiz Castilho — Design System

A visual language for **Luiz Castilho**, a consultancy in Artificial Intelligence, governance, data analysis, process management, project management, risk management and business continuity.

The system is derived from an editorial annual-report layout (UN Environment Annual Report 2030 style): a clean, institutional, magazine-grade look built on a vivid **grass-green** accent, warm-charcoal ink, generous off-white paper, full-bleed photography with dark protection gradients, condensed uppercase display type, and thin decorative rules. It is engineered for **printed reports/documents, an institutional website, and slide decks**.

> Source reference: user-provided screenshot of an annual-report spread (green environmental report). The screenshot filename contained an OS-level combining accent that blocked programmatic pixel sampling, so colors were matched by eye to the reference rather than sampled. Photography in this system uses placeholders — supply real imagery to replace them.

## Content fundamentals

- **Voice:** corporate, modern, clean. Confident and plain-spoken — advisory, never salesy.
- **Person:** institutional third-person / "we" for the practice; "you" when addressing the client.
- **Casing:** section labels and display headings in UPPERCASE with wide tracking; body in sentence case.
- **Tone examples:** "Governance that keeps pace with your operations." · "We turn data into decisions your board can defend." · "Continuity is a plan you rehearse, not a document you file."
- **No emoji.** Numerals and short stat call-outs are used for emphasis (big-number blocks), sparingly.

## Visual foundations

- **Color:** one dominant accent — grass green (`--green-500 #4FB055`), deepening to forest (`--green-700`) for solid fills and reversed panels. Everything else is warm-charcoal ink on off-white paper. At most 1–2 background colors per surface.
- **Type:** Oswald (condensed display, uppercase headings + labels) paired with Source Sans 3 (humanist body). Labels ride wide letter-spacing (0.14em).
- **Layout:** magazine grid, `--maxw-page 1080px`, multi-column body, full-bleed hero photos, green section labels sitting above headings, thin 2px rules under titles.
- **Photography:** cool-to-neutral nature/architecture imagery, full-bleed, with a bottom dark **protection gradient** (`--overlay-photo`) so reversed white type stays legible.
- **Corners:** predominantly hard-edged (`--radius-none`); small 3–6px radius only on interactive controls. No pills except tags/toggles.
- **Cards:** white surface, hairline border or soft shadow (`--shadow-card`), square corners, a green top-rule or label as the accent — never a rounded left-border-accent card.
- **Borders/rules:** hairline `--line-200` for structure; 2px green rule as a heading underline motif.
- **Animation:** restrained — 150–200ms ease on hover/press only. No bounces.
- **Hover:** accent darkens one step (500→600); ghost controls fill with `--green-100`. **Press:** darken + 1px nudge, no scale.
- **Transparency/blur:** only in photo overlay gradients; UI surfaces are opaque.

## Iconography

No brand icon set was provided. Use **Lucide** (CDN, 1.75px stroke, outline) as the substitute icon system — it matches the clean institutional tone. Emoji are never used. The brand has **no supplied logo**: render the name "LUIZ CASTILHO" set in Oswald uppercase wherever a mark is needed (see Brand cards). Do not fabricate a logomark.

## Index / manifest

- `styles.css` — global entry (imports all tokens + fonts).
- `tokens/` — `colors.css`, `typography.css`, `spacing.css`, `fonts.css`.
- `guidelines/` — foundation specimen cards (Colors, Type, Spacing, Brand).
- `components/` — Button, Badge, Tag, Card, SectionLabel, PullQuote, StatBlock.
- `slides/` — Title, SectionDivider, Content, BigStat, Quote slide templates.
- `documents/` — `ReportA4.html`, an A4 editorial report template (doc_page shell, print-ready).
- `SKILL.md` — portable Agent-Skill manifest.

## Intentional additions

- **SectionLabel, PullQuote, StatBlock** — editorial primitives lifted directly from the report reference (green label, oversized quotation mark, big-number call-out). Added because the report layout depends on them.
- **Lucide icon set** — substitute for an unspecified icon system (flagged above).
