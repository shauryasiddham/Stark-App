package app.stark

import android.Manifest
import android.annotation.SuppressLint
import android.content.ClipData
import android.content.ClipboardManager
import android.content.Intent
import android.content.pm.ApplicationInfo
import android.content.res.Configuration
import android.graphics.Color
import android.net.Uri
import android.os.Bundle
import android.provider.Settings
import android.view.HapticFeedbackConstants
import android.view.ViewTreeObserver
import android.webkit.JavascriptInterface
import android.webkit.RenderProcessGoneDetail
import android.webkit.ValueCallback
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.FrameLayout
import android.widget.Toast
import androidx.activity.ComponentActivity
import androidx.activity.addCallback
import androidx.activity.enableEdgeToEdge
import androidx.activity.result.contract.ActivityResultContracts
import androidx.browser.customtabs.CustomTabColorSchemeParams
import androidx.browser.customtabs.CustomTabsClient
import androidx.browser.customtabs.CustomTabsIntent
import androidx.core.app.NotificationManagerCompat
import androidx.core.content.FileProvider
import androidx.core.view.ViewCompat
import androidx.core.view.WindowCompat
import androidx.core.view.WindowInsetsCompat
import androidx.webkit.WebViewAssetLoader
import java.io.File
import java.util.Locale

/** One screen: the app in web/, shown from inside the APK, plus the few things only Android can do. */
class MainActivity : ComponentActivity() {
    private lateinit var web: WebView
    private lateinit var root: FrameLayout
    private var ready = false
    private var back = Color.BLACK
    private var top = 0f
    private var bottom = 0f
    private var picked: ValueCallback<Array<Uri>>? = null

    private val pick = registerForActivityResult(ActivityResultContracts.GetContent()) { picked?.onReceiveValue(if (it == null) null else arrayOf(it)); picked = null }
    private val allow = registerForActivityResult(ActivityResultContracts.RequestPermission()) { tell() }
    private val sheet = registerForActivityResult(ActivityResultContracts.StartActivityForResult()) { }

    @SuppressLint("SetJavaScriptEnabled") // only our own files are ever loaded
    override fun onCreate(savedInstanceState: Bundle?) {
        enableEdgeToEdge()
        super.onCreate(savedInstanceState)
        Reminders.channel(this)
        WebView.setWebContentsDebuggingEnabled(applicationInfo.flags and ApplicationInfo.FLAG_DEBUGGABLE != 0)
        web = WebView(this)
        root = FrameLayout(this).apply { addView(web) }
        setContentView(root)
        window.isNavigationBarContrastEnforced = false
        bars(Store.plan(this)?.dark ?: night(), null)

        // the page draws behind the system bars and keeps its text clear of them; the keyboard pushes it up
        ViewCompat.setOnApplyWindowInsetsListener(root) { v, all ->
            val b = all.getInsets(WindowInsetsCompat.Type.systemBars() or WindowInsetsCompat.Type.displayCutout())
            val keys = all.getInsets(WindowInsetsCompat.Type.ime()).bottom
            v.setPadding(b.left, 0, b.right, keys)
            top = b.top / resources.displayMetrics.density
            bottom = if (keys > 0) 0f else b.bottom / resources.displayMetrics.density
            inset()
            WindowInsetsCompat.CONSUMED
        }

        val files = WebViewAssetLoader.Builder().addPathHandler("/", WebViewAssetLoader.AssetsPathHandler(this)).build()
        web.setBackgroundColor(0)
        web.isVerticalScrollBarEnabled = false
        web.overScrollMode = WebView.OVER_SCROLL_NEVER
        web.settings.apply {
            javaScriptEnabled = true
            allowFileAccess = false
            allowContentAccess = false
            textZoom = (100 * resources.configuration.fontScale).toInt().coerceIn(90, 125) // bigger than this breaks the layout
        }
        web.webViewClient = object : WebViewClient() {
            override fun shouldInterceptRequest(v: WebView, r: WebResourceRequest): WebResourceResponse? = files.shouldInterceptRequest(r.url)
            override fun shouldOverrideUrlLoading(v: WebView, r: WebResourceRequest) = true
            override fun onPageFinished(v: WebView, url: String) { inset(); ready = true }
            override fun onRenderProcessGone(v: WebView, d: RenderProcessGoneDetail): Boolean { recreate(); return true } // Android reclaimed its memory
        }
        web.webChromeClient = object : WebChromeClient() {
            override fun onShowFileChooser(v: WebView, done: ValueCallback<Array<Uri>>, p: FileChooserParams): Boolean {
                picked?.onReceiveValue(null)
                picked = done
                return runCatching { pick.launch("*/*") }.onFailure { picked = null }.isSuccess
            }
        }
        web.addJavascriptInterface(Bridge(), "StarkNative")
        web.loadUrl("$HOME/web/index.html")

        // hold the splash until there's something to see
        val until = System.currentTimeMillis() + 2500
        root.viewTreeObserver.addOnPreDrawListener(object : ViewTreeObserver.OnPreDrawListener {
            override fun onPreDraw(): Boolean {
                val go = ready || System.currentTimeMillis() > until
                if (go) root.viewTreeObserver.removeOnPreDrawListener(this) else root.postInvalidateDelayed(30)
                return go
            }
        })
        onBackPressedDispatcher.addCallback(this) {
            web.evaluateJavascript("!!(window.starkBack && window.starkBack())") { if (it != "true") moveTaskToBack(true) }
        }
    }

    private fun night() = resources.configuration.uiMode and Configuration.UI_MODE_NIGHT_MASK == Configuration.UI_MODE_NIGHT_YES
    private fun inset() = web.evaluateJavascript("document.documentElement.style.setProperty('--top','${css(top)}');document.documentElement.style.setProperty('--bottom','${css(bottom)}')", null)
    private fun css(v: Float) = String.format(Locale.ROOT, "%.1fpx", v)
    private fun tell() = web.evaluateJavascript("window.dispatchEvent(new Event('stark-back'))", null)

    /** The theme's own background, so nothing flashes behind the page. Black until the page says which. */
    private fun bars(dark: Boolean, color: String?) {
        back = color?.let { runCatching { Color.parseColor(it) }.getOrNull() } ?: if (color == null) Color.BLACK else back
        root.setBackgroundColor(back)
        WindowCompat.getInsetsController(window, root).apply { isAppearanceLightStatusBars = !dark; isAppearanceLightNavigationBars = !dark }
    }

    override fun onResume() { super.onResume(); web.onResume(); Reminders.clear(this); tell() }
    override fun onPause() { web.onPause(); super.onPause() }
    override fun onDestroy() { root.removeAllViews(); web.destroy(); super.onDestroy() }

    /** Your tutor slides up over Stark. It's a Chrome tab, so it uses the Claude login you already have there. */
    private fun claude(url: String, dark: Boolean) {
        val uri = Uri.parse(url)
        if (uri.scheme != "https" || uri.host != "claude.ai") return
        val paper = CustomTabColorSchemeParams.Builder().setToolbarColor(back).setNavigationBarColor(back).build()
        val tab = CustomTabsIntent.Builder().setDefaultColorSchemeParams(paper)
            .setColorScheme(if (dark) CustomTabsIntent.COLOR_SCHEME_DARK else CustomTabsIntent.COLOR_SCHEME_LIGHT)
            .setInitialActivityHeightPx((root.height * 0.86).toInt(), CustomTabsIntent.ACTIVITY_HEIGHT_ADJUSTABLE).setToolbarCornerRadiusDp(16)
            .setShareState(CustomTabsIntent.SHARE_STATE_OFF).setShowTitle(true).build().intent
        // named on purpose: otherwise the Claude app could catch the link, and it can't be a sheet
        CustomTabsClient.getPackageName(this, listOf("com.android.chrome"))?.let(tab::setPackage)
        tab.data = uri
        runCatching { sheet.launch(tab) }.onFailure {
            runCatching { startActivity(Intent(Intent.ACTION_VIEW, uri)) }.onFailure { Toast.makeText(this, "Install or turn on Chrome to open your tutor", Toast.LENGTH_LONG).show() }
        }
    }

    @Suppress("unused") // called from web/src/lib/native.ts
    private inner class Bridge {
        private val c get() = this@MainActivity

        @JavascriptInterface fun load() = Store.read(c, Store.STATE)
        @JavascriptInterface fun save(json: String) = Store.write(c, Store.STATE, json)
        /** WebView doesn't reliably tell the page about dark mode. Android restarts this screen when it changes. */
        @JavascriptInterface fun night() = c.night()
        @JavascriptInterface fun version(): String = BuildConfig.VERSION_NAME
        @JavascriptInterface fun bars(dark: Boolean, color: String) = runOnUiThread { c.bars(dark, if (color.length == 4) "#" + color.drop(1).map { "$it$it" }.joinToString("") else color) }
        @JavascriptInterface fun claude(url: String, dark: Boolean) = runOnUiThread { c.claude(url, dark) }

        @JavascriptInterface fun plan(json: String) {
            if (Store.read(c, Store.PLAN) != json) Store.write(c, Store.PLAN, json)
            Reminders.schedule(c)
            StreakWidget.refresh(c)
        }

        @JavascriptInterface fun haptic(kind: String) = runOnUiThread {
            web.performHapticFeedback(when (kind) { "good" -> HapticFeedbackConstants.CONFIRM; "bad" -> HapticFeedbackConstants.REJECT; else -> HapticFeedbackConstants.CLOCK_TICK })
        }

        @JavascriptInterface fun copy(text: String) = runOnUiThread { getSystemService(ClipboardManager::class.java).setPrimaryClip(ClipData.newPlainText("Stark", text)) }

        @JavascriptInterface fun alerts() = if (NotificationManagerCompat.from(c).areNotificationsEnabled()) "on" else "blocked"

        @JavascriptInterface fun askAlerts() = runOnUiThread {
            val flags = getSharedPreferences("asked", MODE_PRIVATE)
            val first = !flags.getBoolean("alerts", false)
            if (first || shouldShowRequestPermissionRationale(Manifest.permission.POST_NOTIFICATIONS)) {
                flags.edit().putBoolean("alerts", true).apply()
                allow.launch(Manifest.permission.POST_NOTIFICATIONS)
            } else startActivity(Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS).putExtra(Settings.EXTRA_APP_PACKAGE, packageName))
        }

        @JavascriptInterface fun share(name: String, text: String) {
            val f = File(File(cacheDir, "copies").apply { deleteRecursively(); mkdirs() }, File(name).name).apply { writeText(text) }
            val uri = FileProvider.getUriForFile(c, "$packageName.files", f)
            val send = Intent(Intent.ACTION_SEND).setType("application/json").putExtra(Intent.EXTRA_STREAM, uri).addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
            send.clipData = ClipData.newRawUri(null, uri)
            runOnUiThread { startActivity(Intent.createChooser(send, null)) }
        }
    }

    private companion object { const val HOME = "https://${WebViewAssetLoader.DEFAULT_DOMAIN}" }
}
