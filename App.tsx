import React from "react";
import { StyleSheet } from "react-native";
import { WebView } from "react-native-webview";

const WEBVIEW_URL = "https://web.max.ru";
const USER_AGENT =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 YaBrowser/25.10.0.2525 Yowser/2.5 Safari/537.36";

export default function App() {
  return (
    <WebView
      source={{ uri: WEBVIEW_URL }}
      style={styles.webview}
      startInLoadingState={true}
      allowsBackForwardNavigationGestures={true}
      userAgent={USER_AGENT}
    />
  );
}

const styles = StyleSheet.create({
  webview: {
    flex: 1,
  },
});
