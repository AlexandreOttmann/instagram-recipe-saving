import React from "react";
import { StyleSheet, View, useWindowDimensions } from "react-native";
import Svg, { Defs, Rect, RadialGradient, Stop } from "react-native-svg";

import { colors } from "@/theme";

export function MeshBackdrop() {
  const { width, height } = useWindowDimensions();
  return (
    <View style={[StyleSheet.absoluteFill, { backgroundColor: colors.meshBase }]} pointerEvents="none">
      <Svg width={width} height={height} style={StyleSheet.absoluteFill}>
        <Defs>
          <RadialGradient id="g1" cx="18%" cy="12%" r="55%">
            <Stop offset="0%" stopColor="#ffd1a8" stopOpacity={0.95} />
            <Stop offset="100%" stopColor="#ffd1a8" stopOpacity={0} />
          </RadialGradient>
          <RadialGradient id="g2" cx="82%" cy="28%" r="60%">
            <Stop offset="0%" stopColor="#ffb89d" stopOpacity={0.85} />
            <Stop offset="100%" stopColor="#ffb89d" stopOpacity={0} />
          </RadialGradient>
          <RadialGradient id="g3" cx="30%" cy="75%" r="65%">
            <Stop offset="0%" stopColor="#ffe2b0" stopOpacity={0.9} />
            <Stop offset="100%" stopColor="#ffe2b0" stopOpacity={0} />
          </RadialGradient>
          <RadialGradient id="g4" cx="75%" cy="92%" r="60%">
            <Stop offset="0%" stopColor="#ff9b86" stopOpacity={0.7} />
            <Stop offset="100%" stopColor="#ff9b86" stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Rect width={width} height={height} fill="url(#g1)" />
        <Rect width={width} height={height} fill="url(#g2)" />
        <Rect width={width} height={height} fill="url(#g3)" />
        <Rect width={width} height={height} fill="url(#g4)" />
      </Svg>
    </View>
  );
}
