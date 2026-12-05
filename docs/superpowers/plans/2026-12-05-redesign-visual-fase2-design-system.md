# Redesign visual (Fase 2 — design-system) — Plano de Implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Levar a identidade da Fase 1 (Fraunces + Inter, 6 paletas por `data-theme`, regra 60/30/10) ao pacote `design-system/` (decks, relatório A4, componentes, guidelines), com o tema selecionável por documento.

**Architecture:** O pacote estiliza por tokens CSS, mas os templates hoje referenciam a **escala verde crua** (`--green-*`, `--ink-*`, `--paper-*`). Normalizamos os templates para **tokens semânticos**, redefinimos `tokens/colors.css` como base neutra + 6 blocos `[data-theme]` (mesmos hex da Fase 1), e trocamos as fontes. Cada deck/relatório recebe `data-theme="<paleta>"` na raiz (default Decolagem).

**Tech Stack:** HTML/CSS + componentes `.jsx` (tokens em objetos de estilo inline); fontes via `@import` Google Fonts; Prettier como único gate automatizado do pacote.

**Spec:** `docs/superpowers/specs/2026-12-05-redesign-visual-fase2-design-system-design.md` (ler junto; reusa os hex da Fase 1 — ver `docs/superpowers/specs/2026-12-05-redesign-visual-paletas-por-secao-design.md` e o arquivo já entregue `src/styles/global.css`).

## Global Constraints

- **Escopo = só `design-system/`.** Não tocar `src/`, `api/`, nem `src/content`.
- **Reusar os hex da Fase 1 exatamente.** A fonte de verdade dos 6 temas (bg/surface/surface-strong/on-strong/text/muted/link/accent/accent-contrast/border) é o `src/styles/global.css` já em produção; esta fase só os mapeia para os nomes semânticos do pacote.
- **Acento vivo (`--color-accent`) só como preenchimento** (botão/selo/régua ≤3px). Flourishes em cor → `--color-accent-strong`; rótulos → `--text-muted`; ações/links → `--color-link`. Nunca acento vivo como texto.
- **Contraste WCAG AA.** Botões sobre acento vivo em texto grande+bold (como na Fase 1).
- **Sem build/test no pacote.** Gate por tarefa: `npm run lint` (prettier --check, repo inteiro) + greps de verificação + (quando a cor muda) a checagem de contraste da Fase 1. **Conferência visual é manual no navegador** (a extensão do Chrome não está conectada nesta sessão) — cada tarefa lista o que abrir.
- Fluxo do repo: issue → branch → PR (`Closes #N`). Rodapé de atribuição desta sessão.

## Review Focus

- **Acento vivo vazando para texto** (capitular, kicker, aspa, numeral, rótulo): tem de ser `--color-accent-strong` ou `--text-muted`, nunca `--color-accent`. → Tasks 2–6.
- **Contraste em painéis reversos/escuros** (`--text-on-strong` + o 2º nível a ~0.72) nas 6 paletas, inclusive Saque. → Tasks 3, 4, 5.
- **Barras/rodapés/tags full-bleed** permanecerem no acento vivo em vez de ir para `--color-accent-strong`. → Task 5.
- **`data-theme` não cascatear nos componentes `.jsx`** (só cascateia via ancestral no preview que os renderiza). → Tasks 2, 3.
- **Relatório A4 renderizar Saque** (dark em impressão): tem de travar em tema claro. → Task 5.
- **Tokens antigos / fontes órfãs deixados para trás** (`--green-*`/`--ink-*`/`--paper-*`, TTFs Oswald/Source Sans). → Task 7.

---

### Task 1: Tokens — fontes + base neutra + 6 paletas (contrato semântico)

**Files:**

- Modify: `tokens/fonts.css` (`@import` → Fraunces + Inter)
- Modify: `tokens/typography.css` (`--font-display`/`--font-body`)
- Modify: `tokens/colors.css` (base neutra + 6 `[data-theme]` + contrato semântico)

**Interfaces:**

- Produces: contrato semântico que os templates passam a consumir — `--color-accent`, `--color-accent-strong`, `--color-accent-tint`, `--text-on-accent`, `--text-on-strong`, `--text-heading`, `--text-body`, `--text-muted`, `--color-link`, `--surface-page`, `--surface-card`, `--surface-fill`, `--border-hair`, `--overlay-photo`. `:root` = neutro; `[data-theme="home|certifications|atuacao|publications|resources|keynotes"]` sobrescrevem. (Mantém `--font-display`/`--font-body`.)

- [ ] **Step 1:** `fonts.css`: trocar o `@import` por Fraunces (`opsz,wght`) + Inter (`wght`, com itálico — o pacote usa itálico). `typography.css`: `--font-display: 'Fraunces', Georgia, serif;` `--font-body: 'Inter', system-ui, sans-serif;` (manter o restante da escala).
- [ ] **Step 2:** `colors.css`: definir `:root` neutro (mesmo papel/tinta da Fase 1) no contrato semântico acima, acrescentando `--color-link`, `--text-on-strong`, e `--color-accent-tint`/`--surface-fill` (lavagem clara). Mapear os nomes conforme a §1 do spec: `--surface-page`←bg, `--surface-card`←surface, `--color-accent-strong`←surface-strong, `--text-on-strong`←on-strong, `--text-heading`/`--text-body`←text, `--text-muted`←muted, `--color-link`←link, `--color-accent`←accent, `--text-on-accent`←accent-contrast, `--border-hair`←border. Manter `--overlay-photo`.
- [ ] **Step 3:** Acrescentar os 6 blocos `[data-theme]` copiando os hex de cada tema do `src/styles/global.css` (Decolagem/Baliza/Vinil/Matinê/Pomar/Saque) e aplicando o mesmo mapeamento. **Manter** a escala antiga (`--green-*`/`--ink-*`/`--paper-*`) definida por ora, para os templates ainda não normalizados (Tasks 2–6) não quebrarem no meio do refactor; a remoção acontece só na Task 7, quando nada mais os referencia.
- [ ] **Step 4 (verificar):** `npm run lint` → PASS. `grep -c "data-theme" tokens/colors.css` = 6 blocos; contrato completo no `:root`. Rodar a checagem de contraste da Fase 1 sobre os nomes mapeados (text/muted/link/on-strong ≥4.5; accent-contrast/accent ≥3.0 large) — mesma saída da Fase 1.
- [ ] **Step 5:** Commit — `feat(ds): fontes Fraunces+Inter e paletas por data-theme nos tokens`.

---

### Task 2: Componentes core (Button, Badge, Tag, Card, core.card.html)

**Files:**

- Modify: `components/core/Button.jsx`, `components/core/Badge.jsx`, `components/core/Tag.jsx`, `components/core/Card.jsx`, `components/core/core.card.html`

**Interfaces:** Consumes: contrato da Task 1.

- [ ] **Step 1:** Trocar todo `var(--green-*)`/`--ink-*`/`--paper-*` (nos objetos de estilo `.jsx` e no `.html`) pelos semânticos. **Button:** pílula (`--radius-pill`), fundo `--color-accent`, texto `--text-on-accent` grande+bold; variante sólida-escura usa `--color-accent-strong`/`--text-on-strong`; hover `filter: brightness(0.94)`; ghost preenche com `--color-accent-tint`. **Badge/Tag:** fundo acento ou tint, texto conforme. **Card:** superfície `--surface-card`, borda `--border-hair`, régua/― topo no acento (≤3px). Sem acento como texto.
- [ ] **Step 2 (verificar):** `npm run lint` → PASS. `grep -rE "green-|ink-|paper-" components/core` → vazio. Visual (manual): abrir `components/core/core.card.html` dentro de um elemento com `data-theme` e conferir em 2–3 temas.
- [ ] **Step 3:** Commit — `feat(ds): componentes core tematizados (pílula, acento só preenchimento)`.

---

### Task 3: Componentes editoriais (SectionLabel, PullQuote, StatBlock, editorial.card.html)

**Files:**

- Modify: `components/editorial/SectionLabel.jsx`, `components/editorial/PullQuote.jsx`, `components/editorial/StatBlock.jsx`, `components/editorial/editorial.card.html`

**Interfaces:** Consumes: contrato da Task 1.

- [ ] **Step 1:** Trocar tokens antigos por semânticos. **SectionLabel:** uppercase em `--text-muted` (não acento). **PullQuote:** aspa/marca em `--color-accent-strong`; texto em `--text-heading`/`--text-body`. **StatBlock:** numeral grande em `--color-accent-strong`; se em painel reverso, fundo `--color-accent-strong` + `--text-on-strong`, com o rótulo secundário derivado de `--text-on-strong` a ~0.72 de opacidade.
- [ ] **Step 2 (verificar):** `npm run lint` → PASS. `grep -rE "green-|ink-|paper-" components/editorial` → vazio; nenhum flourish em `--color-accent` (grep por `--color-accent)` sem `-strong`/`-tint` nesses arquivos deve ser só preenchimentos, não textos). Visual (manual) em 2 temas + Saque.
- [ ] **Step 3:** Commit — `feat(ds): primitivos editoriais em accent-strong (flourishes legíveis)`.

---

### Task 4: Slides (Title, SectionDivider, Content, BigStat, Quote, index)

**Files:**

- Modify: `slides/TitleSlide.html`, `slides/SectionDivider.html`, `slides/ContentSlide.html`, `slides/BigStatSlide.html`, `slides/QuoteSlide.html`, `slides/index.html`

**Interfaces:** Consumes: Tasks 1–3.

- [ ] **Step 1:** Trocar tokens antigos por semânticos em cada slide. **SectionDivider** (painel reverso): fundo `--color-accent-strong` + `--text-on-strong` (não o acento vivo). **BigStat:** numeral em `--color-accent-strong`. Pôr `data-theme` no elemento raiz de cada slide (default `home`/Decolagem); `index.html` pode demonstrar os temas.
- [ ] **Step 2 (verificar):** `npm run lint` → PASS. `grep -rE "green-|ink-|paper-" slides` → vazio. Visual (manual): abrir `slides/index.html`, trocar `data-theme` e conferir Decolagem + Saque (escuro ok para slide).
- [ ] **Step 3:** Commit — `feat(ds): slides tematizados por data-theme (reverso em accent-strong)`.

---

### Task 5: Relatório A4 (ReportA4.html, doc-page.js)

**Files:**

- Modify: `documents/ReportA4.html`, `documents/doc-page.js` (só se referenciar cor)

**Interfaces:** Consumes: Tasks 1–3.

- [ ] **Step 1:** Trocar tokens antigos por semânticos. **Footbar e cover-tag full-bleed** → `--color-accent-strong` + `--text-on-strong` (não o acento vivo). **Drop-cap, kicker, aspa, numeral** → `--color-accent-strong`. Pôr `data-theme` na raiz do documento travado em tema **claro** (default Decolagem; impedir Saque — ex.: só aceitar temas claros no shell).
- [ ] **Step 2 (verificar):** `npm run lint` → PASS. `grep -nE "green-|ink-|paper-" documents` → vazio. Visual (manual): abrir `ReportA4.html`, conferir em Decolagem e num 2º tema claro (Matinê); confirmar que Saque não se aplica.
- [ ] **Step 3:** Commit — `feat(ds): relatório A4 tematizado (claro), barras em accent-strong`.

---

### Task 6: Guidelines (specimens)

**Files:**

- Modify: `guidelines/colors-usage.html`, `guidelines/colors-green.html`, `guidelines/colors-neutrals.html`, `guidelines/type-display.html`, `guidelines/type-body.html`, `guidelines/type-labels.html`, `guidelines/brand-wordmark.html`, `guidelines/brand-footer.html`, `guidelines/spacing-scale.html`, `guidelines/spacing-shape.html`

**Interfaces:** Consumes: Tasks 1–3.

- [ ] **Step 1:** Trocar tokens antigos por semânticos e atualizar o conteúdo dos specimens: `colors-green.html` passa a mostrar **as 6 paletas** (renomear o título/descrição para "paletas"); `colors-usage`/`colors-neutrals` refletem o novo contrato e a regra 60/30/10; specimens de tipo mostram Fraunces/Inter; `brand-wordmark` usa Fraunces; `spacing-*` só trocam tokens.
- [ ] **Step 2 (verificar):** `npm run lint` → PASS. `grep -rE "green-|ink-|paper-" guidelines` → vazio. Visual (manual): abrir os specimens de cor e tipo.
- [ ] **Step 3:** Commit — `feat(ds): guidelines atualizadas (6 paletas, Fraunces/Inter)`.

---

### Task 7: Narrativa, remoção de órfãos e varredura final

**Files:**

- Modify: `readme.md`, `SKILL.md`; remover `fonts/Oswald*`, `fonts/SourceSans3*`, `fonts/fontes.css`, `fonts/gerar_estaticas.py`/`fonts/README.md` se não mais referenciados; `tokens/colors.css` (remoção final da escala verde se ainda presente).

- [ ] **Step 1:** Reescrever `readme.md` e `SKILL.md`: identidade = Fraunces + Inter, 6 paletas selecionáveis por `data-theme` (default Decolagem; Saque só slides; A4 claro), acento só preenchimento + flourishes em accent-strong, 60/30/10. Atualizar o índice/manifesto.
- [ ] **Step 2:** Remover os arquivos de fonte antigos órfãos (confirmar com `grep -rniE "oswald|source ?sans" design-system` → vazio, fora de histórico) e qualquer `--green-*`/`--ink-*`/`--paper-*` remanescente no `colors.css`.
- [ ] **Step 3 (verificar — varredura final):** `grep -rE "green-|ink-|paper-|Oswald|Source Sans" design-system` → vazio; `npm run lint` → PASS; rodar a checagem de contraste da Fase 1 sobre o mapeamento final (todas as paletas). Listar no PR o que abrir no navegador para conferência visual.
- [ ] **Step 4:** Commit final e **abrir PR** com `Closes #<issue>`.

---

## Antes de começar

Abrir a issue da Fase 2 (convenção do repo) e criar o branch `feat/redesign-visual-fase2-ds` (ou worktree). Commits/PR levam o rodapé de atribuição desta sessão.

## Notas

- Os hex das 6 paletas já existem e estão em produção em `src/styles/global.css`; esta fase não os reinventa, só os mapeia para os nomes do pacote.
- Preview é manual (navegador) porque o pacote não tem build/test e a extensão do Chrome não está conectada; cada tarefa diz o que abrir.
