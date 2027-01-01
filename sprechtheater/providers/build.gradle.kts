plugins {
    alias(libs.plugins.kotlin.jvm)
    alias(libs.plugins.kotlin.serialization)
}
kotlin { compilerOptions { jvmTarget.set(org.jetbrains.kotlin.gradle.dsl.JvmTarget.JVM_17) } }
java { sourceCompatibility = JavaVersion.VERSION_17; targetCompatibility = JavaVersion.VERSION_17 }
dependencies {
    api(project(":core"))
    api(libs.coroutines.core)
    implementation(libs.okhttp)
    testImplementation(libs.junit)
    testImplementation(libs.okhttp.mock)
}
tasks.test {
    systemProperty("sprechtheater.root", rootDir.absolutePath)
    inputs.property("canli", providers.environmentVariable("SPRECHTHEATER_CANLI").orElse(""))
    testLogging { events("failed", "skipped") }
}
