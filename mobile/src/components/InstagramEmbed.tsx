import React from "react";
import { View } from "react-native";
import { WebView } from "react-native-webview";

import { reelShortcode } from "@/api";

export function InstagramEmbed({ url }: { url: string }) {
  const shortcode = reelShortcode(url);
  if (!shortcode) return null;
  const src = `https://www.instagram.com/p/${shortcode}/embed/captioned`;
  return (
    <View style={{ flex: 1, backgroundColor: "#000" }}>
      <WebView
        source={{ uri: src }}
        scrollEnabled={false}
        allowsInlineMediaPlayback
        mediaPlaybackRequiresUserAction={false}
      />
    </View>
  );
}
