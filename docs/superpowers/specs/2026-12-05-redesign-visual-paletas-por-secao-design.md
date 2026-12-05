# Redesign visual — identidade editorial com uma paleta por seção

**Data:** 2026-12-05
**Status:** aguardando aprovação do dono
**Escopo:** este documento cobre a **Fase 1 — o site** (apresentação: CSS/tokens/componentes). Sem
mudança de conteúdo, de rotas, de i18n ou do backend `api/`.

**Duas fases (decisão do dono).** A nova identidade (fontes + sistema de paletas + regras 60/30/10)
também será levada ao pacote `design-system/` (decks e relatórios PDF), para que site e peças
combinem. Como `design-system/` tem estrutura própria (slides, relatório A4, guidelines, tokens
próprios), isso é a **Fase 2**, com seu próprio brainstorm/spec quando chegarmos lá, **reaproveitando
a identidade decidida aqui**. Ordem: **Fase 1 (site) primeiro, Fase 2 (design-system) depois.** A Fase
1 não deve bloquear a Fase 2, mas também não a implementa.

**Mockups de referência (alvo visual):** em `./2026-12-05-redesign-visual-mockups/` —
`mapa-secoes.html` (as 6 seções, cada uma na sua paleta: alvo de layout/hero/cards/header),
`paletas-6-opcoes.html` (as 6 paletas em contexto) e `paletas-daniel-uso-acento.html` (como o acento
10% entra só em botão/selo). São HTML abríveis no navegador; a repaginação dos componentes deve bater
com eles. (A tipografia dos mockups usa Fraunces/Inter via Google Fonts só para preview; em produção
são auto-hospedadas.)

## Intenção e porquê

O dono gosta do **estilo** do site do d.school de Stanford (https://dschool.stanford.edu/) —
design moderno, tipografia expressiva e, principalmente, **combinações de cor diferentes entre as
páginas** — mas **não** da navegação de lá (achou confusa) nem de clonar a marca de Stanford.

O objetivo é dar ao `www.luizcastilho.com` uma **identidade visual moderna e editorial própria**, em
que **cada seção tem sua própria paleta de cor** (como no d.school), mantendo a navegação simples e
direta que o site já tem, e respeitando a constituição do projeto (simplicidade, performance e
acessibilidade, conteúdo como dado, sem runtime JS).

Não é "ficar igual ao d.school": é capturar a abordagem (tipografia forte + cor por seção) com
tipografia, cores e layout originais.

## Objetivos

- **Nova tipografia:** títulos em **Fraunces** (serifada display, com eixos de peso/óptico que dão o
  ar editorial), corpo em **Inter**. Substitui Oswald + Source Sans 3.
- **Base clara + uma paleta por seção.** Seis paletas de alto contraste na regra **60/30/10** (60%
  fundo neutro, 30% cor secundária/tinta, 10% acento vivo só em botões e selos).
- **Troca de paleta por seção sem nenhum JavaScript**, usando o `navKey` que o `BaseLayout` já
  conhece.
- **Repaginar as peças de apresentação** (hero, cabeçalho de seção, cards, header/nav, botões) para a
  linguagem moderna dos mockups aprovados — botão-pílula, "eyebrow" maiúsculo, título grande em
  Fraunces, cards com acento controlado.
- Manter **Performance e Acessibilidade ≥ 95** no Lighthouse CI e **contraste WCAG AA** em todos os
  textos.

## Não-objetivos

- **Não** mudar a navegação: nada de mega-menu/busca em overlay do d.school. O header e o dropdown de
  Atuação atuais permanecem (só repaginados).
- **Não** criar, remover ou renomear páginas, seções ou rotas; **não** editar conteúdo das collections.
- **Não** reestruturar layouts/composição página a página (isso seria a abordagem C, descartada).
- **Não** introduzir runtime JS, framework de CSS, build step novo ou dependências de terceiros.
- **Não** mexer no backend `api/`, no fluxo de download-gate, no Umami, nem em i18n.
- **Não** imitar a marca, o logotipo ou os grafismos de Stanford/d.school.

## Anti-objetivos (o que tornaria isto um fracasso mesmo "funcionando")

- Estourar o orçamento de Lighthouse (performance/A11y < 95) — p.ex. por peso de fontes ou contraste
  insuficiente.
- Deixar o acento vivo (10%) dominar a página, quebrando o 60/30/10 e virando "poluído".
- Texto que falha contraste (ex.: amarelo `#FFFF00` ou vermelho `#FC1512` como texto pequeno sobre
  fundo claro).
- Precisar de JavaScript para a cor da seção.
- O site parecer seis sites diferentes em vez de um só com seis humores.

## Restrições

- **Astro 5 puro, sem Tailwind.** Estilo via `src/styles/global.css` (tokens em `:root`) + `<style>`
  escopado por componente, tudo referenciando variáveis CSS.
- **Constituição** (`.specify/memory/constitution.md`): simplicidade/YAGNI; performance &
  acessibilidade; qualidade & testes; conteúdo como dado versionado.
- **Sem runtime JS** (o site já faz i18n, dropdown e toggle de idioma sem JS — manter assim).
- **Bilíngue PT/EN** não é afetado (mudança é puramente visual).
- **Fontes auto-hospedadas** em woff2 (como Oswald/Source Sans hoje), com `preload` no `<head>`, para
  não depender de CDN e preservar performance.
- Caminhos de assets com `withBase(...)` (convenção do repositório).
- Fluxo do repositório: **issue → branch → PR (`Closes #N`)** na implementação; gate
  `npm run check && npm test && npm run lint` antes de commitar.

## Abordagens consideradas

- **A — Só tokens + fontes.** Trocar fontes e redefinir os tokens de cor (base clara + 6 paletas por
  seção), mantendo o layout atual dos componentes.
  _Trade-off:_ rápido e baixíssimo risco, mas **não entrega o visual dos mockups** (sem botão-pílula,
  selos, cards e título display). Ficaria "recolorido", não "redesenhado".
- **B — Tokens + fontes + repaginar os componentes de apresentação. ◀ ESCOLHIDA**
  Tudo da A, mais repaginar hero, cabeçalho de seção, cards, header/nav e botões para a linguagem dos
  mockups, **sem** mexer em estrutura de conteúdo nem em rotas.
  _Trade-off:_ esforço médio, concentrado em CSS de poucos componentes; entrega o visual aprovado sem
  ameaçar a arquitetura "conteúdo como dado" nem a meta de performance.
- **C — Redesenho estrutural completo.** Repensar composições/layout de cada página.
  _Trade-off:_ maior custo e risco à meta Lighthouse e ao princípio de simplicidade; ganho marginal
  sobre B. **Descartada.**

**Escolha:** B. A está aquém do que o dono aprovou; C é exagero contra a constituição.

## O "como" já decidido

### 1. Mecanismo de tema por seção (sem JS)

- `BaseLayout.astro` já recebe `navKey`. Acrescentar `data-theme={navKey}` no elemento raiz
  (`<html>`), ou um fallback neutro quando não houver seção.
- Em `global.css`, definir um **tema base (claro)** no `:root` e **overrides por seção** via seletor
  de atributo, redefinindo os mesmos tokens de cor já existentes
  (`--color-bg`, `--color-surface`, `--color-text`, `--color-muted`, `--color-accent`,
  `--color-accent-contrast`, `--color-border`). Como **todos os componentes já leem esses tokens**, a
  cor da seção cascateia sozinha.
- **Subpáginas herdam o tema da seção-mãe** (recebem o mesmo `navKey`): Publicações →
  Artigos/Livros/Relatórios; Atuação → páginas `[slug]`. **Privacidade** usa um tema **neutro**
  (papel + tinta, sem acento vivo).
- **Header e rodapé são tematizados por página.** O site é **multipágina** (uma seção por rota), então
  cada página inteira — incluindo o header fixo e o rodapé — assume a cor daquela seção, como nos
  mockups. **Não há troca de cor "no meio da rolagem"** (isso só ocorreria num site de página única).
  Consequência esperada e intencional: a página de **Palestras (Saque) tem header e rodapé escuros**;
  o item ativo do menu usa o acento da seção. **(Decidido pelo dono:** header/rodapé coloridos por
  seção, como nos mockups — não a alternativa de chrome neutro estável.**)**

### 2. Mapeamento seção → paleta (regra 60/30/10)

| Seção (`navKey`)       | Paleta    | Fundo (60%)        | Secundária/tinta (30%)  | Acento (10%)          |
| ---------------------- | --------- | ------------------ | ----------------------- | --------------------- |
| `home` (Início)        | Decolagem | `#F2F5F8`          | `#122A4A`               | `#FF5A1F` (laranja)   |
| `certifications`       | Baliza    | `#F7F6F2`          | `#2B2D7C`               | `#FC1512` (vermelho)  |
| `atuacao`              | Vinil     | `#FAF6F1`          | `#2E1430`               | `#FF2E7E` (magenta)   |
| `publications`         | Matinê    | `#FFF4E6`          | `#4B2E2B`               | `#CB0F3C` (framboesa) |
| `resources`            | Pomar     | `#EEF2EC`          | `#143B2E`               | `#12D66B` (verde)     |
| `keynotes` (Palestras) | Saque     | `#222326` (escuro) | `#F2F2F0` (tinta clara) | `#FFFF00` (amarelo)   |
| — Privacidade          | Neutro    | `#F7F6F2`          | `#1f2430`               | sem acento vivo       |

Origem: três paletas (Saque, Matinê, Baliza) vêm do post @falandocomdaniel "Ep. 15"; três (Pomar,
Decolagem, Vinil) foram criadas no mesmo estilo. As 3 paletas do @quanovaai não puderam ser obtidas
(entregues só por DM/vídeo); se o dono conseguir os hex, podem ser oferecidas como alternativas.

### 3. Regras de uso da cor (para não quebrar 60/30/10 nem contraste)

- O **acento (10%)** aparece **só** em: botões/CTAs, selos/badges, e no máximo um rótulo por card.
  **Não** usar o acento em todo link, em toda régua de `h2` nem em todo título de seção (uso atual de
  `--color-accent` precisa ser reavaliado para não exceder os 10%).
- **Títulos e `h2`** passam a usar a **tinta** (`--color-text`), não o acento.
- Acentos de baixo contraste como texto são proibidos: amarelo/vermelho/verde-neon entram como **fundo
  de botão/selo** com texto conferido (grande/negrito quando necessário, como no post), nunca como
  texto pequeno sobre a base.
- **Saque (Palestras) é tema escuro:** os tokens invertem (fundo escuro, tinta clara). Garantir foco
  visível e contraste do amarelo sobre o grafite.

### 4. Tipografia

- `--font-display: 'Fraunces', Georgia, serif;` (títulos `h1/h2/h3`, nome do hero, títulos de card).
- `--font-body: 'Inter', system-ui, sans-serif;` (corpo, rótulos/eyebrow maiúsculos, nav).
- Auto-hospedar em woff2 (subset latin, eixos de peso necessários), `@font-face` em `global.css` e
  `preload` no `BaseLayout`, removendo as fontes antigas e seus preloads.

### 5. Repaginação dos componentes (CSS, sem mudar marcação de conteúdo)

- **`Hero.astro`:** nome em Fraunces grande, "eyebrow" maiúsculo, headline/bio em Inter, botão de
  contato como **pílula** (acento), links sociais discretos.
- **Cabeçalho de seção (`h2[id$='-title']` + `.section-label`):** eyebrow maiúsculo em Inter + título
  grande em Fraunces na tinta; repensar/retirar a régua de 2px no acento (ou torná-la discreta).
- **Cards** (Certifications, Publicações, decks, Atuação, etc.): tratamento de card moderno — rótulo/
  `clabel` maiúsculo em Inter; título do card em Fraunces. **Regra do card "cheio" (decisão do
  assistente):** em cada lista, **apenas o primeiro card** é "cheio" na cor secundária (ou o item com
  `order` 1, se houver destaque); **todos os demais são claros com borda**, uniformes. Em listas
  longas não se alterna o preenchimento — só o primeiro é cheio, para o acento/peso não se repetir e
  quebrar o 60/30/10. Ajustar caso algum mockup de seção específica mostre o contrário.
- **`Header.astro`:** nav e dropdown repaginados aos novos tokens; item ativo marcado com o acento da
  seção; manter o dropdown/checkbox-hack sem JS.
- **Botões/`.btn`:** pílula (`border-radius` grande) com acento; token de raio de botão à parte do
  `--radius` geral (que hoje é 4px).
- **Footer:** ajustar aos novos tokens.

## O que fica a cargo de quem implementar / do plano

- A fiação exata de cada token por tema em `global.css` (valores de `--color-surface`, `--color-muted`,
  `--color-accent-contrast`, `--color-border` derivados de cada paleta), e os ajustes finos de
  contraste para passar WCAG AA em cada uma das 6 (+ neutra).
- O subset e os eixos exatos das fontes woff2 (equilíbrio peso × performance) e a verificação do
  orçamento Lighthouse localmente antes do PR.
- As edições de `<style>` em cada componente listado e a reavaliação de onde `--color-accent` é usado
  hoje.
- Se vale um teste leve garantindo que cada página define um `data-theme`/`navKey` válido (os testes
  atuais cobrem só `i18n.ts`; presentation não é unit-testada por convenção).
- Atualizar/retirar o comentário "TESTE" do bloco de tokens atual.
- Seguir issue → branch → PR (`Closes #N`) e o gate `check && test && lint`.

## Decisões técnicas assumidas (calls do assistente)

- Auto-hospedar Fraunces + Inter (coerente com o que já existe); sem CDN.
- Tudo sem runtime JS; tema por `data-theme` derivado de `navKey`.
- Subpáginas herdam a cor da seção-mãe; Privacidade usa tema neutro.
- Navegação atual preservada (só repaginada).
