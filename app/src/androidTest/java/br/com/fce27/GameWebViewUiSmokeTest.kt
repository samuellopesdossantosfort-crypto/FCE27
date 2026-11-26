package br.com.fce27

import android.os.SystemClock
import android.view.ViewGroup
import android.webkit.ValueCallback
import android.webkit.WebView
import androidx.test.core.app.ActivityScenario
import androidx.test.ext.junit.runners.AndroidJUnit4
import org.junit.Assert.assertTrue
import org.junit.Test
import org.junit.runner.RunWith
import java.util.concurrent.CountDownLatch
import java.util.concurrent.TimeUnit

@RunWith(AndroidJUnit4::class)
class GameWebViewUiSmokeTest {
    @Test fun launchesOfflineHomeScreenInWebView() {
        val loaded = CountDownLatch(1)
        var homeRendered = false
        ActivityScenario.launch(MainActivity::class.java).use { scenario ->
            scenario.onActivity { activity ->
                val content = activity.findViewById<ViewGroup>(android.R.id.content)
                val web = content.getChildAt(0) as WebView
                val deadline = SystemClock.elapsedRealtime() + 10_000
                fun checkHome() {
                    web.evaluateJavascript("document.querySelector('#app')?.innerText || ''", ValueCallback { value ->
                        if (value?.contains("Da promessa") == true) {
                            homeRendered = true
                            loaded.countDown()
                        } else if (SystemClock.elapsedRealtime() < deadline) {
                            web.postDelayed({ checkHome() }, 150)
                        } else loaded.countDown()
                    })
                }
                checkHome()
            }
            assertTrue("A tela inicial não foi renderizada offline pela WebView.", loaded.await(12, TimeUnit.SECONDS) && homeRendered)
        }
    }
}
