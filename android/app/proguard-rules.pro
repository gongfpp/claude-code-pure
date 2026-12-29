# Keep WebView @JavascriptInterface bridge methods intact under R8 full mode (AGP 9.0+)
-keepattributes JavascriptInterface
-keepclassmembers class * {
    @android.webkit.JavascriptInterface <methods>;
}
-keep class com.gongfpp.claudetelemetry.MainActivity$AndroidTelemetryBridge {
    <init>(...);
    <methods>;
}
