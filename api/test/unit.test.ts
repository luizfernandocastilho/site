import { describe, it, expect } from 'vitest';
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { comingSoonConfirmationPage } from '../src/views';
import { generateToken, hashToken, safeEqualHex } from '../src/tokens';
import {
  cleanFileId,
  cleanName,
  isTruthyConsent,
  isValidEmail,
  normalizeLocale,
} from '../src/validation';
import { toCsv } from '../src/csv';

describe('tokens', () => {
  it('gera tokens únicos url-safe', () => {
    const a = generateToken();
    const b = generateToken();
    expect(a).not.toBe(b);
    expect(a).toMatch(/^[A-Za-z0-9_-]+$/);
  });

  it('hash é estável e diferente do token bruto', () => {
    const t = generateToken();
    expect(hashToken(t)).toBe(hashToken(t));
    expect(hashToken(t)).not.toBe(t);
    expect(hashToken(t)).toHaveLength(64);
  });

  it('safeEqualHex compara corretamente', () => {
    const h = hashToken('abc');
    expect(safeEqualHex(h, h)).toBe(true);
    expect(safeEqualHex(h, hashToken('xyz'))).toBe(false);
    expect(safeEqualHex(h, 'short')).toBe(false);
  });
});

describe('validação', () => {
  it('e-mail', () => {
    expect(isValidEmail('a@b.co')).toBe(true);
    expect(isValidEmail('nome.sobrenome@dominio.com.br')).toBe(true);
    expect(isValidEmail('sem-arroba')).toBe(false);
    expect(isValidEmail('a@b')).toBe(false);
    expect(isValidEmail('')).toBe(false);
    expect(isValidEmail(42)).toBe(false);
  });

  it('nome', () => {
    expect(cleanName('  Luiz   Castilho ')).toBe('Luiz Castilho');
    expect(cleanName('a')).toBeNull();
    expect(cleanName(123)).toBeNull();
  });

  it('consentimento', () => {
    expect(isTruthyConsent('on')).toBe(true);
    expect(isTruthyConsent('true')).toBe(true);
    expect(isTruthyConsent(true)).toBe(true);
    expect(isTruthyConsent('no')).toBe(false);
    expect(isTruthyConsent(undefined)).toBe(false);
  });

  it('fileId (slug seguro)', () => {
    expect(cleanFileId('artigo-exemplo-1')).toBe('artigo-exemplo-1');
    expect(cleanFileId('../etc/passwd')).toBeNull();
    expect(cleanFileId('com espaço')).toBeNull();
  });

  it('locale', () => {
    expect(normalizeLocale('en')).toBe('en');
    expect(normalizeLocale('pt')).toBe('pt');
    expect(normalizeLocale('xx')).toBe('pt');
  });
});

describe('csv', () => {
  it('escapa campos com vírgula/aspas/quebra', () => {
    const csv = toCsv([{ a: 'x,y', b: 'ele disse "oi"', c: 'linha\nnova' }], ['a', 'b', 'c']);
    expect(csv).toBe('a,b,c\n"x,y","ele disse ""oi""","linha\nnova"\n');
  });

  it('só cabeçalho quando não há linhas', () => {
    expect(toCsv([], ['a', 'b'])).toBe('a,b\n');
  });
});

describe('collectFiles', () => {
  it('lê comingSoon do conteúdo (default false) e deriva o filename', async () => {
    // seed.ts importa db/config (exigem env vars na carga); o Pool é lazy, nada conecta.
    process.env.DATABASE_URL ??= 'postgres://test:test@localhost:5432/test';
    process.env.APP_SECRET ??= 'test-secret';
    const { collectFiles } = await import('../src/seed');
    const dir = mkdtempSync(join(tmpdir(), 'content-'));
    try {
      mkdirSync(join(dir, 'livros'));
      writeFileSync(
        join(dir, 'livros', 'a.json'),
        JSON.stringify({ title: 'A', fileId: 'a', comingSoon: true }),
      );
      writeFileSync(join(dir, 'livros', 'b.json'), JSON.stringify({ title: 'B', fileId: 'b' }));
      const files = collectFiles(dir);
      const a = files.find((f) => f.id === 'a');
      const b = files.find((f) => f.id === 'b');
      expect(a?.comingSoon).toBe(true);
      expect(a?.filename).toBe('a.pdf');
      expect(b?.comingSoon).toBe(false);
      expect(b?.filename).toBe('b.pdf');
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});

describe('comingSoonConfirmationPage', () => {
  const site = 'https://www.luizcastilho.com';
  it('PT: avisa "em breve", sem link de download, e linka o site', () => {
    const html = comingSoonConfirmationPage('pt', site);
    expect(html).toContain('em breve');
    expect(html).not.toContain('link de download');
    expect(html).toContain(site);
  });
  it('EN: avisa "soon" e linka o site', () => {
    const html = comingSoonConfirmationPage('en', site);
    expect(html).toContain('soon');
    expect(html).toContain(site);
  });
});
