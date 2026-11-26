# Relatório de validação — FCE27 1.0.0

## Arquitetura

Aplicativo Android em Kotlin, WebView local via AndroidX WebKit e motores de simulação em módulos JavaScript. A ponte nativa limitada grava saves versionados em SQLite e preferências simples em SharedPreferences. Conteúdo e assets estão dentro do APK; não há dependência de internet no jogo.

## Versões usadas

- JDK 17.0.21
- Gradle Wrapper 8.11.1
- Android Gradle Plugin 8.9.2
- Kotlin 2.1.10
- AndroidX WebKit 1.12.1
- Compile/target SDK 35; mínimo SDK 23

## Estrutura principal

| Arquivo | Responsabilidade |
|---|---|
| `app/src/main/java/br/com/fce27/MainActivity.kt` | Ciclo de vida, WebView e AndroidX WebViewAssetLoader |
| `app/src/main/java/br/com/fce27/GameBridge.kt` | Validação da ponte e chamadas de persistência |
| `app/src/main/assets/game/js/app.js` | Navegação, telas e coordenação de ações |
| `app/src/main/assets/game/js/career.js` | Criação, validação, treino, recuperação e evolução |
| `app/src/main/assets/game/js/match.js` | Partidas, decisões, súmula e resultados da rodada |
| `app/src/main/assets/game/js/world.js` | Clubes fictícios, calendário e classificação |
| `app/src/main/assets/game/js/market.js` | Sondagens, propostas, transferência e renovação |
| `app/src/main/assets/game/js/storage.js` | Slots e backups JSON validados |
| `app/src/main/assets/game/js/economy.js` | Salário, extrato e finanças básicas |
| `app/src/main/assets/game/css/game.css` | Tema e layout responsivo |
| `app/build.gradle.kts`, `settings.gradle.kts` | Build Android |
| `gradle/wrapper/` | Wrapper Gradle 8.11.1 |
| `scripts/tests/game.test.mjs` | Testes automatizados do domínio |
| `.github/workflows/android.yml` | Testes e build APK no GitHub Actions |
| `docs/` | Arquitetura, sistemas, banco e build |

## Sistemas incluídos

Criação e salvamento de várias carreiras; perfil e atributos; treino diário; fadiga e recuperação; agenda; 14 rodadas fictícias de liga e dois jogos de copa; partidas com decisões; súmula, estatísticas e classificação; elenco; ajustes táticos; propostas e transferência; contrato e empresário; notícias; objetivos; finanças simples; backup e restauração; preferências de acessibilidade.

## Testes e compilação

- `npm test`: **9 testes aprovados, 0 falhas** (validação, criação, treino, recuperação, calendário, partida determinística, estatísticas, backup, proposta e transferência).
- `node --check app/src/main/assets/game/js/app.js`: aprovado.
- `./gradlew.bat testDebugUnitTest assembleDebug`: **BUILD SUCCESSFUL** com JDK 17 e Android SDK 35.
- A tarefa `testDebugUnitTest` foi concluída como `NO-SOURCE`; não há testes Kotlin/Android nativos implementados.
- `aapt dump badging`: confirmou `br.com.fce27`, versão `1.0.0`, `minSdk 23`, `targetSdk 35` e atividade inicial `br.com.fce27.MainActivity`.
- O APK não foi instalado em aparelho ou emulador nesta sessão.

Comando de build no Windows: `./gradlew.bat testDebugUnitTest assembleDebug`.

## APK e arquivos de entrega

- APK: `FCE27-debug.apk` — pacote `br.com.fce27`.
- Projeto: `FCE27-Android-Project.zip` — inclui o wrapper, fontes, documentação, testes e `.github/workflows/android.yml`.
- Workflow separado: `android.yml`.
- O workflow publica o artefato `FCE27-debug-apk` quando executado no GitHub.

## Sistemas parciais ou pendentes

Esta versão entrega um núcleo jogável, mas ainda não implementa integralmente as 61 seções do prompt. Faltam: quatro níveis com doze clubes cada; simulação global completa de todas as competições; partidas internacionais e convocação jogável; minijogos touch; patrocínios ativos; lesões com tratamento detalhado; relacionamentos completos com elenco e comissão; migrações futuras testadas; testes de interface, banco SQLite e instalação em dispositivo. Esses pontos não estão declarados como concluídos.

## GitHub

A conta GitHub conectada foi identificada como `samuellopesdossantosfort-crypto`, sem repositórios próprios listados. A busca encontrou um repositório `FCE27` de outra conta, sem permissão de gravação, e ele não foi alterado. Nesta sessão, o conector disponibiliza leitura e gravação em repositórios existentes, mas não a criação de repositório; a automação de navegador foi interrompida pelo controle de segurança por não conseguir confirmar a URL atual. Portanto, nenhum repositório foi criado, nenhum arquivo foi enviado e nenhum workflow hospedado foi executado.

## Instalação e saves

Instale `FCE27-debug.apk` no Android e permita a instalação por essa origem quando o sistema solicitar. Atualizar com o mesmo `applicationId` preserva os dados locais. Excluir ou limpar dados do aplicativo pode remover saves; exporte o backup JSON em **Mais → Configurações → Exportar backup** antes de reinstalar.
