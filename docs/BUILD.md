# Compilação e publicação

## Local

JDK 17 e Android SDK API 35. Rode `npm test` e `./gradlew testDebugUnitTest assembleDebug`. No PowerShell use `./gradlew.bat`. APK: `app/build/outputs/apk/debug/app-debug.apk`.

## Ações do GitHub

`.github/workflows/android.yml` instala Java 17, usa Gradle setup action, executa testes Node e tarefas de teste/build Android, e publica o APK debug. Nenhum secret é necessário. Logs e relatórios são enviados como artefato quando a execução falha.
