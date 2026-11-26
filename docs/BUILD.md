# Compilação e publicação

## Build local

Use JDK 17 e Android SDK API 35. Na raiz do projeto:

```powershell
npm test
./gradlew.bat testDebugUnitTest assembleDebug assembleDebugAndroidTest
```

No macOS/Linux, use `./gradlew` (com permissão executável). O APK debug fica em `app/build/outputs/apk/debug/app-debug.apk`. O APK de testes fica em `app/build/outputs/apk/androidTest/debug/app-debug-androidTest.apk`.

## Testes instrumentados

`connectedDebugAndroidTest` precisa de emulador ou aparelho com depuração Android. O teste de interface espera a tela inicial na WebView; o teste SQLite migra um banco de versão 1 sem excluir slots.

## Ações do GitHub

`.github/workflows/android.yml` verifica a estrutura, roda 20 testes Node, configura Java 17, executa os testes instrumentados em um emulador API 35 e compila o APK. Falhas enviam relatórios como artefato; sucesso envia `FCE27-debug-apk`. O workflow precisa ser executado após o primeiro push a `main` para confirmar a infraestrutura hospedada.
