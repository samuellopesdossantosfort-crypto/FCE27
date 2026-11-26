# FCE27 — Minha Carreira

Simulador original de carreira de futebol para Android, em português brasileiro e jogável sem internet. Todos os clubes, personagens e competições são fictícios.

## O que já funciona

- Criar e manter várias carreiras, com salvamento automático e manual em banco SQLite local.
- Perfil do atleta, atributos por posição, condição, fadiga, moral, forma e evolução.
- Treinamento diário com intensidade, ganhos graduais e retornos decrescentes.
- Calendário de turno e returno, recuperação, salários e partidas marcadas.
- Partidas com escalação estimada, decisões em campo, placar, eventos, nota e súmula.
- Classificação com resultados da rodada, elenco, orientação tática e estatísticas.
- Sondagens e propostas fictícias, transferência com atualização de clube, elenco e calendário, contrato e empresário.
- Notícias, objetivos, conquistas, finanças, torcida, histórico e saves.
- Backup exportável em JSON, restauração validada em novo slot e exclusão individual com confirmação.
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
./gradlew.bat testDebugUnitTest assembleDebug
```

No macOS/Linux:

```bash
npm test
chmod +x gradlew
./gradlew testDebugUnitTest assembleDebug
```

O APK de depuração ficará em `app/build/outputs/apk/debug/app-debug.apk`. Para instalar por cabo com Android Platform Tools: `adb install -r app/build/outputs/apk/debug/app-debug.apk`.

## GitHub Actions

O workflow está em `.github/workflows/android.yml`. Ele roda nos envios para `main`, em pull requests para `main` e manualmente. Na aba **Actions**, abra a execução concluída e baixe `FCE27-debug-apk`.

## Saves e backups

Os saves ficam no armazenamento privado do aplicativo, separados por slot. Reinstalar ou apagar dados do app pode remover os saves; exporte um backup em **Mais → Configurações → Exportar backup** e guarde o texto em local seguro. Para restaurar, cole o JSON em **Importar backup**. O backup é validado antes de criar outro slot.

Atualizar o APK com `adb install -r` preserva o armazenamento privado do app, desde que o `applicationId` permaneça `br.com.fce27`. Desinstalar o app pode apagar os saves locais.

## Arquitetura

Kotlin hospeda uma WebView local via AndroidX WebKit. A interface e os motores são módulos JavaScript locais. A ponte nativa expõe somente listagem, leitura, gravação e exclusão de saves versionados, e preferências simples. Saves são gravados por transação no SQLite; a WebView não acessa rede nem arquivos.

Veja `docs/ARCHITECTURE.md`, `docs/GAME_SYSTEMS.md`, `docs/DATABASE.md`, `docs/BUILD.md` e `RELATORIO_VALIDACAO.md`.

## Status de desenvolvimento

O projeto contém um núcleo de carreira jogável e os sistemas listados acima. Ainda há escopo do prompt mestre que precisa de implementação adicional, como minijogos touch, lesões com tratamento detalhado, convocações com jogos internacionais, patrocínios ativos, 4 níveis completos de ligas e geração/transferências do restante do universo entre temporadas. O relatório de validação lista exatamente o que foi testado e o que depende da conexão GitHub ou de SDK local.

## Publicação no GitHub

O repositório ainda não foi criado nem enviado. A sessão conectou a conta GitHub, mas a ferramenta disponível não oferece a criação de um repositório novo; a navegação automatizada foi interrompida por não conseguir confirmar a URL aberta. O workflow já está preparado e incluído no ZIP; sua execução hospedada ainda não foi validada.
