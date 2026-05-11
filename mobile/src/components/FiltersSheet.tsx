import React, { useEffect } from "react";
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

import { Glass } from "@/components/Glass";
import { colors, fonts, radii } from "@/theme";

export type FilterGroup = { label: string; options: string[] };

export const FILTER_GROUPS: FilterGroup[] = [
  { label: "Type de plat", options: ["Entrée", "Plat", "Dessert", "Apéro", "Boisson"] },
  { label: "Régime", options: ["Végétarien", "Végan", "Sans gluten", "Sans lactose"] },
  {
    label: "Cuisine",
    options: ["Française", "Italienne", "Asiatique", "Indienne", "Méditerranée"],
  },
  { label: "Temps total", options: ["< 15 min", "< 30 min", "< 60 min", "1h+"] },
  { label: "Saison", options: ["Printemps", "Été", "Automne", "Hiver"] },
];

type Props = {
  open: boolean;
  onClose: () => void;
  selected: Record<string, string[]>;
  onChange: (next: Record<string, string[]>) => void;
  resultCount: number;
};

export function FiltersSheet({ open, onClose, selected, onChange, resultCount }: Props) {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withTiming(open ? 1 : 0, {
      duration: 280,
      easing: Easing.out(Easing.cubic),
    });
  }, [open, progress]);

  const overlayStyle = useAnimatedStyle(() => ({ opacity: progress.value }));
  const sheetStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: (1 - progress.value) * 600 }],
  }));

  const toggle = (group: string, opt: string) => {
    const cur = selected[group] || [];
    const next = cur.includes(opt) ? cur.filter((x) => x !== opt) : [...cur, opt];
    onChange({ ...selected, [group]: next });
  };

  return (
    <Modal visible={open} transparent animationType="none" onRequestClose={onClose}>
      <View style={StyleSheet.absoluteFill}>
        <Animated.View style={[StyleSheet.absoluteFill, styles.overlay, overlayStyle]}>
          <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
        </Animated.View>

        <Animated.View style={[styles.sheetWrap, sheetStyle]}>
          <Glass variant="strong" radius={radii.pill}>
            <View style={styles.sheet}>
              <View style={styles.grip} />
              <Text style={styles.title}>
                Filtres <Text style={styles.titleItalic}>avancés</Text>
              </Text>
              <ScrollView style={{ maxHeight: 400 }} showsVerticalScrollIndicator={false}>
                {FILTER_GROUPS.map((g) => (
                  <View key={g.label} style={styles.group}>
                    <Text style={styles.label}>{g.label}</Text>
                    <View style={styles.chips}>
                      {g.options.map((o) => {
                        const on = (selected[g.label] || []).includes(o);
                        return (
                          <Pressable key={o} onPress={() => toggle(g.label, o)}>
                            <View style={[styles.chip, on && styles.chipOn]}>
                              <Text style={[styles.chipText, on && styles.chipTextOn]}>{o}</Text>
                            </View>
                          </Pressable>
                        );
                      })}
                    </View>
                  </View>
                ))}
              </ScrollView>
              <View style={styles.foot}>
                <Pressable style={[styles.btn, styles.btnSecondary]} onPress={() => onChange({})}>
                  <Text style={styles.btnTextSecondary}>Réinitialiser</Text>
                </Pressable>
                <Pressable style={[styles.btn, styles.btnPrimary]} onPress={onClose}>
                  <Text style={styles.btnTextPrimary}>Voir {resultCount} recettes</Text>
                </Pressable>
              </View>
            </View>
          </Glass>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { backgroundColor: "rgba(26,22,18,0.35)" },
  sheetWrap: { position: "absolute", left: 0, right: 0, bottom: 0 },
  sheet: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 40 },
  grip: {
    alignSelf: "center",
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: "rgba(26,22,18,0.18)",
    marginBottom: 14,
  },
  title: {
    fontFamily: fonts.serif,
    fontSize: 24,
    color: colors.ink,
    marginBottom: 14,
  },
  titleItalic: { fontFamily: fonts.serifItalic },
  group: { marginBottom: 18 },
  label: {
    fontFamily: fonts.bodySemi,
    fontSize: 11,
    color: colors.ink3,
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 8,
  },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: 6 },
  chip: {
    height: 32,
    paddingHorizontal: 12,
    borderRadius: 16,
    backgroundColor: "rgba(26,22,18,0.05)",
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "transparent",
    alignItems: "center",
    justifyContent: "center",
  },
  chipOn: {
    backgroundColor: colors.accentSoft,
    borderColor: colors.accent,
  },
  chipText: { fontFamily: fonts.body, fontSize: 13, color: colors.ink },
  chipTextOn: { fontFamily: fonts.bodySemi, color: colors.accent },
  foot: { flexDirection: "row", gap: 10, marginTop: 8 },
  btn: { flex: 1, height: 50, borderRadius: 25, alignItems: "center", justifyContent: "center" },
  btnPrimary: { backgroundColor: colors.ink },
  btnSecondary: { backgroundColor: "rgba(26,22,18,0.06)" },
  btnTextPrimary: { fontFamily: fonts.bodySemi, fontSize: 14, color: "#fff" },
  btnTextSecondary: { fontFamily: fonts.bodySemi, fontSize: 14, color: colors.ink },
});
