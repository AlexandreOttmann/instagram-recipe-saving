import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

import type { Recipe } from "@/api";
import { ProcessingOrb } from "@/components/ProcessingOrb";
import { aspectFor, pickHeight } from "@/lib/cardHeight";
import { colors, fonts, radii } from "@/theme";

export function ProcessingCard({ recipe }: { recipe: Recipe }) {
  const aspect = aspectFor(pickHeight(recipe.id));
  return (
    <View style={[styles.card, { aspectRatio: aspect }]}>
      <LinearGradient
        colors={["#f8e3cd", "#f1c5a8"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      <ProcessingOrb size={48} />
      <View style={{ alignItems: "center", marginTop: 12 }}>
        <Text style={styles.label}>Analyse en cours…</Text>
        {recipe.creator ? (
          <Text style={styles.sub}>@{recipe.creator}</Text>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "100%",
    borderRadius: radii.lg,
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
    padding: 18,
    marginBottom: 10,
  },
  label: {
    fontFamily: fonts.body,
    fontSize: 12,
    color: colors.ink2,
    letterSpacing: 0.2,
    textAlign: "center",
  },
  sub: {
    fontFamily: fonts.body,
    fontSize: 11,
    color: colors.ink3,
    marginTop: 2,
  },
});
