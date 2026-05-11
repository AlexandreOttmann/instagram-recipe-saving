import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

import type { Recipe } from "@/api";
import { Glass } from "@/components/Glass";
import { BookmarkIcon, ClockIcon } from "@/components/icons";
import { aspectFor, pickHeight } from "@/lib/cardHeight";
import { colors, fonts, radii } from "@/theme";

type Props = { recipe: Recipe };

export function RecipeCard({ recipe }: Props) {
  const router = useRouter();
  const [saved, setSaved] = useState(recipe.id % 3 === 0);
  const h = pickHeight(recipe.id);
  const aspect = aspectFor(h);
  const total = (recipe.prep_time_min ?? 0) + (recipe.cook_time_min ?? 0);

  return (
    <Pressable
      onPress={() => router.push(`/recipe/${recipe.id}`)}
      style={({ pressed }) => [styles.card, pressed && { transform: [{ scale: 0.98 }] }]}
    >
      <View style={[styles.photoWrap, { aspectRatio: aspect }]}>
        {recipe.thumbnail_url ? (
          <Image source={{ uri: recipe.thumbnail_url }} style={styles.photo} />
        ) : (
          <View style={[styles.photo, { backgroundColor: "#e8d8c4" }]} />
        )}
      </View>

      <Pressable
        onPress={(e) => {
          e.stopPropagation();
          setSaved((s) => !s);
        }}
        style={styles.bookmarkPos}
      >
        <Glass radius={15} style={styles.bookmark}>
          <BookmarkIcon size={15} filled={saved} color={saved ? colors.accent : colors.ink2} />
        </Glass>
      </Pressable>

      <View style={styles.infoPos} pointerEvents="none">
        <Glass radius={14} style={styles.info}>
          <Text style={styles.title} numberOfLines={2}>
            {recipe.title || "Recette en cours…"}
          </Text>
          <View style={styles.meta}>
            <ClockIcon size={11} color={colors.ink3} />
            <Text style={styles.metaTotal}>{total} min</Text>
            <View style={styles.dot} />
            <Text style={styles.metaCreator} numberOfLines={1}>
              @{recipe.creator || "—"}
            </Text>
          </View>
        </Glass>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radii.lg,
    overflow: "hidden",
    marginBottom: 10,
  },
  photoWrap: { width: "100%", backgroundColor: "#e8d8c4" },
  photo: { width: "100%", height: "100%" },
  bookmarkPos: { position: "absolute", top: 8, right: 8 },
  bookmark: {
    width: 30,
    height: 30,
    alignItems: "center",
    justifyContent: "center",
  },
  infoPos: { position: "absolute", left: 8, right: 8, bottom: 8 },
  info: { paddingHorizontal: 12, paddingTop: 10, paddingBottom: 11 },
  title: {
    fontFamily: fonts.serif,
    fontSize: 17,
    lineHeight: 20,
    color: colors.ink,
    letterSpacing: -0.2,
  },
  meta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 4,
  },
  metaTotal: { fontFamily: fonts.bodySemi, fontSize: 11, color: colors.ink2 },
  metaCreator: { fontFamily: fonts.body, fontSize: 11, color: colors.ink3, flexShrink: 1 },
  dot: { width: 2, height: 2, borderRadius: 1, backgroundColor: colors.ink3 },
});
