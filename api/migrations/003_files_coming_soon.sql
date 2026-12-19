-- Arquivo "em breve": registrado para capturar leads, mas ainda sem binário.
-- Quando true, o gate registra o lead e avisa por e-mail em vez de enviar link de download.
ALTER TABLE files ADD COLUMN IF NOT EXISTS coming_soon BOOLEAN NOT NULL DEFAULT false;
