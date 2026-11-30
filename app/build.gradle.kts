plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

android {
    namespace = "tn.englishapp"
    compileSdk = 34

    defaultConfig {
        applicationId = "tn.englishapp.arabi"
        minSdk = 26
        targetSdk = 34
        versionCode = 6
        versionName = "5.0"
        ndk { abiFilters += listOf("arm64-v8a", "armeabi-v7a") }
    }

    buildTypes {
        release {
            isMinifyEnabled = false
            // Signed with the debug key so the APK installs directly on a phone.
            signingConfig = signingConfigs.getByName("debug")
        }
    }
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    kotlinOptions { jvmTarget = "17" }
    packaging {
        // GraalVM native-image metadata shipped inside the Anthropic SDK: useless on Android (~3.6 MB).
        resources { excludes += "META-INF/native-image/**" }
    }
    testOptions { unitTests.isReturnDefaultValues = true }
}

dependencies {
    implementation("androidx.appcompat:appcompat:1.7.0")
    implementation("androidx.activity:activity-ktx:1.9.3")
    implementation("androidx.webkit:webkit:1.12.1")
    // On-device English <-> Arabic translation (model downloaded once, then works offline)
    implementation("com.google.mlkit:translate:17.0.3")
    // Claude API (optional AI conversation partner, used only if the learner adds an API key)
    implementation("com.anthropic:anthropic-java:3.3.0")
    testImplementation("junit:junit:4.13.2")
    testImplementation("com.squareup.okhttp3:mockwebserver:4.12.0")
}
