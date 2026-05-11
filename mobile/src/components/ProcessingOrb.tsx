import React, { useEffect } from "react";
import { StyleSheet, View } from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
  cancelAnimation,
} from "react-native-reanimated";

import { colors } from "@/theme";

type Props = { size?: number; color?: string };

export function ProcessingOrb({ size = 56, color = colors.accent }: Props) {
  const t = useSharedValue(0);

  useEffect(() => {
    t.value = withRepeat(
      withTiming(1, { duration: 2400, easing: Easing.inOut(Easing.ease) }),
      -1,
      true
    );
    return () => cancelAnimation(t);
  }, [t]);

  const orbStyle = useAnimatedStyle(() => ({
    transform: [{ scale: 1 + t.value * 0.08 }],
  }));
  const haloStyle = useAnimatedStyle(() => ({
    opacity: 0.4 + t.value * 0.4,
    transform: [{ scale: 1 + t.value * 0.3 }],
  }));

  const halo = size + 16;
  return (
    <View style={{ width: halo, height: halo, alignItems: "center", justifyContent: "center" }}>
      <Animated.View
        style={[
          StyleSheet.absoluteFill,
          {
            borderRadius: halo / 2,
            backgroundColor: color,
            opacity: 0.3,
          },
          haloStyle,
        ]}
      />
      <Animated.View
        style={[
          {
            width: size,
            height: size,
            borderRadius: size / 2,
            backgroundColor: color,
            shadowColor: color,
            shadowOpacity: 0.6,
            shadowRadius: size / 2,
            shadowOffset: { width: 0, height: 0 },
          },
          orbStyle,
        ]}
      >
        <View
          style={{
            position: "absolute",
            top: size * 0.18,
            left: size * 0.22,
            width: size * 0.32,
            height: size * 0.32,
            borderRadius: size * 0.16,
            backgroundColor: "rgba(255,255,255,0.8)",
          }}
        />
      </Animated.View>
    </View>
  );
}
