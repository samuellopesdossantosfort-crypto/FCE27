package br.com.fce27

import android.app.Activity
import android.os.Bundle
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebView
import android.webkit.WebViewClient
import android.view.ViewGroup
import androidx.webkit.WebViewAssetLoader

class MainActivity : Activity() {
    private lateinit var game: WebView
    private lateinit var bridge: GameBridge
    private lateinit var assetLoader: WebViewAssetLoader

    @Suppress("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        window.statusBarColor = android.graphics.Color.rgb(8, 14, 24)
        window.navigationBarColor = android.graphics.Color.rgb(8, 14, 24)
        game = WebView(this)
        game.layoutParams = ViewGroup.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT)
        game.settings.javaScriptEnabled = true
        game.settings.domStorageEnabled = false
        game.settings.allowFileAccess = false
        game.settings.allowContentAccess = false
        game.settings.blockNetworkLoads = true
        game.settings.javaScriptCanOpenWindowsAutomatically = false
        game.settings.setSupportMultipleWindows(false)
        bridge = GameBridge(this)
        game.addJavascriptInterface(bridge, "FCE27")
        assetLoader = WebViewAssetLoader.Builder()
            .addPathHandler("/assets/", WebViewAssetLoader.AssetsPathHandler(this))
            .build()
        game.webChromeClient = WebChromeClient()
        game.webViewClient = object : WebViewClient() {
            override fun shouldInterceptRequest(view: WebView?, request: WebResourceRequest?) =
                request?.url?.let { assetLoader.shouldInterceptRequest(it) }
            override fun shouldOverrideUrlLoading(view: WebView?, request: WebResourceRequest?): Boolean =
                request?.url?.host != "appassets.androidplatform.net"
        }
        setContentView(game)
        game.loadUrl("https://appassets.androidplatform.net/assets/game/index.html")
    }

    override fun onPause() { game.onPause(); super.onPause() }
    override fun onResume() { super.onResume(); game.onResume() }
    override fun onDestroy() { game.removeJavascriptInterface("FCE27"); game.destroy(); super.onDestroy() }
    @Deprecated("Compatibilidade com navegação Android")
    override fun onBackPressed() { game.evaluateJavascript("window.FCE27App && window.FCE27App.back()", null) }
}
