import React, { useEffect } from "react";
import { StyleSheet, View } from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

import { Glass } from "@/components/Glass";
import { InstagramEmbed } from "@/components/InstagramEmbed";
import { radii } from "@/theme";

type Props = { url: string; height?: number };

export function IGPreviewCard({ url, height = 540 }: Props) {
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(12);

  useEffect(() => {
    opacity.value = withTiming(1, { duration: 380, easing: Easing.out(Easing.cubic) });
    translateY.value = withTiming(0, { duration: 380, easing: Easing.out(Easing.cubic) });
  }, [opacity, translateY]);

  const style = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <Animated.View style={[style]}>
      <Glass radius={radii.lg} style={styles.wrap}>
        <View style={{ height, width: "100%" }}>
          <InstagramEmbed url={url} />
        </View>
      </Glass>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrap: { overflow: "hidden" },
});
