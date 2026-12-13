-- Link do painel/dashboard associado ao arquivo (ex.: IAG). Opcional: quando
-- presente, é enviado no e-mail do gate junto com o link tokenizado do PDF.
ALTER TABLE files ADD COLUMN IF NOT EXISTS board_url TEXT;
