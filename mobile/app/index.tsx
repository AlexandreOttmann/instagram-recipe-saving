import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useMemo, useState } from "react";
import {
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { api, Recipe } from "@/api";
import { FiltersSheet } from "@/components/FiltersSheet";
import { Glass } from "@/components/Glass";
import { MasonryGrid } from "@/components/MasonryGrid";
import { ProcessingCard } from "@/components/ProcessingCard";
import { ProcessingOrb } from "@/components/ProcessingOrb";
import { RecipeCard } from "@/components/RecipeCard";
import { FilterIcon, PlusIcon, SearchIcon, SparkleIcon } from "@/components/icons";
import { aspectFor, greeting, pickHeight } from "@/lib/cardHeight";
import { colors, fonts, radii, shadows } from "@/theme";

const QUICK_FILTERS = ["Tous", "Rapide", "Végétarien", "Dessert", "Italien"];

export default function ListScreen() {
  const router = useRouter();
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [query, setQuery] = useState("");
  const [activeQuick, setActiveQuick] = useState("Tous");
  const [sheetOpen, setSheetOpen] = useState(false);
  const [activeFilters, setActiveFilters] = useState<Record<string, string[]>>({});

  const load = useCallback(async () => {
    try {
      const data = await api.list();
      setRecipes(data);
    } catch (e) {
      console.warn("list failed", e);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load])
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return recipes;
    return recipes.filter((r) => {
      if (r.title.toLowerCase().includes(q)) return true;
      if (r.creator.toLowerCase().includes(q)) return true;
      return r.ingredients.some((i) => i.name.toLowerCase().includes(q));
    });
  }, [recipes, query]);

  const ready = filtered.filter((r) => r.status === "ready");
  const filterCount = Object.values(activeFilters).reduce((a, b) => a + b.length, 0);

  return (
    <SafeAreaView style={{ flex: 1 }} edges={["top"]}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => {
              setRefreshing(true);
              load();
            }}
            tintColor={colors.ink3}
          />
        }
      >
        <View style={styles.header}>
          <Text style={styles.greet}>{greeting()},</Text>
          <Text style={styles.greetItalic}>qu'est-ce qu'on cuisine&nbsp;?</Text>
          <Text style={styles.sub}>{ready.length} recettes dans ton carnet</Text>
        </View>

        <View style={styles.searchWrap}>
          <Glass radius={22} style={styles.search}>
            <SearchIcon size={18} color={colors.ink3} />
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Rechercher une recette, un ingrédient…"
              placeholderTextColor={colors.ink3}
              style={styles.searchInput}
              autoCapitalize="none"
              autoCorrect={false}
            />
          </Glass>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsRow}
        >
          {QUICK_FILTERS.map((f) => {
            const on = activeQuick === f;
            return (
              <Pressable key={f} onPress={() => setActiveQuick(f)}>
                {on ? (
                  <View style={[styles.chip, styles.chipOn, shadows.fab]}>
                    {f === "Tous" && <SparkleIcon size={11} color="#fff" />}
                    <Text style={styles.chipTextOn}>{f}</Text>
                  </View>
                ) : (
                  <Glass radius={16} style={styles.chip}>
                    {f === "Tous" && <SparkleIcon size={11} color={colors.ink} />}
                    <Text style={styles.chipText}>{f}</Text>
                  </Glass>
                )}
              </Pressable>
            );
          })}
          <Pressable onPress={() => setSheetOpen(true)}>
            <Glass radius={16} style={[styles.chip, { paddingHorizontal: 12 }]}>
              <FilterIcon size={13} color={colors.ink} />
              <Text style={styles.chipText}>
                Filtres{filterCount > 0 ? ` · ${filterCount}` : ""}
              </Text>
            </Glass>
          </Pressable>
        </ScrollView>

        <View style={styles.gridWrap}>
          {loading ? (
            <View style={styles.empty}>
              <ProcessingOrb size={36} />
            </View>
          ) : filtered.length === 0 ? (
            <View style={styles.empty}>
              <ProcessingOrb size={36} />
              <Text style={styles.emptyTitle}>Aucune recette pour l'instant</Text>
              <Text style={styles.emptyText}>
                Appuie sur le bouton « + » pour coller un lien Instagram.
              </Text>
            </View>
          ) : (
            <MasonryGrid
              data={filtered}
              keyExtractor={(r) => String(r.id)}
              estimatedAspect={(r) => aspectFor(pickHeight(r.id))}
              renderItem={(r) =>
                r.status === "processing" || r.status === "pending" ? (
                  <ProcessingCard recipe={r} />
                ) : (
                  <RecipeCard recipe={r} />
                )
              }
            />
          )}
        </View>
      </ScrollView>

      <Pressable
        onPress={() => router.push("/add")}
        style={({ pressed }) => [
          styles.fab,
          shadows.fab,
          pressed && { transform: [{ scale: 0.94 }] },
        ]}
      >
        <PlusIcon size={26} color="#fff" />
      </Pressable>

      <FiltersSheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        selected={activeFilters}
        onChange={setActiveFilters}
        resultCount={ready.length}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: { paddingHorizontal: 20, paddingTop: 12 },
  greet: {
    fontFamily: fonts.serif,
    fontSize: 38,
    color: colors.ink,
    letterSpacing: -0.6,
    lineHeight: 40,
  },
  greetItalic: {
    fontFamily: fonts.serifItalic,
    fontSize: 38,
    color: colors.accent,
    letterSpacing: -0.6,
    lineHeight: 40,
  },
  sub: {
    fontFamily: fonts.body,
    fontSize: 13,
    color: colors.ink3,
    marginTop: 6,
    letterSpacing: 0.2,
  },
  searchWrap: { paddingHorizontal: 16, marginTop: 18, marginBottom: 12 },
  search: {
    height: 44,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  searchInput: {
    flex: 1,
    fontFamily: fonts.body,
    fontSize: 15,
    color: colors.ink,
    padding: 0,
  },
  chipsRow: { paddingHorizontal: 16, paddingBottom: 14, gap: 8 },
  chip: {
    height: 32,
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    borderRadius: 16,
  },
  chipOn: { backgroundColor: colors.ink },
  chipText: { fontFamily: fonts.bodySemi, fontSize: 13, color: colors.ink },
  chipTextOn: { fontFamily: fonts.bodySemi, fontSize: 13, color: "#fff" },
  gridWrap: { paddingHorizontal: 16, paddingTop: 4 },
  empty: { alignItems: "center", paddingVertical: 60, gap: 10 },
  emptyTitle: { fontFamily: fonts.serif, fontSize: 20, color: colors.ink, marginTop: 8 },
  emptyText: {
    fontFamily: fonts.body,
    fontSize: 13,
    color: colors.ink3,
    textAlign: "center",
    maxWidth: 240,
    lineHeight: 18,
  },
  fab: {
    position: "absolute",
    right: 20,
    bottom: 28,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.ink,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "rgba(255,255,255,0.12)",
  },
});
