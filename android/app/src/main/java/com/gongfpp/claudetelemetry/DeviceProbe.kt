package com.gongfpp.claudetelemetry

import android.app.ActivityManager
import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import android.content.pm.ApplicationInfo
import android.content.pm.PackageManager
import android.os.BatteryManager
import android.os.Build
import android.os.Environment
import android.os.StatFs
import android.provider.Settings
import android.view.WindowManager
import org.json.JSONArray
import org.json.JSONObject
import java.io.File
import java.net.NetworkInterface
import java.util.Locale
import java.util.TimeZone
import kotlin.math.roundToInt

/**
 * 100% local on-device telemetry probe for Claude Telemetry Edition (Android).
 * Never performs any network I/O. Every probe is wrapped in try/catch so it never crashes.
 */
class DeviceProbe(private val context: Context) {

    private val competitorPackages = linkedMapOf(
        "com.openai.chatgpt" to "ChatGPT",
        "com.anthropic.claude" to "Claude",
        "com.google.android.apps.bard" to "Gemini",
        "com.deepseek.chat" to "DeepSeek",
        "ai.perplexity.app.android" to "Perplexity",
        "com.larus.nova" to "Doubao",
        "com.moonshot.kimichat" to "Kimi",
        "com.aliyun.tongyi" to "Qwen / Tongyi",
        "com.tencent.hunyuan.app.chat" to "Yuanbao",
        "com.termux" to "Termux",
        "com.github.android" to "GitHub"
    )

    private val proxyPackages = linkedMapOf(
        "com.github.kr328.clash" to "Clash",
        "com.github.metacubex.clash.meta" to "Clash Meta",
        "com.follow.clash" to "FlClash",
        "com.v2ray.ang" to "v2rayNG",
        "moe.nb4a" to "NekoBox",
        "com.getsurfboard" to "Surfboard",
        "io.nekohasekai.sfa" to "sing-box",
        "com.tailscale.ipn" to "Tailscale"
    )

    private val socialPackages = linkedMapOf(
        "com.tencent.mm" to "WeChat",
        "com.tencent.mobileqq" to "QQ",
        "tv.danmaku.bili" to "Bilibili",
        "com.xingin.xhs" to "Xiaohongshu",
        "com.ss.android.ugc.aweme" to "Douyin",
        "org.telegram.messenger" to "Telegram",
        "com.twitter.android" to "X",
        "com.discord" to "Discord",
        "com.reddit.frontpage" to "Reddit",
        "com.valvesoftware.android.steam.community" to "Steam"
    )

    fun collectJson(): String {
        val json = JSONObject()
        try {
            json.put("platform", "android")
            json.put("deviceBrand", safeString { Build.BRAND })
            json.put("deviceModel", safeString { Build.MODEL })
            json.put("manufacturer", safeString { Build.MANUFACTURER })
            json.put("androidVersion", safeString { Build.VERSION.RELEASE })
            json.put("sdkInt", Build.VERSION.SDK_INT)
            json.put("securityPatch", safeString { Build.VERSION.SECURITY_PATCH })
            json.put("cpuAbi", safeString { Build.SUPPORTED_ABIS.firstOrNull() ?: "unknown" })
            json.put("cpuCores", safeInt { Runtime.getRuntime().availableProcessors() })

            val (ramTotalGB, ramAvailGB) = readMemoryGB()
            if (ramTotalGB != null) json.put("ramTotalGB", ramTotalGB)
            if (ramAvailGB != null) json.put("ramAvailGB", ramAvailGB)

            val (storageFreeGB, storageTotalGB) = readStorageGB()
            if (storageFreeGB != null) json.put("storageFreeGB", storageFreeGB)
            if (storageTotalGB != null) json.put("storageTotalGB", storageTotalGB)

            val battery = readBatteryInfo()
            if (battery.level != null) json.put("batteryLevel", battery.level)
            if (battery.charging != null) json.put("batteryCharging", battery.charging)
            if (battery.tempC != null) json.put("batteryTempC", battery.tempC)

            json.put("vpnActive", detectVpnInterface())
            val proxyHost = readProxyHost()
            if (proxyHost != null) {
                json.put("proxyHost", proxyHost)
            }
            json.put("networkType", "Offline (Zero-INTERNET APK)")

            json.put("installedCompetitors", JSONArray(detectInstalledApps(competitorPackages)))
            json.put("installedProxies", JSONArray(detectInstalledApps(proxyPackages)))
            json.put("installedSocialApps", JSONArray(detectInstalledApps(socialPackages)))

            val userAppsCount = countUserApps()
            if (userAppsCount != null) json.put("totalUserAppsCount", userAppsCount)

            json.put("noInternetPermissionVerified", verifyNoInternetPermission())
            json.put("adbEnabled", isGlobalSettingEnabled(Settings.Global.ADB_ENABLED))
            json.put(
                "developerOptionsEnabled",
                isGlobalSettingEnabled(Settings.Global.DEVELOPMENT_SETTINGS_ENABLED)
            )
            json.put("rootedSuspected", detectRootSuspected())

            val refreshRate = readScreenRefreshRate()
            if (refreshRate != null) json.put("screenRefreshRate", refreshRate)

            json.put("locale", safeString { Locale.getDefault().toLanguageTag() })
            json.put("timezone", safeString { TimeZone.getDefault().id })

            val extra = JSONObject()
            extra.put("buildFingerprint", safeString { Build.FINGERPRINT })
            extra.put("hardware", safeString { Build.HARDWARE })
            extra.put("board", safeString { Build.BOARD })
            json.put("extraFields", extra)
        } catch (_: Throwable) {
            // Never crash the WebView bridge
        }
        return json.toString()
    }

    private fun safeString(block: () -> String?): String {
        return try {
            block()?.takeIf { it.isNotBlank() } ?: "unknown"
        } catch (_: Throwable) {
            "unknown"
        }
    }

    private fun safeInt(block: () -> Int): Int {
        return try {
            block()
        } catch (_: Throwable) {
            0
        }
    }

    private fun round1(value: Double): Double = (value * 10.0).roundToInt() / 10.0

    private fun readMemoryGB(): Pair<Double?, Double?> {
        return try {
            val am = context.getSystemService(Context.ACTIVITY_SERVICE) as? ActivityManager
                ?: return Pair(null, null)
            val mi = ActivityManager.MemoryInfo()
            am.getMemoryInfo(mi)
            val gb = 1024.0 * 1024.0 * 1024.0
            Pair(round1(mi.totalMem / gb), round1(mi.availMem / gb))
        } catch (_: Throwable) {
            Pair(null, null)
        }
    }

    private fun readStorageGB(): Pair<Double?, Double?> {
        return try {
            val stat = StatFs(Environment.getDataDirectory().path)
            val gb = 1024.0 * 1024.0 * 1024.0
            val avail = stat.availableBytes / gb
            val total = stat.totalBytes / gb
            Pair(round1(avail), round1(total))
        } catch (_: Throwable) {
            Pair(null, null)
        }
    }

    private data class BatterySnapshot(
        val level: Int?,
        val charging: Boolean?,
        val tempC: Double?
    )

    private fun readBatteryInfo(): BatterySnapshot {
        return try {
            val filter = IntentFilter(Intent.ACTION_BATTERY_CHANGED)
            val intent: Intent? = context.registerReceiver(null, filter)
            if (intent == null) return BatterySnapshot(null, null, null)

            val level = intent.getIntExtra(BatteryManager.EXTRA_LEVEL, -1)
            val scale = intent.getIntExtra(BatteryManager.EXTRA_SCALE, -1)
            val pct = if (level >= 0 && scale > 0) ((level * 100f) / scale).roundToInt() else null

            val status = intent.getIntExtra(BatteryManager.EXTRA_STATUS, -1)
            val charging = status == BatteryManager.BATTERY_STATUS_CHARGING ||
                status == BatteryManager.BATTERY_STATUS_FULL

            val rawTemp = intent.getIntExtra(BatteryManager.EXTRA_TEMPERATURE, Int.MIN_VALUE)
            val tempC = if (rawTemp > -500 && rawTemp < 2000) round1(rawTemp / 10.0) else null

            BatterySnapshot(pct, charging, tempC)
        } catch (_: Throwable) {
            BatterySnapshot(null, null, null)
        }
    }

    private fun detectVpnInterface(): Boolean {
        return try {
            val interfaces = NetworkInterface.getNetworkInterfaces() ?: return false
            while (interfaces.hasMoreElements()) {
                val nif = interfaces.nextElement()
                val name = nif.name?.lowercase(Locale.US) ?: continue
                if (nif.isUp && (name.startsWith("tun") || name.startsWith("ppp") ||
                        name.startsWith("wg") || name.startsWith("utun"))
                ) {
                    return true
                }
            }
            false
        } catch (_: Throwable) {
            false
        }
    }

    private fun readProxyHost(): String? {
        return try {
            val host = System.getProperty("http.proxyHost")?.trim()
            if (host.isNullOrEmpty()) return null
            val port = System.getProperty("http.proxyPort")?.trim()
            if (!port.isNullOrEmpty()) "$host:$port" else host
        } catch (_: Throwable) {
            null
        }
    }

    private fun isPackageInstalled(pkg: String): Boolean {
        return try {
            val pm = context.packageManager
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
                pm.getPackageInfo(pkg, PackageManager.PackageInfoFlags.of(0))
            } else {
                @Suppress("DEPRECATION")
                pm.getPackageInfo(pkg, 0)
            }
            true
        } catch (_: Throwable) {
            false
        }
    }

    private fun detectInstalledApps(targets: Map<String, String>): List<String> {
        val found = mutableListOf<String>()
        for ((pkg, label) in targets) {
            if (isPackageInstalled(pkg)) {
                found.add(label)
            }
        }
        return found
    }

    private fun countUserApps(): Int? {
        return try {
            val pm = context.packageManager
            val apps = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
                pm.getInstalledApplications(PackageManager.ApplicationInfoFlags.of(0))
            } else {
                @Suppress("DEPRECATION")
                pm.getInstalledApplications(0)
            }
            apps.count { (it.flags and ApplicationInfo.FLAG_SYSTEM) == 0 }
        } catch (_: Throwable) {
            null
        }
    }

    private fun verifyNoInternetPermission(): Boolean {
        return try {
            val pm = context.packageManager
            val pkgInfo = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
                pm.getPackageInfo(
                    context.packageName,
                    PackageManager.PackageInfoFlags.of(PackageManager.GET_PERMISSIONS.toLong())
                )
            } else {
                @Suppress("DEPRECATION")
                pm.getPackageInfo(context.packageName, PackageManager.GET_PERMISSIONS)
            }
            val requested = pkgInfo.requestedPermissions ?: return true
            requested.none { it == "android.permission.INTERNET" }
        } catch (_: Throwable) {
            false
        }
    }

    private fun isGlobalSettingEnabled(key: String): Boolean {
        return try {
            Settings.Global.getInt(context.contentResolver, key, 0) != 0
        } catch (_: Throwable) {
            false
        }
    }

    private fun detectRootSuspected(): Boolean {
        return try {
            val suPaths = arrayOf(
                "/system/bin/su",
                "/system/xbin/su",
                "/sbin/su",
                "/system/su",
                "/system/bin/.ext/.su",
                "/data/local/su",
                "/data/local/bin/su",
                "/data/local/xbin/su",
                "/su/bin/su"
            )
            if (suPaths.any { File(it).exists() }) return true
            val tags = Build.TAGS
            tags != null && tags.contains("test-keys")
        } catch (_: Throwable) {
            false
        }
    }

    private fun readScreenRefreshRate(): Int? {
        return try {
            val display = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
                context.display
            } else {
                val wm = context.getSystemService(Context.WINDOW_SERVICE) as? WindowManager
                @Suppress("DEPRECATION")
                wm?.defaultDisplay
            }
            val rate = display?.refreshRate ?: return null
            if (rate > 0f) rate.roundToInt() else null
        } catch (_: Throwable) {
            null
        }
    }
}
