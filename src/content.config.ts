import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Convenção de download (ver épico #185): um item com `fileId` é GATED — o arquivo
// vive no backend (api/storage) como `<fileId>.pdf` e é servido só por token, após o
// formulário de e-mail. Um item com `pdf` (arquivo em public/) é ABERTO (download
// direto — o opt-out). `url` é sempre link externo. Não há mais flag `gated`: a
// presença de `fileId` é o que ativa o gate.

// Perfil — item único com campos bilíngues (ver contracts/content-collections.md).
const profile = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/profile' }),
  schema: z
    .object({
      name: z.string(),
      headline_pt: z.string(),
      headline_en: z.string(),
      // Bio da home (um item por parágrafo), logo após a headline.
      bio_pt: z.array(z.string()).optional(),
      bio_en: z.array(z.string()).optional(),
      email: z.string().email(),
      socialLinks: z
        .array(
          z.object({
            label: z.string(),
            url: z.string().url(),
            icon: z.enum(['github', 'youtube', 'linkedin', 'bluesky', 'x', 'orcid']).optional(),
          }),
        )
        .default([]),
      photo: z.string().optional(),
      photoAlt_pt: z.string().optional(),
      photoAlt_en: z.string().optional(),
    })
    .refine((d) => !d.photo || (!!d.photoAlt_pt && !!d.photoAlt_en), {
      message: 'photoAlt_pt e photoAlt_en são obrigatórios quando photo está presente',
    })
    .refine((d) => !!d.bio_pt === !!d.bio_en, {
      message: 'bio_pt e bio_en devem estar ambos presentes (site bilíngue)',
    }),
});

// Certificações — um item por arquivo.
const certifications = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/certifications' }),
  schema: z.object({
    name: z.string(),
    issuer: z.string(),
    year: z.number().int().gte(1900).lte(2100),
    verifyUrl: z.string().url().optional(),
    order: z.number().optional(),
  }),
});

// Artigos — metadados; o PDF vive em public/articles/. Renderizados como decks
// (padrão de Livros/Relatórios): `cover`/`description_*` opcionais dão o card completo;
// sem eles, o card cai no painel-título verde + veículo·data.
const articles = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/articles' }),
  schema: z
    .object({
      title_pt: z.string(),
      title_en: z.string(),
      publishedAt: z.coerce.date(),
      venue: z.string(),
      description_pt: z.string().optional(),
      description_en: z.string().optional(),
      cover: z.string().optional(),
      // `fileId` = gated (download com e-mail); `pdf` = aberto (public/). Ver topo.
      pdf: z.string().optional(),
      fileId: z.string().optional(),
      order: z.number().optional(),
    })
    .refine((d) => !!d.pdf || !!d.fileId, {
      message: 'Informe fileId (download com e-mail) ou pdf (download aberto em public/)',
    }),
});

// Keynotes — apresentações/decks. Aponta para `url` (externo) ou `pdf` (public/),
// ou é gated por `fileId`. Todos opcionais: um keynote pode ser só vitrine (capa +
// título), sem arquivo para baixar. `cover` opcional. Um item por arquivo.
const keynotes = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/keynotes' }),
  schema: z.object({
    title_pt: z.string(),
    title_en: z.string(),
    url: z.string().url().optional(),
    // `fileId` = gated (download com e-mail); `pdf` = aberto (public/). Ver topo.
    pdf: z.string().optional(),
    fileId: z.string().optional(),
    cover: z.string().optional(),
    date: z.coerce.date().optional(),
    order: z.number().optional(),
  }),
});

// Atuação — áreas de atuação profissional em cards (padrão Keynotes). Cada card tem
// título/descrição bilíngues; `url`/`pdf`/`cover` são opcionais (um card pode ser só
// descritivo). Um item por arquivo.
const atuacao = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/atuacao' }),
  schema: z.object({
    title_pt: z.string(),
    title_en: z.string(),
    description_pt: z.string().optional(),
    description_en: z.string().optional(),
    // Texto elaborado da página da área: parágrafos + destaques (bilíngue).
    body_pt: z.array(z.string()).optional(),
    body_en: z.array(z.string()).optional(),
    highlights_pt: z.array(z.string()).optional(),
    highlights_en: z.array(z.string()).optional(),
    url: z.string().url().optional(),
    // Áreas de Atuação não têm download gated (cards descritivos/link externo); `pdf`
    // aqui, se usado, é sempre aberto. Sem `fileId` (sem suporte a gate neste componente).
    // `pdf_pt`/`pdf_en` servem um documento oficial por idioma (download aberto em
    // public/); a página da área escolhe o do locale corrente e cai em `pdf` se faltar.
    pdf: z.string().optional(),
    pdf_pt: z.string().optional(),
    pdf_en: z.string().optional(),
    cover: z.string().optional(),
    // Quando a própria imagem de `cover` já traz o título embutido, oculta o título
    // sobreposto do card (evita duplicação); o ícone e a imagem seguem visíveis.
    coverHasTitle: z.boolean().optional(),
    // Publicações relacionadas exibidas na página da área: slugs (id do arquivo) das
    // coleções `livros` e `articles`. A página renderiza os mesmos cards (com gate).
    relatedBooks: z.array(z.string()).optional(),
    relatedArticles: z.array(z.string()).optional(),
    order: z.number().optional(),
    // Ícone temático do card (renderizado por AtuacaoIcon.astro).
    icon: z
      .enum([
        'governance',
        'project',
        'process',
        'risk',
        'crisis',
        'continuity',
        'change',
        'ai',
        'portfolio',
        'data',
      ])
      .optional(),
  }),
});

// Livros — publicações do tipo livro. Capa opcional; `url` (compra/leitura) ou
// `pdf` (arquivo em public/) opcionais. Um item por arquivo.
const livros = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/livros' }),
  schema: z.object({
    title: z.string(),
    author: z.string().optional(),
    year: z.number().int().gte(1900).lte(2100).optional(),
    publisher: z.string().optional(),
    description_pt: z.string().optional(),
    description_en: z.string().optional(),
    cover: z.string().optional(),
    url: z.string().url().optional(),
    // `fileId` = gated (download com e-mail); `pdf` = aberto (public/). Ver topo.
    // Todos opcionais: um livro pode ser só descritivo (sem download/link).
    pdf: z.string().optional(),
    fileId: z.string().optional(),
    // Landing própria do livro (opcionais; livros sem `landing` seguem só como card).
    headline: z.string().optional(),
    subtitle: z.string().optional(),
    lateral: z.string().optional(),
    landing: z.boolean().optional(),
    comingSoon: z.boolean().optional(),
    // Também exibe o deck deste livro na seção Recursos (o card aponta para a mesma
    // landing; nada é duplicado além do deck). A página Livros segue mostrando todos.
    showInResources: z.boolean().optional(),
    order: z.number().optional(),
  }),
});

// Relatórios/análises — decks com download. Um item por arquivo.
const relatorios = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/relatorios' }),
  schema: z
    .object({
      title: z.string(),
      description_pt: z.string().optional(),
      description_en: z.string().optional(),
      // `fileId` = gated (download com e-mail); `pdf` = aberto (public/). Ver topo.
      pdf: z.string().optional(),
      fileId: z.string().optional(),
      cover: z.string().optional(),
      date: z.coerce.date().optional(),
      order: z.number().optional(),
    })
    .refine((d) => !!d.pdf || !!d.fileId, {
      message: 'Informe fileId (download com e-mail) ou pdf (download aberto em public/)',
    }),
});

// Dashboards — painéis hospedados externamente. Cada item vira um deck na página
// Dashboards que abre a landing page do painel (painel + artigo). `url` é o endereço
// externo do painel; `cover` a capa do deck. Título único (nome próprio, bilíngue não
// se aplica). Um item por arquivo.
const dashboards = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/dashboards' }),
  schema: z.object({
    title: z.string(),
    // Título em duas linhas na landing: `acronym` (sigla, no topo) + `subtitle` (nome
    // por extenso, abaixo, em uma linha). Opcionais; sem eles, usa `title`.
    acronym: z.string().optional(),
    subtitle: z.string().optional(),
    description_pt: z.string().optional(),
    description_en: z.string().optional(),
    // `cover` = capa do deck na lista; `lateral` = imagem da faixa lateral da landing.
    cover: z.string().optional(),
    lateral: z.string().optional(),
    url: z.string().url().optional(),
    // `fileId` = artigo em PDF com gate de e-mail (ver convenção no topo). O binário
    // vive no backend como `<fileId>.pdf`; a landing mostra o formulário nome/e-mail.
    fileId: z.string().optional(),
    order: z.number().optional(),
  }),
});

// Instrumentos — catálogo de arquivos para download livre (sem gate) da página de
// Recursos de um livro, organizados pelos grupos temáticos dos apêndices (A–H). Um
// arquivo de conteúdo por livro (id = slug do livro). Os binários do instrumento
// vivem em public/instrumentos/<item.arquivo> (caminho relativo, com a pasta), e o
// PDF explicativo opcional em public/instrumentos/<item.infoPdf>.
const instrumentos = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/instrumentos' }),
  schema: z.object({
    grupos: z.array(
      z.object({
        letra: z.string(),
        titulo: z.string(),
        resumo: z.string(),
        itens: z.array(
          z.object({
            num: z.string(),
            // Identificador no apêndice do livro (ex.: "A.1"); ausente se o
            // instrumento não é reproduzido no apêndice.
            apendice: z.string().optional(),
            titulo: z.string(),
            resumo: z.string(),
            icone: z.string(),
            porte: z.array(z.enum(['P', 'M', 'G'])),
            arquivo: z.string(),
            formato: z.enum(['docx', 'xlsx', 'pdf']),
            infoPdf: z.string().optional(),
          }),
        ),
      }),
    ),
  }),
});

// Strings de interface — um arquivo por idioma (pt.json, en.json).
const ui = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/ui' }),
  schema: z.object({
    locale: z.enum(['pt', 'en']),
    strings: z.record(z.string()),
  }),
});

export const collections = {
  profile,
  certifications,
  articles,
  keynotes,
  atuacao,
  livros,
  relatorios,
  dashboards,
  instrumentos,
  ui,
};
