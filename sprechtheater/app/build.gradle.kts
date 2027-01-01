import java.util.Properties

plugins {
    alias(libs.plugins.android.application)
    alias(libs.plugins.kotlin.android)
    alias(libs.plugins.kotlin.compose)
}
// İmza bilgisi depoya girmez: imza.properties (bkz. KURULUM.md). Yoksa release, hata ayıklama anahtarıyla imzalanır.
val signing = rootProject.file("imza.properties").takeIf { it.exists() }?.let { f -> Properties().apply { f.inputStream().use(::load) } }
android {
    namespace = "com.ethemguenes.sprechtheater.app"
    compileSdk = 36
    defaultConfig {
        applicationId = "com.ethemguenes.sprechtheater"
        minSdk = 26
        targetSdk = 36
        versionCode = 8
        versionName = "2.6"
        testInstrumentationRunner = "androidx.test.runner.AndroidJUnitRunner"
    }
    signingConfigs {
        if (signing != null) create("release") {
            storeFile = rootProject.file(signing.getProperty("dosya")); storePassword = signing.getProperty("sifre")
            keyAlias = signing.getProperty("anahtar"); keyPassword = signing.getProperty("sifre")
        }
    }
    buildTypes {
        release {
            isMinifyEnabled = true
            isShrinkResources = true
            proguardFiles(getDefaultProguardFile("proguard-android-optimize.txt"), "proguard-rules.pro")
            signingConfig = signingConfigs.findByName("release") ?: signingConfigs.getByName("debug")
        }
    }
    // Telefon başına tek mimari: APK küçülür. x86_64 yalnız emülatör testi içindir.
    splits { abi { isEnable = true; reset(); include("arm64-v8a", "armeabi-v7a", "x86_64"); isUniversalApk = false } }
    buildFeatures { compose = true }
    compileOptions { sourceCompatibility = JavaVersion.VERSION_17; targetCompatibility = JavaVersion.VERSION_17 }
    packaging { resources.excludes += "/META-INF/{AL2.0,LGPL2.1}" }
    testOptions { unitTests { isIncludeAndroidResources = true; all {
        // Ekran görüntüsü klasörü: ./gradlew … -Pekran=/yol
        providers.gradleProperty("ekran").orNull?.let { d -> it.systemProperty("ekran", d) }
        it.maxParallelForks = 3; it.maxHeapSize = "1500m"
    } } }
}
kotlin { compilerOptions { jvmTarget.set(org.jetbrains.kotlin.gradle.dsl.JvmTarget.JVM_17) } }
dependencies {
    implementation(project(":feature"))
    implementation(platform(libs.compose.bom))
    implementation(libs.activity.compose)

    testImplementation(libs.junit)
    testImplementation(libs.robolectric)
    testImplementation(libs.androidx.junit)
    testImplementation(platform(libs.compose.bom))
    testImplementation(libs.compose.ui.test)
    testImplementation(libs.compose.material3)
    testImplementation(libs.coroutines.test)
    debugImplementation(libs.compose.ui.test.manifest)

    androidTestImplementation(libs.androidx.junit)
    androidTestImplementation(libs.androidx.runner)
    androidTestImplementation(libs.androidx.uiautomator)
}
