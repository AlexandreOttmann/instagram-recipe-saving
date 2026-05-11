import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { Glass } from "@/components/Glass";
import { MinusIcon, PlusSmIcon } from "@/components/icons";
import { formatScale } from "@/lib/formatQty";
import { colors, fonts, radii, shadows } from "@/theme";

type Props = {
  servings: number;
  baseServings: number;
  onChange: (n: number) => void;
};

export function SizingPill({ servings, baseServings, onChange }: Props) {
  const scale = baseServings > 0 ? servings / baseServings : 1;
  const isScaled = Math.abs(scale - 1) > 0.001;
  const dec = () => onChange(Math.max(1, servings - 1));
  const inc = () => onChange(servings + 1);

  return (
    <View style={[styles.wrap, shadows.pill]}>
      {isScaled && (
        <View style={styles.scale}>
          <Text style={styles.scaleText}>×{formatScale(scale)}</Text>
        </View>
      )}
      <Glass variant="strong" radius={radii.pill} style={styles.pill}>
        <Pressable
          onPress={dec}
          disabled={servings <= 1}
          style={({ pressed }) => [
            styles.btn,
            pressed && servings > 1 && { transform: [{ scale: 0.92 }] },
            servings <= 1 && { opacity: 0.3 },
          ]}
        >
          <MinusIcon size={16} color={colors.ink} />
        </Pressable>
        <View style={styles.readout}>
          <Text style={styles.num}>{servings}</Text>
          <Text style={styles.label}>{servings === 1 ? "personne" : "personnes"}</Text>
        </View>
        <Pressable
          onPress={inc}
          style={({ pressed }) => [styles.btn, pressed && { transform: [{ scale: 0.92 }] }]}
        >
          <PlusSmIcon size={16} color={colors.ink} />
        </Pressable>
      </Glass>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: "center" },
  pill: {
    height: 56,
    minWidth: 240,
    paddingHorizontal: 6,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  btn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "rgba(255,255,255,0.6)",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "rgba(255,255,255,0.6)",
  },
  readout: { flex: 1, alignItems: "center", justifyContent: "center" },
  num: {
    fontFamily: fonts.serif,
    fontSize: 22,
    color: colors.ink,
    letterSpacing: -0.4,
    lineHeight: 24,
  },
  label: {
    fontFamily: fonts.bodySemi,
    fontSize: 10,
    color: colors.ink3,
    letterSpacing: 1,
    textTransform: "uppercase",
    marginTop: 1,
  },
  scale: {
    position: "absolute",
    top: -10,
    backgroundColor: colors.accent,
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 8,
    shadowColor: colors.accent,
    shadowOpacity: 0.45,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    zIndex: 1,
  },
  scaleText: {
    fontFamily: fonts.bodySemi,
    fontSize: 10,
    letterSpacing: 0.6,
    color: "#fff",
  },
});
