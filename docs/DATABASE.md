# Banco de dados e saves

SQLite usa `fce27-careers.db`, versão de schema 1. Tabela `careers`: `id` (chave primária), `label`, `club`, `updated` e `payload`. Cada slot possui JSON completo e isolado; gravar usa `INSERT OR REPLACE` em transação. A leitura verifica campos de schema, jogador, agenda e seed.

Preferências simples ficam em SharedPreferences: escala de texto, animações, dicas e volume de efeitos. O JSON de backup externo contém identificador do produto, versão, data de exportação e carreira. Importação checa formato/schema e reatribui um ID novo para evitar sobrescrever slots existentes.

O schema está na versão 1. Ainda não há migrações históricas; incremento futuro deve adicionar migração explícita e teste compatível com saves anteriores.
