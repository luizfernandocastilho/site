# Redesign visual (Fase 2 — design-system) — identidade da Fase 1 nos decks e relatórios

**Data:** 2026-12-05
**Status:** aguardando aprovação do dono
**Escopo:** o pacote `design-system/` (decks, relatório A4, componentes, guidelines, tokens, manifesto). Sem tocar no site (`src/`), no `api/`, nem no conteúdo.
**Depende de:** Fase 1 (site) — `docs/superpowers/specs/2026-12-05-redesign-visual-paletas-por-secao-design.md`, já implementada e no ar. Esta fase **reaproveita** aquela identidade.

## Intenção e porquê

A Fase 1 deu ao site uma identidade nova (Fraunces + Inter, 6 paletas por seção, regra 60/30/10),
divergindo do `design-system/`, que ainda é a linguagem antiga (verde-grama + Oswald + Source Sans)
dos **decks e relatórios**. A Fase 2 realinha o pacote à nova identidade, para que decks e relatórios
combinem com o site. Decisão do dono: **modelo B** — as **6 paletas selecionáveis por documento**
(cada deck/relatório escolhe um tema), reusando o mecanismo `data-theme` da Fase 1.

## Objetivos

- **Tipografia:** trocar Oswald→**Fraunces** (display) e Source Sans→**Inter** (corpo) no pacote.
- **Seis paletas selecionáveis por documento** via `data-theme="…"` no elemento raiz do deck/relatório
  (Decolagem, Baliza, Vinil, Matinê, Pomar, Saque), com **Decolagem como tema padrão**.
- **Normalizar os templates para tokens semânticos:** hoje eles referenciam a escala verde crua
  (`--green-500/600/700/100…`, 90+ ocorrências). Trocar esses usos por aliases semânticos
  (`--color-accent`, `--color-accent-strong`, `--color-accent-tint`, `--text-on-accent`…) para que a
  troca de tema funcione sem editar template a template depois.
- **Aplicar a disciplina da Fase 1:** acento vivo só como preenchimento de botão/selo/régua; painéis
  "cheios"/reversos usam o preenchimento escuro do tema (não o acento); links/ações em cor segura;
  botões-pílula; contraste WCAG AA.
- **Reescrever a narrativa** (`readme.md`, `SKILL.md`, guidelines de cor/tipografia) para descrever a
  nova identidade em vez de "verde-grama + Oswald".

## Não-objetivos

- **Não** tocar no site (`src/`), já entregue na Fase 1.
- **Não** mudar a estrutura dos templates (grid, slots, shell do `ReportA4`/`doc-page.js`), só a
  camada visual (tokens + estilos que os consomem).
- **Não** criar novos templates de slide/relatório nem novos componentes.
- **Não** mexer em `api/`, conteúdo (`src/content`), ou nas capas PDF já geradas.

## Anti-objetivos

- Nomes de token mentindo (ex.: `--green-500` valendo laranja) — por isso normalizamos em vez de
  remapear a escala.
- Acento vivo cobrindo áreas grandes (painel/slide inteiro), quebrando o 60/30/10.
- Texto sobre acento vivo em tamanho pequeno (reprova AA); relatório A4 em tema escuro (impraticável
  em impressão).
- Decks/relatórios parecendo um pacote diferente do site.

## Restrições

- HTML/CSS dos templates do pacote; fontes via **`@import` do Google Fonts** (convenção atual do
  pacote — diferente do site, que auto-hospeda).
- Reusar o **mesmo mecanismo e valores de paleta** da Fase 1 (tokens de cor idênticos em hex).
- Contraste **WCAG AA**; botões/CTAs sobre acento vivo em texto grande+bold (como na Fase 1).
- Fluxo do repo: issue → branch → PR (`Closes #N`).

## Abordagens consideradas

- **Normalizar para tokens semânticos + paletas por `data-theme`. ◀ ESCOLHIDA**
  Substituir os usos de `--green-*` nos templates por aliases semânticos; redefinir `colors.css` como
  base neutra + 6 blocos `[data-theme]`; trocar as fontes. _Trade-off:_ refactor maior (toca todos os
  templates uma vez), mas correto e de manutenção trivial depois (trocar tema = um atributo).
- **Remapear os valores da escala `--green-*` por tema.** Manter os nomes, mudar os valores em cada
  `[data-theme]`. _Trade-off:_ poucas edições, mas nomes passam a mentir e o próximo a mexer se perde.
  **Descartada** (anti-objetivo).

## O "como" já decidido

### 1. Contrato de tokens (semânticos) e mapeamento das 6 paletas

Os templates passam a usar apenas: `--color-accent` (10%, só preenchimento), `--color-accent-strong`
(preenchimento escuro de painéis reversos/sólidos), `--color-accent-tint` (lavagem leve p/ hovers
fantasma), `--text-on-accent` (texto sobre o acento), `--text-on-strong` (texto sobre o painel
escuro), `--text-heading`, `--text-body`, `--text-muted`, `--color-link` (texto interativo seguro),
`--surface-page`, `--surface-card`, `--surface-fill`, `--border-hair`, `--overlay-photo` (gradiente de
proteção de foto — independe do tema). `:root` = **base neutra**; cada `[data-theme]` sobrescreve.

As 6 paletas usam **os mesmos hex da Fase 1** (bg/surface-strong/on-strong/text/muted/link/accent/
accent-contrast/border — ver o doc da Fase 1). Mapeamento para os nomes do pacote:
`--surface-page`←bg, `--surface-card`←surface, `--color-accent-strong`←surface-strong,
`--text-on-strong`←on-strong, `--text-heading`/`--text-body`←text, `--text-muted`←muted,
`--color-link`←link, `--color-accent`←accent, `--text-on-accent`←accent-contrast, `--border-hair`←
border. `--surface-fill`/`--color-accent-tint` derivados (lavagem clara) — ajuste fino na implementação.

### 2. Painéis reversos / fills sólidos (SectionDivider, StatBlock, capas)

No sistema antigo eram verde-700 sólido com texto branco. Agora usam **`--color-accent-strong`
(preenchimento escuro do tema) + `--text-on-strong`** — como o "card cheio" da Fase 1 — para o acento
vivo não cobrir áreas grandes. **Barras/rodapés/tags full-bleed** (ex.: footbar e cover-tag do
`ReportA4`) contam como área grande e também vão para `--color-accent-strong`; o **acento vivo
(`--color-accent`)** fica só em elementos pequenos: réguas de 2–3px, selos/badges e botões.
**Segundo nível de texto sobre painel escuro** (ex.: rótulo discreto acima de um título branco num
stat block): derivado de `--text-on-strong` com opacidade reduzida (~0.72) — sem criar um token por
tema a mais.

### 2b. Flourishes editoriais e estados (resolve ambiguidade da cor de acento)

Regra única, para não reprovar contraste nem perder o caráter editorial:

- **`--color-accent` (vivo) = só preenchimento** (botão/selo/régua). **Nunca como texto** — os acentos
  vermelho/framboesa/magenta/amarelo/verde-neon reprovam AA como texto pequeno, e vários reprovam até
  como texto grande sobre o fundo claro do tema.
- **Flourishes editoriais em cor** — capitular (drop-cap), aspa da pull-quote, numeral do big-stat,
  kicker — usam **`--color-accent-strong`** (o escuro do tema), que é sempre legível sobre o papel.
  É a "tinta editorial" colorida; o acento vivo não entra em texto.
- **Rótulos/eyebrows/section-labels** vão para **`--text-muted`** (como na Fase 1), não no acento.
- **Hover/press:** controles sólidos escurecem via `filter: brightness(~0.94)` (mesmo padrão do `.btn`
  da Fase 1), sem token de hover por tema; controles "fantasma" preenchem com `--color-accent-tint`
  (lavagem clara derivada do acento). Vale conferir que o realce fica perceptível no Saque (amarelo
  sobre grafite) e no Pomar (verde-neon).

### 3. Tipografia

`--font-display: 'Fraunces', Georgia, serif;` (títulos/labels), `--font-body: 'Inter', system-ui,
sans-serif;` (corpo). `fonts.css`: `@import` de Fraunces (opsz,wght) + Inter (wght, com itálico, que o
pacote usa). Rótulos uppercase passam a Inter (como o eyebrow da Fase 1); displays em Fraunces.

### 4. Tema por documento

Raiz do deck/relatório recebe `data-theme="<paleta>"` (default **Decolagem**). **Slides** podem usar
qualquer tema, inclusive **Saque (escuro)**. O **relatório A4** usa sempre um tema **claro** (trava o
Saque; default Decolagem) — dark em impressão é impraticável.

### 5. Regras herdadas da Fase 1

Botão-pílula grande+bold; acento só como preenchimento/selo/régua; ações/links em `--color-link`;
contraste AA; motion restrito (já é a convenção do pacote).

## Inventário de arquivos (o que a Fase 2 toca)

- `tokens/fonts.css`, `tokens/typography.css` — fontes.
- `tokens/colors.css` — base neutra + 6 `[data-theme]` + contrato semântico; remove/realias a escala
  verde e os `--ink/--paper` conforme a normalização.
- `tokens/spacing.css` — provavelmente inalterado (`--radius-pill` já existe).
- `components/*` (Button, Badge, Tag, Card, SectionLabel, PullQuote, StatBlock) — **são `.jsx` com
  `var(--green-*)` em objetos de estilo inline**: a troca por semânticos é feita nesses literais JS, e
  o `data-theme` só cascateia neles via um ancestral no preview que os renderiza. Botão-pílula; régua
  no acento; label em `--text-muted`.
- `slides/*` (Title, SectionDivider, Content, BigStat, Quote, index) — idem; painéis reversos em
  accent-strong.
- `documents/ReportA4.html` (e `doc-page.js` se referenciar cor) — idem; trava tema claro.
- `guidelines/*` (colors-usage, colors-green→renomear/retrabalhar, colors-neutrals, type-display,
  type-body, type-labels, brand-*) — specimens da nova identidade.
- `styles.css` — provavelmente inalterado (só imports); conferir.
- `readme.md`, `SKILL.md` — reescrever a narrativa (identidade, cores, fontes, modelo de tema).
- `fonts/` — remover TTFs Oswald/Source Sans órfãos e `fontes.css` se não mais referenciados
  (confirmar que nada no pacote os usa).

## O que fica a cargo de quem implementar / do plano

- A derivação exata de cada token por tema (incl. `--surface-fill`, `--color-accent-tint`) e a
  verificação de contraste AA por paleta (reusar a checagem da Fase 1).
- A varredura e substituição de cada `--green-*`/`--ink-*`/`--paper-*` nos templates pelos semânticos.
- Os eixos/itálico exatos das fontes no `@import`.
- Como expor a escolha de tema (atributo `data-theme` no elemento raiz de cada template; default no
  `:root`/no shell).
- A reescrita de `readme.md`/`SKILL.md`/guidelines.
- Se há um smoke-test/preview viável para os templates do pacote (há `slides/index.html`).

## Decisões assumidas (calls do assistente)

- Normalizar para tokens semânticos (não remapear a escala verde).
- Fontes via `@import` Google Fonts (convenção do pacote); Fraunces + Inter.
- Tema padrão Decolagem; Saque só em slides; relatório A4 sempre claro.
- Painéis reversos em `--color-accent-strong`, não no acento vivo.
