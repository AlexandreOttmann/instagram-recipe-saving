import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  Alert,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { api, Recipe } from "@/api";
import { Glass } from "@/components/Glass";
import { ProcessingOrb } from "@/components/ProcessingOrb";
import { SizingPill } from "@/components/SizingPill";
import {
  BackIcon,
  BookmarkIcon,
  InstagramIcon,
  MoreIcon,
  ShareIcon,
} from "@/components/icons";
import { formatQty } from "@/lib/formatQty";
import { colors, fonts, radii, shadows } from "@/theme";

const POLL_MS = 3000;
const HERO_HEIGHT = 380;

export default function DetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const recipeId = Number(id);
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [servings, setServings] = useState<number>(4);
  const [saved, setSaved] = useState(true);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const tick = useCallback(async () => {
    try {
      const r = await api.get(recipeId);
      setRecipe(r);
      setServings((cur) => (cur && r.servings === null ? cur : r.servings ?? cur ?? 4));
      if (r.status === "pending" || r.status === "processing") {
        timerRef.current = setTimeout(tick, POLL_MS);
      }
    } catch (e) {
      console.warn("get failed", e);
      timerRef.current = setTimeout(tick, POLL_MS * 2);
    }
  }, [recipeId]);

  useEffect(() => {
    tick();
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [tick]);

  async function retry() {
    try {
      const r = await api.retry(recipeId);
      setRecipe(r);
      if (timerRef.current) clearTimeout(timerRef.current);
      tick();
    } catch (e) {
      Alert.alert("Erreur", String(e));
    }
  }

  if (!recipe) {
    return (
      <SafeAreaView style={styles.center}>
        <ProcessingOrb size={48} />
      </SafeAreaView>
    );
  }

  // Top bar (shared)
  const topBar = (
    <SafeAreaView edges={["top"]} style={styles.topBarSafe} pointerEvents="box-none">
      <View style={styles.topBar} pointerEvents="box-none">
        <Pressable onPress={() => router.back()}>
          <Glass radius={20} style={styles.tBtn}>
            <BackIcon size={18} color={colors.ink} />
          </Glass>
        </Pressable>
        {recipe.status === "ready" && (
          <View style={styles.tActions}>
            <Pressable onPress={() => setSaved((s) => !s)}>
              <Glass radius={20} style={styles.tBtn}>
                <BookmarkIcon
                  size={16}
                  filled={saved}
                  color={saved ? colors.accent : colors.ink}
                />
              </Glass>
            </Pressable>
            <Pressable onPress={() => {}}>
              <Glass radius={20} style={styles.tBtn}>
                <ShareIcon size={16} color={colors.ink} />
              </Glass>
            </Pressable>
            <Pressable onPress={() => {}}>
              <Glass radius={20} style={styles.tBtn}>
                <MoreIcon size={18} color={colors.ink} />
              </Glass>
            </Pressable>
          </View>
        )}
      </View>
    </SafeAreaView>
  );

  // Processing / pending
  if (recipe.status === "pending" || recipe.status === "processing") {
    return (
      <View style={{ flex: 1 }}>
        {topBar}
        <View style={styles.processingFull}>
          <ProcessingOrb size={96} />
          <Text style={styles.processingTitle}>
            L'IA regarde{"\n"}
            <Text style={styles.processingTitleItalic}>le Reel…</Text>
          </Text>
          <Text style={styles.processingSub}>
            Téléchargement de la vidéo · Transcription · Extraction des ingrédients et des étapes
            en français.
          </Text>
          {recipe.creator ? (
            <Glass radius={radii.md} style={styles.processingCreator}>
              <View style={styles.creatorAv} />
              <View>
                <Text style={styles.creatorName}>@{recipe.creator}</Text>
                <Text style={styles.creatorMeta}>
                  {recipe.status === "pending" ? "En attente…" : "Reel en cours d'analyse"}
                </Text>
              </View>
            </Glass>
          ) : null}
        </View>
      </View>
    );
  }

  // Failed
  if (recipe.status === "failed") {
    return (
      <View style={{ flex: 1 }}>
        {topBar}
        <View style={styles.failedWrap}>
          <Glass radius={radii.lg} style={styles.failedCard}>
            <Text style={styles.failedTitle}>Extraction échouée</Text>
            <Text style={styles.failedError}>{recipe.error || "Erreur inconnue"}</Text>
            <Pressable onPress={retry} style={styles.retryBtn}>
              <Text style={styles.retryText}>Réessayer</Text>
            </Pressable>
          </Glass>
        </View>
      </View>
    );
  }

  // Ready
  const baseServings = recipe.servings ?? 4;
  const scale = baseServings > 0 ? servings / baseServings : 1;
  const isScaled = Math.abs(scale - 1) > 0.001;
  const total = (recipe.prep_time_min ?? 0) + (recipe.cook_time_min ?? 0);

  return (
    <View style={{ flex: 1 }}>
      <View style={styles.heroWrap}>
        {recipe.thumbnail_url ? (
          <Image source={{ uri: recipe.thumbnail_url }} style={styles.hero} />
        ) : (
          <View style={[styles.hero, { backgroundColor: "#e8d8c4" }]} />
        )}
        <LinearGradient
          colors={[
            "rgba(0,0,0,0.25)",
            "rgba(0,0,0,0)",
            "rgba(253,249,243,0.4)",
            colors.cream,
          ]}
          locations={[0, 0.3, 0.7, 1]}
          style={StyleSheet.absoluteFill}
        />
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 140 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.heroSpacer} />
        <View style={styles.card}>
          <View style={styles.sourcePill}>
            <InstagramIcon size={11} color={colors.accent} />
            <Text style={styles.sourceText}>Reel · @{recipe.creator}</Text>
          </View>

          <Text style={styles.title}>{recipe.title}</Text>

          <View style={styles.metaRow}>
            {recipe.prep_time_min != null && recipe.prep_time_min > 0 && (
              <MetaPill label="Préparation" value={recipe.prep_time_min} />
            )}
            {recipe.cook_time_min != null && recipe.cook_time_min > 0 && (
              <MetaPill label="Cuisson" value={recipe.cook_time_min} />
            )}
            {total > 0 && <MetaPill label="Total" value={total} />}
          </View>

          {recipe.tags.length > 0 && (
            <View style={styles.tagsRow}>
              {recipe.tags.map((t) => (
                <View key={t} style={styles.tag}>
                  <Text style={styles.tagText}>#{t}</Text>
                </View>
              ))}
            </View>
          )}

          <View style={styles.section}>
            <View style={styles.sectionHead}>
              <Text style={styles.sectionTitle}>Ingrédients</Text>
              <Text style={styles.sectionCount}>
                {recipe.ingredients.length} éléments
              </Text>
            </View>
            <View>
              {recipe.ingredients.map((ing, i) => (
                <View
                  key={i}
                  style={[
                    styles.ing,
                    i === recipe.ingredients.length - 1 && { borderBottomWidth: 0 },
                  ]}
                >
                  <Text
                    style={[styles.ingQty, { color: isScaled ? colors.accent : colors.ink }]}
                  >
                    {[formatQty(ing.quantity, scale), ing.unit].filter(Boolean).join(" ")}
                  </Text>
                  <Text style={styles.ingName}>
                    {ing.name}
                    {ing.note ? <Text style={styles.ingNote}> · {ing.note}</Text> : null}
                  </Text>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.section}>
            <View style={styles.sectionHead}>
              <Text style={styles.sectionTitle}>Étapes</Text>
              <Text style={styles.sectionCount}>{recipe.steps.length} étapes</Text>
            </View>
            <View style={{ gap: 14 }}>
              {recipe.steps.map((s, i) => (
                <View key={i} style={styles.step}>
                  <View style={styles.stepNum}>
                    <Text style={styles.stepNumText}>{i + 1}</Text>
                  </View>
                  <Text style={styles.stepText}>{s}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>

      <SafeAreaView edges={["bottom"]} style={styles.pillSafe} pointerEvents="box-none">
        <View style={styles.pillWrap} pointerEvents="box-none">
          <SizingPill
            servings={servings}
            baseServings={baseServings}
            onChange={setServings}
          />
        </View>
      </SafeAreaView>

      {topBar}
    </View>
  );
}

function MetaPill({ label, value }: { label: string; value: number }) {
  return (
    <Glass radius={radii.md} style={styles.meta}>
      <Text style={styles.metaLabel}>{label.toUpperCase()}</Text>
      <Text style={styles.metaValue}>
        {value}
        <Text style={styles.metaValueUnit}> min</Text>
      </Text>
    </Glass>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: "center", justifyContent: "center" },
  topBarSafe: { position: "absolute", top: 0, left: 0, right: 0, zIndex: 10 },
  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  tBtn: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  tActions: { flexDirection: "row", gap: 8 },
  heroWrap: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: HERO_HEIGHT,
    zIndex: 0,
  },
  hero: { width: "100%", height: "100%" },
  heroSpacer: { height: 280 },
  card: {
    backgroundColor: colors.cream,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 100,
    marginTop: -8,
    ...shadows.card,
  },
  sourcePill: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: colors.accentSoft2,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
    marginBottom: 8,
  },
  sourceText: { fontFamily: fonts.bodySemi, fontSize: 12, color: colors.accent },
  title: {
    fontFamily: fonts.serif,
    fontSize: 32,
    color: colors.ink,
    letterSpacing: -0.6,
    lineHeight: 34,
  },
  metaRow: { flexDirection: "row", gap: 8, marginTop: 16, flexWrap: "wrap" },
  meta: {
    flex: 1,
    minWidth: 0,
    height: 56,
    paddingHorizontal: 14,
    justifyContent: "center",
  },
  metaLabel: {
    fontFamily: fonts.bodySemi,
    fontSize: 10,
    color: colors.ink3,
    letterSpacing: 1,
  },
  metaValue: { fontFamily: fonts.serif, fontSize: 22, color: colors.ink, marginTop: 2 },
  metaValueUnit: { fontFamily: fonts.body, fontSize: 13, color: colors.ink3 },
  tagsRow: { flexDirection: "row", flexWrap: "wrap", gap: 6, marginTop: 14 },
  tag: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
    backgroundColor: "rgba(26,22,18,0.06)",
  },
  tagText: { fontFamily: fonts.bodySemi, fontSize: 11, color: colors.ink2 },
  section: { marginTop: 28 },
  sectionHead: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
    marginBottom: 14,
  },
  sectionTitle: {
    fontFamily: fonts.serifItalic,
    fontSize: 24,
    color: colors.ink,
    letterSpacing: -0.4,
  },
  sectionCount: { fontFamily: fonts.body, fontSize: 12, color: colors.ink3 },
  ing: {
    flexDirection: "row",
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.line,
    gap: 14,
  },
  ingQty: {
    fontFamily: fonts.serif,
    fontSize: 18,
    minWidth: 78,
    letterSpacing: -0.2,
  },
  ingName: { flex: 1, fontFamily: fonts.body, fontSize: 15, color: colors.ink, lineHeight: 20 },
  ingNote: { color: colors.ink3, fontSize: 12 },
  step: { flexDirection: "row", gap: 14 },
  stepNum: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: colors.cream,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.line,
    alignItems: "center",
    justifyContent: "center",
  },
  stepNumText: {
    fontFamily: fonts.serif,
    fontSize: 16,
    color: colors.ink,
    lineHeight: 18,
  },
  stepText: {
    flex: 1,
    fontFamily: fonts.body,
    fontSize: 15,
    color: colors.ink2,
    lineHeight: 22,
    paddingTop: 4,
  },
  pillSafe: { position: "absolute", left: 0, right: 0, bottom: 0, zIndex: 20 },
  pillWrap: { alignItems: "center", paddingBottom: 16 },
  processingFull: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 32,
    gap: 24,
  },
  processingTitle: {
    fontFamily: fonts.serif,
    fontSize: 24,
    color: colors.ink,
    textAlign: "center",
    letterSpacing: -0.4,
    lineHeight: 28,
  },
  processingTitleItalic: { fontFamily: fonts.serifItalic, color: colors.accent },
  processingSub: {
    fontFamily: fonts.body,
    fontSize: 13,
    color: colors.ink3,
    textAlign: "center",
    maxWidth: 260,
    lineHeight: 18,
    marginTop: -16,
  },
  processingCreator: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 18,
    paddingVertical: 14,
    marginTop: 8,
  },
  creatorAv: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: colors.accent,
  },
  creatorName: { fontFamily: fonts.bodySemi, fontSize: 13, color: colors.ink },
  creatorMeta: { fontFamily: fonts.body, fontSize: 11, color: colors.ink3, marginTop: 1 },
  failedWrap: { flex: 1, alignItems: "center", justifyContent: "center", padding: 24 },
  failedCard: { padding: 20, gap: 12, alignItems: "stretch" },
  failedTitle: { fontFamily: fonts.serif, fontSize: 22, color: colors.ink },
  failedError: { fontFamily: fonts.body, fontSize: 13, color: colors.ink2 },
  retryBtn: {
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.accent,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 4,
  },
  retryText: { fontFamily: fonts.bodySemi, fontSize: 14, color: "#fff" },
});
