pluginManagement {
    repositories { google(); mavenCentral(); gradlePluginPortal() }
}
dependencyResolutionManagement {
    repositoriesMode.set(RepositoriesMode.FAIL_ON_PROJECT_REPOS)
    repositories { google(); mavenCentral() }
}
rootProject.name = "SprechTheater"
// core: saf Kotlin kuralları · providers: haricî servisler · feature: ekranlar (Satzheft'e eklenebilir modül) · app: ince kabuk
include(":core", ":providers", ":feature", ":app")
