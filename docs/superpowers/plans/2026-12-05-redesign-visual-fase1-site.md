# Redesign visual (Fase 1 — site) — Plano de Implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Dar ao site uma identidade editorial moderna com tipografia Fraunces + Inter e **uma paleta de cor por seção**, trocada sem JavaScript, mantendo navegação, conteúdo e performance.

**Architecture:** O site já estiliza por **tokens CSS** (`:root` em `src/styles/global.css`) lidos por todos os componentes, e o `BaseLayout` conhece a seção via `navKey`. Acrescentamos `data-theme={navKey}` no `<html>` e definimos um tema base neutro + 6 overrides `[data-theme="…"]`. Como os componentes já leem os tokens, a cor cascateia; o trabalho de componente é **repaginar** (não reestruturar): novas fontes, botão-pílula, eyebrow, títulos em Fraunces, e remover cores fixas / uso excessivo do acento.

**Tech Stack:** Astro 5 (sem Tailwind), CSS puro com custom properties, fontes woff2 auto-hospedadas, Vitest (só `i18n`), Prettier, Lighthouse CI.

**Spec:** `docs/superpowers/specs/2026-12-05-redesign-visual-paletas-por-secao-design.md` (ler junto; os mockups-alvo estão em `docs/superpowers/specs/2026-12-05-redesign-visual-mockups/`).

## Global Constraints

- **Sem runtime JS.** Tema por `data-theme`/CSS; dropdown e toggle continuam sem JS.
- **Performance e Acessibilidade ≥ 95** no Lighthouse (`lighthouserc.json`, build com `BASE_PATH=/`); **contraste WCAG AA** em todo texto.
- **Escopo = apresentação.** Não alterar conteúdo (`src/content/**`), rotas, `nav.ts`, i18n, `api/`, Umami, nem `design-system/` (isso é a Fase 2).
- **Fontes auto-hospedadas** em woff2, com `preload`; sem CDN.
- Caminhos de asset com `withBase(...)`. Gate antes de cada commit: `npm run check && npm test && npm run lint`.
- Fluxo do repo: issue → branch → PR (`Closes #N`). Rodapé de atribuição nos commits/PR conforme a sessão.
- **Acento (10%) só como preenchimento** de `.btn`/selo/painel "cheio" (com `--color-accent-contrast` por cima). **Nunca** como texto pequeno: links de ação usam `--color-link` (seguro).

## Review Focus

- **Contraste do acento como texto / texto sobre fundo:** verde-neon, amarelo, laranja e vermelho reprovam como texto pequeno; `muted` precisa de ≥4.5:1. → Tasks 3, 7, 8 (introdução de `--color-link`, verificação por par).
- **Tema escuro (Palestras/Saque):** foco visível e contraste do amarelo sobre grafite; header/rodapé escuros legíveis. → Tasks 3, 6.
- **Painel "slide" sem capa usando `--color-accent` como fundo inteiro:** estoura o 10% e o contraste. Vira preenchimento secundário (`--color-surface-strong`/`--color-on-strong`). → Tasks 7, 8.
- **Carregamento de fonte (FOUT/CLS) derrubando LCP/Lighthouse:** `preload` + `font-display: swap` + subset. → Tasks 1, 9.
- **Navegação mobile (checkbox-hack) e `prefers-reduced-motion`** continuarem funcionando após repaginar o header. → Task 6.

---

### Task 1: Fontes auto-hospedadas (Fraunces + Inter)

**Files:**

- Create: `public/fonts/fraunces-latin.woff2`, `public/fonts/inter-latin.woff2` (e itálicos se usados: `fraunces-italic-latin.woff2`)
- Modify: `src/styles/global.css:1-44` (`@font-face` e tokens `--font-display`/`--font-body`)
- Modify: `src/layouts/BaseLayout.astro:33-40` (preloads)

**Interfaces:**

- Produces: tokens `--font-display: 'Fraunces', Georgia, serif;` e `--font-body: 'Inter', system-ui, sans-serif;` disponíveis globalmente.

- [ ] **Step 1:** Obter os binários variáveis (Google Fonts) e gerar woff2 subset latin. Approach: `pyftsubset Fraunces[opsz,wght].ttf --unicodes="U+0000-00FF,U+0100-017F,U+2000-206F,U+20AC" --flavor=woff2 --output-file=public/fonts/fraunces-latin.woff2` (idem Inter com eixo `wght`). Manter eixos variáveis de peso; Fraunces com `opsz` se couber no orçamento.
- [ ] **Step 2:** Em `global.css`, substituir os `@font-face` de Oswald/Source Sans pelos de Fraunces/Inter (`font-display: swap`, `font-weight` como range variável) e apontar `--font-display`/`--font-body` para as novas famílias. Remover o token `--font-sans` legado só se nada o referenciar (senão, apontar para `--font-body`).
- [ ] **Step 3:** Em `BaseLayout.astro`, trocar os dois `<link rel="preload">` de fonte para os novos woff2.
- [ ] **Step 4 (verificar):** `npm run build` → PASS. Depois `npm run dev` e abrir `/pt`: o `<h1>` do hero renderiza em serifada (Fraunces) e o corpo em Inter; sem erro 404 de fonte no console.
- [ ] **Step 5:** Commit — `feat(design): auto-hospeda Fraunces + Inter e atualiza tokens de fonte`.

---

### Task 2: Mecanismo de tema + base neutra + limpeza do uso do acento

**Files:**

- Modify: `src/styles/global.css` (bloco `:root` e estilos de base `a`, `h1/h2/h3`, `.section-label`, foco)
- Modify: `src/layouts/BaseLayout.astro:29` (`<html lang={locale}>` → acrescentar `data-theme={navKey}`)

**Interfaces:**

- Produces: **contrato de tokens** que todo tema define (Task 3 preenche por seção):
  `--color-bg`, `--color-surface`, `--color-surface-strong`, `--color-on-strong`, `--color-text`,
  `--color-muted`, `--color-link`, `--color-accent`, `--color-accent-contrast`, `--color-border`.
  Mantém `--color-accent-vivid: var(--color-accent)` (compat da régua 3px). `--color-link` é a cor
  **segura** para texto interativo; `--color-accent` é só preenchimento.

- [ ] **Step 1:** Em `BaseLayout.astro`, adicionar `data-theme={navKey}` ao `<html>`. Páginas sem seção correspondente (ex.: `navKey="privacy"`) não casam nenhum `[data-theme]` e herdam o `:root` neutro.
- [ ] **Step 2:** Redefinir `:root` como **tema neutro (papel/tinta, sem acento vivo)** preenchendo o contrato:
      `--color-bg:#F7F6F2; --color-surface:#FFFFFF; --color-surface-strong:#22252B; --color-on-strong:#F4F5F3; --color-text:#1F2430; --color-muted:#5A6472; --color-link:#1F2430; --color-accent:#2B2D7C; --color-accent-contrast:#FFFFFF; --color-border:#E3E1DB; --color-accent-vivid:var(--color-accent);`
      Manter os tokens não-cromáticos (`--font-*`, `--ls-label`, `--radius`, `--space`, `--maxw`) e acrescentar `--radius-pill:999px`.
- [ ] **Step 3:** Corrigir o **uso excessivo do acento** nos estilos de base: `h1,h2,h3` em `--color-text`; `h2` perde a régua em `--color-accent` (usar `1px solid var(--color-border)` discreta ou remover); `h2[id$='-title']` em `--color-text`; `.section-label` em `--color-muted` (ou `--color-link`), não no acento; `a { color: var(--color-link); text-decoration: underline; }`; **manter** o foco (`:focus-visible`) em `--color-accent`.
- [ ] **Step 4 (verificar):** `npm run check && npm run build` → PASS. `/pt/privacidade` renderiza neutro (papel/tinta), títulos na tinta, sem linha laranja sob `h2`. Inspecionar `<html>`: tem `data-theme="privacy"`.
- [ ] **Step 5:** Commit — `feat(design): data-theme por seção + base neutra e tokens de link/preenchimento`.

---

### Task 3: As 6 paletas por seção + verificação de contraste

**Files:**

- Modify: `src/styles/global.css` (acrescentar os blocos `[data-theme="…"]`)

**Interfaces:**

- Consumes: contrato de tokens da Task 2.
- Produces: tema aplicado por `navKey` (`home`, `certifications`, `atuacao`, `publications`, `resources`, `keynotes`).

- [ ] **Step 1:** Adicionar um bloco por seção, cada um redefinindo o contrato. Valores fixados (spec):
  - `[data-theme="home"]` **Decolagem** — `--color-bg:#F2F5F8; --color-surface:#FFFFFF; --color-surface-strong:#122A4A; --color-on-strong:#F2F5F8; --color-text:#122A4A; --color-muted:#4A5A72; --color-link:#122A4A; --color-accent:#FF5A1F; --color-accent-contrast:#FFFFFF; --color-border:#D8DEE6;`
  - `[data-theme="certifications"]` **Baliza** — `--color-bg:#F7F6F2; --color-surface:#FFFFFF; --color-surface-strong:#2B2D7C; --color-on-strong:#F7F6F2; --color-text:#2B2D7C; --color-muted:#585D82; --color-link:#2B2D7C; --color-accent:#FC1512; --color-accent-contrast:#FFFFFF; --color-border:#E2E1DC;`
  - `[data-theme="atuacao"]` **Vinil** — `--color-bg:#FAF6F1; --color-surface:#FFFFFF; --color-surface-strong:#2E1430; --color-on-strong:#FAF6F1; --color-text:#2E1430; --color-muted:#6A5560; --color-link:#2E1430; --color-accent:#FF2E7E; --color-accent-contrast:#FFFFFF; --color-border:#ECE4DC;`
  - `[data-theme="publications"]` **Matinê** — `--color-bg:#FFF4E6; --color-surface:#FFFFFF; --color-surface-strong:#4B2E2B; --color-on-strong:#FFF4E6; --color-text:#4B2E2B; --color-muted:#785A55; --color-link:#4B2E2B; --color-accent:#CB0F3C; --color-accent-contrast:#FFFFFF; --color-border:#EFE2CF;`
  - `[data-theme="resources"]` **Pomar** — `--color-bg:#EEF2EC; --color-surface:#FFFFFF; --color-surface-strong:#143B2E; --color-on-strong:#EEF2EC; --color-text:#143B2E; --color-muted:#44584E; --color-link:#143B2E; --color-accent:#12D66B; --color-accent-contrast:#06301C; --color-border:#DCE7DF;`
  - `[data-theme="keynotes"]` **Saque (escuro)** — `--color-bg:#222326; --color-surface:#2C2D31; --color-surface-strong:#111113; --color-on-strong:#F2F2F0; --color-text:#F2F2F0; --color-muted:#B9BABD; --color-link:#F2F2F0; --color-accent:#FFFF00; --color-accent-contrast:#222326; --color-border:#3A3B3F;`
- [ ] **Step 2 (verificar visual):** `npm run build && npm run preview`. Abrir `/pt`, `/pt/certificacoes`, `/pt/atuacao`, `/pt/publicacoes`, `/pt/recursos`, `/pt/keynotes`: cada página inteira (incl. header e rodapé) assume a paleta; Palestras fica escura. Confirmar nos equivalentes `/en/...`.
- [ ] **Step 3 (verificar contraste WCAG AA):** para cada tema computar as razões (ferramenta de contraste): `text`×`bg` ≥ 4.5; `muted`×`bg` ≥ 4.5 (ajustar o `muted` se faltar — fine-tuning delegado); `accent-contrast`×`accent` ≥ 4.5 para texto normal **ou** ≥ 3.0 aceitando que botões são grandes/negrito; `on-strong`×`surface-strong` ≥ 4.5. No tema Saque, conferir foco amarelo visível sobre grafite. Registrar as razões no corpo do PR.
- [ ] **Step 4:** Commit — `feat(design): paletas por seção (Decolagem/Baliza/Vinil/Matinê/Pomar/Saque)`.

---

### Task 4: Primitivos de apresentação — botão-pílula e cabeçalho de seção

**Files:**

- Modify: `src/styles/global.css` (regra `.btn` global — hoje o `.btn` vive só no `<style>` do Hero; promover a classe utilitária global), `.section-label`, e um utilitário de "eyebrow".

**Interfaces:**

- Produces: `.btn` (pílula: `border-radius: var(--radius-pill); background: var(--color-accent); color: var(--color-accent-contrast); font-weight:700; padding:0.7rem 1.4rem;`), `.section-eyebrow` (rótulo maiúsculo em Inter, `letter-spacing: var(--ls-label)`, cor `--color-muted`), e `h2[id$='-title']` grande em Fraunces.

- [ ] **Step 1:** Adicionar `.btn` global (pílula, acento, `--color-accent-contrast`, hover `filter: brightness(1.06)`), garantindo que não dependa de estar dentro do Hero.
- [ ] **Step 2:** Definir `.section-eyebrow` e ajustar `h2[id$='-title']` (tamanho `clamp(2.2rem,5.5vw,3.4rem)`, Fraunses, cor `--color-text`).
- [ ] **Step 3 (verificar):** `npm run check && npm run lint && npm run build` → PASS. Em `/pt` o botão de contato aparece como pílula no acento da seção.
- [ ] **Step 4:** Commit — `feat(design): botão-pílula e cabeçalho de seção (eyebrow + título Fraunces)`.

---

### Task 5: Repaginar `Hero.astro`

**Files:**

- Modify: `src/components/Hero.astro` (`<style>` e, se preciso, marcação mínima para o eyebrow)

**Interfaces:**

- Consumes: tokens (Tasks 2–3), `.btn`/`.section-eyebrow` (Task 4).

- [ ] **Step 1:** Repaginar: `#hero-name` grande em Fraunces na `--color-text` (não no acento); `.hero-headline`/`.hero-bio` em Inter/`--color-muted`/`--color-text`; o `.btn` de contato como pílula; `.social-link` discreto em `--color-link`. Opcional: um `.section-eyebrow` "Início" acima do nome, batendo o mockup `mapa-secoes.html`.
- [ ] **Step 2 (verificar):** `/pt` (tema Decolagem) confere com o hero do mockup; `/en` idem.
- [ ] **Step 3:** Commit — `feat(design): repagina o Hero para a linguagem editorial`.

---

### Task 6: Repaginar `Header.astro` + `LanguageToggle.astro` (chrome por seção)

**Files:**

- Modify: `src/components/Header.astro` (`<style>`)
- Modify: `src/components/LanguageToggle.astro` (`<style>`, se houver cor fixa)

**Interfaces:**

- Consumes: tokens por seção.

- [ ] **Step 1:** Reapontar o header aos tokens: fundo `color-mix(... var(--color-bg) ...)` segue a seção; `.brand` em `--color-text`; links `--color-muted`→hover `--color-text`; item ativo (`[aria-current='page']`) com sublinhado em `--color-accent`; dropdown (`.nav-dropdown`) em `--color-surface`/`--color-border`. Preservar o checkbox-hack mobile e `prefers-reduced-motion`.
- [ ] **Step 2:** Ajustar `LanguageToggle.astro` aos tokens (sem cor fixa).
- [ ] **Step 3 (verificar):** header e rodapé assumem a cor de cada seção; em `/pt/keynotes` o header fica escuro e legível, item ativo visível; dropdown de Atuação abre no hover/foco e, em largura ≤40rem, pelo chevron (sem JS); foco visível em todos.
- [ ] **Step 4:** Commit — `feat(design): header/toggle tematizados por seção`.

---

### Task 7: Repaginar cards com painel "slide" — `SectionDecks.astro` + `Atuacao.astro`

**Files:**

- Modify: `src/components/SectionDecks.astro` (`<style>`), `src/components/Atuacao.astro` (`<style>`)

**Interfaces:**

- Consumes: tokens por seção; regra do acento (Global Constraints).

- [ ] **Step 1:** Remover cores fixas e uso do acento como fundo de painel inteiro:
  - `.deck-slide`/`.atuacao-slide` sem capa → fundo `var(--color-surface-strong)`, texto `var(--color-on-strong)` (preenchimento "cheio" temático), `border-top: 3px solid var(--color-accent)`.
  - Apagar o override `#publications .deck-slide { background:#a35139 }` e o `background:#a35139` fixo de `.atuacao-slide`; trocar os `#f3f4f6` fixos por `var(--color-on-strong)`; manter `#f3f4f6`/scrim **apenas** sobre foto (legibilidade independe do tema).
  - `.deck-action`/`.atuacao-action` → `color: var(--color-link)` (não acento).
  - Hover do card: `border-color: var(--color-accent)` pode ficar; títulos de slide em Fraunces.
- [ ] **Step 2 (verificar):** `/pt/recursos` e `/pt/publicacoes` (decks) e `/pt/atuacao` (grade) seguem a paleta da seção; nenhum verde/terracota fixo remanescente (`grep -n "#a35139\|#4fb055" src/components` → vazio); contraste do texto do slide ok.
- [ ] **Step 3:** Commit — `feat(design): decks/atuação tematizados, sem cores fixas`.

---

### Task 8: Repaginar cards de lista — `Articles`, `Relatorios`, `Livros`, `Keynotes`, `Certifications`

**Files:**

- Modify: `src/components/Articles.astro`, `src/components/Relatorios.astro`, `src/components/Livros.astro`, `src/components/Keynotes.astro`, `src/components/Certifications.astro` (todos `<style>`)

**Interfaces:**

- Consumes: tokens por seção; mesmo padrão da Task 7.

- [ ] **Step 1:** Em cada um: `*-slide` sem capa → `var(--color-surface-strong)` + `var(--color-on-strong)` + `border-top: 3px solid var(--color-accent)` (substituir `background: var(--color-accent)` e o fallback `#4fb055`); `*-action`/`.cert-verify` → `color: var(--color-link)`; títulos (`*-title`, `*-slide-title`, `.cert-name`) em Fraunces quando fizer sentido; manter `--color-surface`/`--color-border`/`--color-muted` nas superfícies e metadados. Cards com capa **mantêm a imagem** como visual (apenas corpo repaginado). O foco dos `summary.*-action` segue em `--color-accent`.
- [ ] **Step 2 (verificar):** `/pt/publicacoes/artigos`, `/pt/publicacoes/analises-e-relatorios`, `/pt/publicacoes/livros`, `/pt/keynotes`, `/pt/certificacoes` seguem a paleta; `grep -rn "#4fb055\|var(--color-accent-vivid, #4fb055)" src/components` → vazio; links de ação legíveis (sem acento como texto); formulário gated (`DownloadGate`) continua abrindo no `<details>`.
- [ ] **Step 3:** Commit — `feat(design): cards de lista tematizados e links de ação seguros`.

---

### Task 9: Limpeza, gate completo e verificação de performance/acessibilidade

**Files:**

- Modify: `src/styles/global.css` (remover comentário "TESTE"), remover `public/fonts/oswald-*.woff2` e `source-sans-*` antigos se não mais referenciados.

- [ ] **Step 1:** Remover o comentário "TESTE" do bloco de tokens e os arquivos de fonte antigos órfãos (`grep -rn "Oswald\|Source Sans" src/` → só o que foi intencionalmente mantido, idealmente vazio).
- [ ] **Step 2 (gate):** `npm run check && npm test && npm run lint` → PASS (os testes de `i18n` não mudam).
- [ ] **Step 3 (Lighthouse):** build com `BASE_PATH=/` e rodar o Lighthouse do projeto (`lighthouserc.json`): **Performance ≥ 95 e Acessibilidade ≥ 95** em uma página representativa clara e na escura (`/pt` e `/pt/keynotes`). Se faltar, ajustar (peso de fonte, contraste) e repetir.
- [ ] **Step 4 (revisão visual final):** abrir as 6 seções + privacidade em PT e EN; conferir contra os mockups e que o acento aparece só em botões/selos/painel cheio.
- [ ] **Step 5:** Commit final e **abrir PR** com `Closes #<issue>` e as razões de contraste no corpo.

---

## Antes de começar

Abrir a issue no GitHub descrevendo a Fase 1 (convenção do repo) e criar o branch (ex.: `feat/redesign-visual-fase1`) — ou um worktree isolado via `superpowers:using-git-worktrees` no momento da execução. Os commits/PR levam o rodapé de atribuição desta sessão.

## Notas de proporção / decisões herdadas

- Os mockups usam cards de texto coloridos; as páginas reais são **grades com capa de imagem**. Mantemos as imagens (Approach B: repaginar, não reestruturar). O painel "cheio" temático aparece nos **cards sem capa** (painéis "slide").
- Fase 2 (`design-system/`, decks/relatórios) reaproveita estas fontes, paletas e regras 60/30/10, com spec próprio.
