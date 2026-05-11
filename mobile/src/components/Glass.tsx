import { BlurView } from "expo-blur";
import React from "react";
import { StyleSheet, View, ViewProps, ViewStyle } from "react-native";

import { glass, glassStrong } from "@/theme";

type Variant = "subtle" | "strong";

type Props = ViewProps & {
  variant?: Variant;
  radius?: number;
  style?: ViewStyle | ViewStyle[];
  children?: React.ReactNode;
};

export function Glass({ variant = "subtle", radius = 18, style, children, ...rest }: Props) {
  const tokens = variant === "strong" ? glassStrong : glass;
  return (
    <View
      style={[
        { borderRadius: radius, overflow: "hidden", backgroundColor: tokens.bg },
        style as ViewStyle,
      ]}
      {...rest}
    >
      <BlurView
        intensity={tokens.blurIntensity}
        tint={tokens.tint}
        style={StyleSheet.absoluteFill}
      />
      <View
        pointerEvents="none"
        style={[
          StyleSheet.absoluteFill,
          {
            borderRadius: radius,
            borderWidth: StyleSheet.hairlineWidth,
            borderColor: tokens.border,
          },
        ]}
      />
      {children}
    </View>
  );
}
