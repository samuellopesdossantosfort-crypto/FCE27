# Relatório de validação — FCE27 1.1.0

Data da validação local: 26/11/2026.

## Versões e arquitetura

- JDK 17.0.21; Gradle Wrapper 8.11.1; Android Gradle Plugin 8.9.2; Kotlin 2.1.10.
- AndroidX WebKit 1.12.1; compile/target SDK 35; mínimo SDK 23.
- Kotlin hospeda assets locais em WebViewAssetLoader. JavaScript é dividido por domínio. Saves são slots JSON no SQLite com transações; banco nativo schema 3 e migrações preservadoras v1→v2→v3.
- Conteúdo original e fictício; a aplicação bloqueia rede, acesso a arquivos e janelas JavaScript.

## Funcionalidades adicionadas nesta versão

- 48 clubes em quatro divisões com doze clubes cada, calendários de ida/volta (22 rodadas) e resultados determinísticos de todas as divisões registrados por rodada.
- Fase de grupos da copa nacional simulada globalmente para 48 clubes (12 grupos de quatro) e fase de grupos continental para 16 clubes (quatro grupos), com tabelas por rodada. As chaves eliminatórias ainda não estão implementadas.`r`n- Acesso/rebaixamento de dois clubes em cada série ao fechar a temporada.
- Convocação elegível por mérito com três partidas internacionais jogáveis e intervalo entre chamadas.
- Minijogo touch de finalização; a direção e potência escolhidas influenciam a probabilidade do chute.
- Contratos fictícios de patrocínio com duração, parcela mensal e bônus; prontuário de lesão com gravidade, previsão, tratamento e custo; relações individuais com elenco/comissão e química coletiva.
- Migração de banco de versão 1 preserva slots e indexa a listagem de carreiras.

## Testes e compilação local

- `npm test`: **20 testes passaram, 0 falhas**, incluindo motor, promoção, ligas, seleção, patrocínio, lesão, relações, migração de JSON e um teste de renderização/navegação que cria e recarrega um save.
- `node --check`: módulos JS da aplicação passaram.
- `./gradlew.bat testDebugUnitTest assembleDebug assembleDebugAndroidTest`: **BUILD SUCCESSFUL**. O APK principal e o APK instrumentado foram empacotados. `testDebugUnitTest` é `NO-SOURCE`; os testes Android são instrumentados e não rodam nessa tarefa.
- `aapt dump badging`: confirmou `br.com.fce27`, versão 1.1.0, versionCode 2, mínimo API 23 e target API 35.
- Os testes Android instrumentados de WebView e migração SQLite foram compilados, mas não executados localmente. `adb devices` não conseguiu iniciar o servidor ADB neste ambiente, portanto não há emulador ou aparelho acessível.

Comando local: `npm test` e `./gradlew.bat testDebugUnitTest assembleDebug assembleDebugAndroidTest`.

## Entregáveis locais

- `FCE27-debug.apk`: APK debug v1.1.0, applicationId `br.com.fce27`.
- `FCE27-Android-Project.zip`: contém fontes, wrapper, documentação, auditoria, testes e `.github/workflows/android.yml`, sem caches ou builds; conteúdo revalidado após esta atualização.
- `.github/workflows/android.yml`: Node, instrumentação no emulador API 35, build Android e artefato APK.

## Escopo que continua incompleto

A auditoria seção por seção está em `docs/AUDITORIA_PROMPT.md`. Entre as pendências: chave global e eliminação real das copas para todos os clubes; transferências e calendário em movimento para o universo inteiro; torneios e seleções de vários países; minijogos de treino além da finalização; profundidade de lesões, contratos, atributos, relações, tática, notícias, áudio/animação, acessibilidade e equilíbrio. Não se declara que as 61 seções foram totalmente atendidas.

## GitHub e validação hospedada

Repositório informado: https://github.com/samuellopesdossantosfort-crypto/FCE27. A API confirmou que o repositório está vazio e os metadados da conta mostram permissão de push. Contudo, operações de gravação pelo conector receberam HTTP 403 (`Resource not accessible by integration`); a lista de instalações GitHub está vazia. O Git local também não possui credencial para enviar. O primeiro commit foi criado localmente na branch `main`, preservando o histórico e sem force push, mas ainda não foi enviado. O workflow hospedado não executou.

## Verificação em dispositivo

Não foi possível instalar ou usar o APK em aparelho/emulador local. A execução de `connectedDebugAndroidTest` e a revisão real de toque, layout, acessibilidade e persistência ainda dependem de um runner de emulador no GitHub Actions e de um dispositivo Android.

