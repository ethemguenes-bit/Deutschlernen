plugins {
    alias(libs.plugins.kotlin.jvm)
    alias(libs.plugins.kotlin.serialization)
}
kotlin { compilerOptions { jvmTarget.set(org.jetbrains.kotlin.gradle.dsl.JvmTarget.JVM_17) } }
java { sourceCompatibility = JavaVersion.VERSION_17; targetCompatibility = JavaVersion.VERSION_17 }
dependencies {
    api(libs.serialization.json)
    testImplementation(libs.junit)
    // Gerçek ses dosyalarıyla duraksama testi (ModelliTranskripsiyonTest)
    testImplementation(libs.vosk.jvm)
    testImplementation("net.java.dev.jna:jna:${libs.versions.jna.get()}")
}
tasks.test {
    // Girdi sayılmazsa içerik değişince testler yeniden koşmaz, eski sonuç geçerli görünür
    inputs.files(fileTree(rootDir.resolve("feature/src/main/assets")), fileTree(rootDir.resolve("icerik")), fileTree(rootDir.resolve("core/src/main/resources"))).withPathSensitivity(PathSensitivity.RELATIVE)
    // Modelin ve ders dosyalarının yeri: testler gerçek içeriği okur
    systemProperty("sprechtheater.root", rootDir.absolutePath)
    systemProperty("jna.encoding", "UTF-8")
    testLogging { events("failed", "skipped") }
}
