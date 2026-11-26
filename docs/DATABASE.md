# Banco de dados, saves e migrações

SQLite usa `fce27-careers.db`. O `SQLiteOpenHelper` está no schema 3. A tabela `careers` preserva os slots JSON e registra a versão do payload; o índice `idx_careers_updated` mantém a listagem recente eficiente.

## Histórico de migração

- Schema 1: tabela de carreiras com `id`, `label`, `club`, `updated` e `payload`.
- Migração 1 → 2: acrescenta `schema_version` com valor inicial 1. Nenhum save é removido.
- Migração 2 → 3: cria o índice de data, marca os payloads existentes com schema 3 e mantém todos os slots.

Novas carreiras são gravadas com `schema_version=3`. As alterações de JSON são compatíveis para trás: o carregador completa tabelas globais, relações, patrocinadores e metadados de lesão que faltavam em saves antigos. O envelope de backup continua validado antes de receber um novo ID.

O teste instrumentado `CareerDatabaseMigrationTest` cria uma base v1, abre a camada de persistência atual e verifica que o slot continua disponível, a versão avança e o índice existe. `GameWebViewUiSmokeTest` verifica a tela inicial servida localmente pela WebView.

Preferências simples ficam em SharedPreferences: escala do texto, animações, dicas e volume de efeitos. O backup externo contém o identificador do produto, schema, data de exportação e carreira. A ponte JavaScript valida tamanho, ID, campos básicos e JSON antes de acessar SQLite.
