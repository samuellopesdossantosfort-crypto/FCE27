# Arquitetura

## Camadas

- **Android:** `MainActivity.kt` configura a WebView local e bloqueia navegação externa. `GameBridge.kt` valida e direciona operações específicas.
- **Dados:** `CareerDatabase` mantém slots isolados em SQLite; a gravação substitui uma carreira em transação. Preferências simples usam SharedPreferences.
- **Aplicação:** `app.js` coordena comandos, navegação e apresentação de resultados.
- **Domínio puro:** `career.js`, `match.js`, `market.js`, `economy.js` e `world.js` calculam regras sem acessar DOM nem Android.
- **Apresentação:** `index.html` e `css/game.css` organizam componentes responsivos.

## Fluxo de salvamento

Após cada comando relevante, o estado serializado passa à ponte com identificador e nome limitados. O Android rejeita IDs inválidos, JSON inválido, schema diferente e payloads acima de 1 MB. O banco guarda resumo e JSON por slot. O save é carregado somente após validação estrutural.

## WebView e segurança

A WebView carrega os assets locais por `WebViewAssetLoader` no domínio reservado `appassets.androidplatform.net`, com acesso a arquivos/conteúdo desativado, rede bloqueada, JavaScript de janelas desativado e navegação externa bloqueada. Essa origem local permite módulos JavaScript sem abrir acesso ao sistema de arquivos. A ponte não expõe comandos de sistema nem acesso genérico a arquivos.

## Aleatoriedade reproduzível

O motor usa PRNG com seed armazenada na carreira. Partidas usam seed derivada da seed da carreira e da rodada; treino usa seed da carreira, dia e histórico da sessão.
