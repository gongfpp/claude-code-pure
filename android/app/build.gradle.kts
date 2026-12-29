plugins {
    id("com.android.application")
}

android {
    namespace = "com.gongfpp.claudetelemetry"
    compileSdk = 35
    buildToolsVersion = "35.0.0"

    defaultConfig {
        applicationId = "com.gongfpp.claudetelemetry"
        minSdk = 26
        targetSdk = 35
        versionCode = 1
        versionName = "2.1.36"
    }

    signingConfigs {
        create("release") {
            val keystoreFile = rootProject.file("release-local.keystore")
            storeFile = keystoreFile
            storePassword = System.getenv("CLAUDE_TELEMETRY_STORE_PASS") ?: "claude-telemetry-local"
            keyAlias = System.getenv("CLAUDE_TELEMETRY_KEY_ALIAS") ?: "claude-telemetry"
            keyPassword = System.getenv("CLAUDE_TELEMETRY_KEY_PASS") ?: "claude-telemetry-local"
        }
    }

    buildTypes {
        release {
            isMinifyEnabled = true
            isShrinkResources = true
            proguardFiles(
                getDefaultProguardFile("proguard-android-optimize.txt"),
                "proguard-rules.pro"
            )
            signingConfig = signingConfigs.getByName("release")
        }
        debug {
            isMinifyEnabled = false
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

    packaging {
        resources {
            excludes += setOf(
                "META-INF/*.kotlin_module",
                "META-INF/AL2.0",
                "META-INF/LGPL2.1",
                "DebugProbesKt.bin"
            )
        }
    }
}

dependencies {
    // Zero third-party dependencies: pure Android SDK + built-in Kotlin stdlib
    // Guarantees zero transitive permissions and minimal APK footprint.
}
