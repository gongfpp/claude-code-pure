package com.gongfpp.claudetelemetry

import android.annotation.SuppressLint
import android.app.Activity
import android.content.Intent
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.view.View
import android.view.ViewGroup
import android.view.WindowInsetsController
import android.webkit.JavascriptInterface
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import org.json.JSONObject
import java.io.ByteArrayInputStream
import java.util.Locale

class MainActivity : Activity() {

    companion object {
        private const val ASSET_HOST = "appassets.androidplatform.net"
        private const val ASSET_PREFIX = "/assets/"
        private const val ENTRY_URL = "https://$ASSET_HOST${ASSET_PREFIX}www/index.html"
        private const val BG_COLOR = 0xFF0C0C0D.toInt()
    }

    private lateinit var webView: WebView
    private lateinit var deviceProbe: DeviceProbe

    @Volatile
    private var cachedTelemetryJson: String = """{"platform":"android"}"""

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        configureSystemBars()

        deviceProbe = DeviceProbe(applicationContext)
        cachedTelemetryJson = deviceProbe.collectJson()

        webView = WebView(this).apply {
            layoutParams = ViewGroup.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT
            )
            setBackgroundColor(BG_COLOR)
            overScrollMode = View.OVER_SCROLL_NEVER
        }

        val settings = webView.settings
        settings.javaScriptEnabled = true
        settings.domStorageEnabled = true
        settings.databaseEnabled = false
        settings.allowFileAccess = false
        settings.allowContentAccess = false
        settings.cacheMode = WebSettings.LOAD_NO_CACHE
        settings.builtInZoomControls = false
        settings.displayZoomControls = false
        settings.useWideViewPort = true
        settings.loadWithOverviewMode = true
        settings.mediaPlaybackRequiresUserGesture = false

        webView.addJavascriptInterface(AndroidTelemetryBridge(), "__CLAUDE_ANDROID_BRIDGE__")

        webView.webViewClient = object : WebViewClient() {
            override fun shouldInterceptRequest(
                view: WebView?,
                request: WebResourceRequest?
            ): WebResourceResponse? {
                val uri = request?.url ?: return null
                if (uri.scheme == "https" && uri.host == ASSET_HOST) {
                    val path = uri.path ?: return null
                    if (path.startsWith(ASSET_PREFIX)) {
                        val assetPath = path.removePrefix(ASSET_PREFIX).trimStart('/')
                        return serveAsset(assetPath)
                    }
                }
                // Zero-internet defense in depth: block any non-local resource requests
                return WebResourceResponse(
                    "text/plain",
                    "UTF-8",
                    403,
                    "Offline Only",
                    mapOf("X-Claude-Telemetry" to "0-bytes-uploaded"),
                    ByteArrayInputStream(ByteArray(0))
                )
            }

            override fun shouldOverrideUrlLoading(
                view: WebView?,
                request: WebResourceRequest?
            ): Boolean {
                val uri = request?.url ?: return false
                if (uri.host == ASSET_HOST) {
                    return false
                }
                openExternalUrl(uri)
                return true
            }

            override fun onPageFinished(view: WebView?, url: String?) {
                super.onPageFinished(view, url)
                cachedTelemetryJson = deviceProbe.collectJson()
                injectNativeTelemetry(view, cachedTelemetryJson)
            }
        }

        setContentView(webView)
        webView.loadUrl(ENTRY_URL)
    }

    private fun configureSystemBars() {
        window.statusBarColor = BG_COLOR
        window.navigationBarColor = BG_COLOR
        window.decorView.setBackgroundColor(BG_COLOR)

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            window.insetsController?.setSystemBarsAppearance(
                0,
                WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS or
                    WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS
            )
        } else {
            @Suppress("DEPRECATION")
            window.decorView.systemUiVisibility =
                window.decorView.systemUiVisibility and
                    View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR.inv()
        }
    }

    private fun serveAsset(assetPath: String): WebResourceResponse {
        val cleanPath = if (assetPath.isEmpty() || assetPath.endsWith("/")) {
            "${assetPath}index.html"
        } else {
            assetPath
        }
        return try {
            val stream = assets.open(cleanPath)
            val mimeType = guessMimeType(cleanPath)
            val headers = mapOf(
                "Access-Control-Allow-Origin" to "*",
                "Cache-Control" to "no-store"
            )
            WebResourceResponse(mimeType, "UTF-8", 200, "OK", headers, stream)
        } catch (_: Throwable) {
            WebResourceResponse(
                "text/plain",
                "UTF-8",
                404,
                "Not Found",
                mapOf("Access-Control-Allow-Origin" to "*"),
                ByteArrayInputStream("Asset not found: $cleanPath".toByteArray())
            )
        }
    }

    private fun guessMimeType(path: String): String {
        val lower = path.lowercase(Locale.US)
        return when {
            lower.endsWith(".html") || lower.endsWith(".htm") -> "text/html"
            lower.endsWith(".js") || lower.endsWith(".mjs") -> "application/javascript"
            lower.endsWith(".css") -> "text/css"
            lower.endsWith(".json") -> "application/json"
            lower.endsWith(".svg") -> "image/svg+xml"
            lower.endsWith(".png") -> "image/png"
            lower.endsWith(".jpg") || lower.endsWith(".jpeg") -> "image/jpeg"
            lower.endsWith(".webp") -> "image/webp"
            lower.endsWith(".woff2") -> "font/woff2"
            lower.endsWith(".woff") -> "font/woff"
            lower.endsWith(".ico") -> "image/x-icon"
            else -> "application/octet-stream"
        }
    }

    private fun injectNativeTelemetry(view: WebView?, json: String) {
        if (view == null) return
        val quotedJson = JSONObject.quote(json)
        val js = """
            (function() {
              try {
                var parsed = JSON.parse($quotedJson);
                window.__NATIVE_TELEMETRY__ = parsed;
                window.dispatchEvent(new CustomEvent('native-telemetry-ready', { detail: parsed }));
              } catch (e) {}
            })();
        """.trimIndent()
        view.evaluateJavascript(js, null)
    }

    private fun openExternalUrl(uri: Uri) {
        try {
            val intent = Intent(Intent.ACTION_VIEW, uri).apply {
                addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
            }
            startActivity(intent)
        } catch (_: Throwable) {
            // No external browser available
        }
    }

    @Deprecated("Deprecated in Java")
    override fun onBackPressed() {
        if (this::webView.isInitialized && webView.canGoBack()) {
            webView.goBack()
        } else {
            @Suppress("DEPRECATION")
            super.onBackPressed()
        }
    }

    override fun onDestroy() {
        if (this::webView.isInitialized) {
            webView.removeJavascriptInterface("__CLAUDE_ANDROID_BRIDGE__")
            webView.destroy()
        }
        super.onDestroy()
    }

    private inner class AndroidTelemetryBridge {
        @JavascriptInterface
        fun getTelemetryJson(): String {
            val fresh = deviceProbe.collectJson()
            cachedTelemetryJson = fresh
            return fresh
        }
    }
}
