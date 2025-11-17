import type { ExpoConfig } from "@expo/config-types";

const buildNumber = "6449";
const version = "25.16.0";
const bundleId = "ru.oneme.app";

module.exports = {
  name: "MAX",
  slug: "max-messenger-webview",
  version: version,
  orientation: "portrait",
  icon: "./assets/images/icon.png",
  scheme: "max",
  newArchEnabled: true,
  android: {
    versionCode: Number(buildNumber),
    package: bundleId,
    edgeToEdgeEnabled: true,
    predictiveBackGestureEnabled: false,
  },
  ios: {
    bundleIdentifier: bundleId,
    buildNumber: buildNumber,
    version: version,
  },
  plugins: [
    [
      "expo-build-properties",
      {
        android: {
          enableProguardInReleaseBuilds: true,
          enableShrinkResourcesInReleaseBuilds: true,
          useLegacyPackaging: true,
          extractNativeLibs: true,
          packagingOptions: {
            exclude: [
              "**/libgifimage.so",
              "**/libimagepipeline.so",
              "**/libnative-imagetranscoder.so",
              "**/libstatic-webp.so",
              "**/libnative-filters.so",
            ],
          },
        },
      },
    ],
  ],
  experiments: {
    reactCompiler: true,
  },
} as ExpoConfig;
