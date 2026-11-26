# FCE27 — Minha Carreira

Simulador original de carreira de futebol para Android, em português brasileiro e jogável sem internet. Todos os clubes, personagens e competições são fictícios.

## O que já funciona

- Criar e manter várias carreiras, com salvamento automático e manual em banco SQLite local.
- Universo fictício com 48 clubes em quatro divisões de 12; cada liga tem 22 rodadas e resultados globais determinísticos.
- Acesso e rebaixamento entre divisões ao fim da temporada.
- Perfil do atleta, atributos por posição, condição, fadiga, moral, forma e evolução.
- Treinamento diário com intensidade e retornos decrescentes, prevenção e tratamento de lesões.
- Calendário de ligas, copas fictícias e convocações por mérito com jogos internacionais controláveis.
- Partidas com escolhas e minijogo touch de mira e potência para finalizações.
- Classificações das quatro divisões, resultados da rodada, elenco, química, relações e tática.
- Sondagens e propostas fictícias, transferência com atualização de clube, elenco e calendário, contrato e empresário.
- Patrocínios com parcelas mensais e bônus por participação, gols, assistências e desempenho.
- Notícias, objetivos, conquistas, finanças, torcida, histórico e saves.
- Backup exportável em JSON, restauração validada em novo slot e exclusão individual com confirmação.
- Migrações SQLite do schema 1 ao 3 preservam slots existentes; há teste instrumentado de migração.
- Preferências e interface adaptável para celular.

## Requisitos para compilar

- Android Studio recente com Android SDK 35.
- JDK 17 para o build.
- Node.js 20 ou superior para os testes do motor.

Versões deste projeto: Android Gradle Plugin 8.9.2, Kotlin 2.1.10, Gradle 8.11.1, JDK 17, AndroidX WebKit 1.12.1, `minSdk 23` e `targetSdk 35`.

## Testes e build local

No Windows, abra PowerShell na pasta `FCE27`:

```powershell
npm test
./gradlew.bat testDebugUnitTest assembleDebug assembleDebugAndroidTest
```

No macOS/Linux:

```bash
npm test
chmod +x gradlew
./gradlew testDebugUnitTest assembleDebug assembleDebugAndroidTest
```

`npm test` cobre o motor e um teste de renderização/navegação com persistência em memória. A suíte Android instrumentada verifica a tela inicial da WebView e a migração SQLite. O workflow executa essa suíte em um emulador Android API 35.

O APK de depuração ficará em `app/build/outputs/apk/debug/app-debug.apk`. Para instalar por cabo com Android Platform Tools: `adb install -r app/build/outputs/apk/debug/app-debug.apk`.

## GitHub Actions

O workflow está em `.github/workflows/android.yml`. Ele roda nos envios para `main`, em pull requests para `main` e manualmente. Valida a interface e as migrações em emulador antes de compilar o APK. Na aba **Actions**, abra a execução concluída e baixe `FCE27-debug-apk`.

## Saves e backups

Os saves ficam no armazenamento privado do aplicativo, separados por slot. Reinstalar ou apagar dados do app pode remover os saves; exporte um backup em **Mais → Configurações → Exportar backup** e guarde o texto em local seguro. Para restaurar, cole o JSON em **Importar backup**. O backup é validado antes de criar outro slot.

Atualizar o APK com `adb install -r` preserva o armazenamento privado do app, desde que o `applicationId` permaneça `br.com.fce27`. Desinstalar o app pode apagar os saves locais.

## Arquitetura

Kotlin hospeda uma WebView local via AndroidX WebKit. A interface e os motores são módulos JavaScript locais. A ponte nativa expõe somente listagem, leitura, gravação e exclusão de saves versionados, e preferências simples. Saves são gravados por transação no SQLite; a WebView não acessa rede nem arquivos.

Veja `docs/ARCHITECTURE.md`, `docs/GAME_SYSTEMS.md`, `docs/DATABASE.md`, `docs/BUILD.md` e `RELATORIO_VALIDACAO.md`.

## Status de desenvolvimento

O projeto contém um núcleo jogável expandido, mas ainda não atende integralmente às 61 seções. As ligas globais, promoções, convocações, minijogo de chute, patrocínios, tratamentos e relações básicas agora existem. As copas simulam grupos de todos os participantes, mas ainda não têm eliminatórias persistidas; a seleção é limitada a amistosos fictícios; e a profundidade de treino, lesões, relações, animações, áudio e narrativas continua abaixo da especificação. Consulte `docs/AUDITORIA_PROMPT.md` e `RELATORIO_VALIDACAO.md`.

## Publicação no GitHub

Repositório: [samuellopesdossantosfort-crypto/FCE27](https://github.com/samuellopesdossantosfort-crypto/FCE27). O workflow está preparado para o primeiro envio. A integração desta sessão ainda precisa de autorização de escrita; até o envio, não há execução hospedada confirmada.

