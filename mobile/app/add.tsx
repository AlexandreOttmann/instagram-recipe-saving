import * as Clipboard from "expo-clipboard";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { api, isInstagramUrl } from "@/api";
import { Glass } from "@/components/Glass";
import { IGPreviewCard } from "@/components/IGPreviewCard";
import { ProcessingOrb } from "@/components/ProcessingOrb";
import { BackIcon, ClipIcon, SparkleIcon } from "@/components/icons";
import { colors, fonts, radii, shadows } from "@/theme";

export default function AddScreen() {
  const router = useRouter();
  const [url, setUrl] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [clipUrl, setClipUrl] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const text = await Clipboard.getStringAsync();
        if (text && isInstagramUrl(text.trim())) {
          setClipUrl(text.trim());
        }
      } catch (e) {
        console.warn("clipboard read failed", e);
      }
    })();
  }, []);

  const useClip = () => {
    if (clipUrl) {
      setUrl(clipUrl);
      setClipUrl(null);
    }
  };

  const previewVisible = isInstagramUrl(url.trim());

  async function submit() {
    const trimmed = url.trim();
    if (!isInstagramUrl(trimmed)) {
      Alert.alert("Lien invalide", "Colle un lien Instagram (Reel ou post).");
      return;
    }
    setSubmitting(true);
    try {
      const recipe = await api.submit(trimmed);
      router.replace(`/recipe/${recipe.id}`);
    } catch (e) {
      Alert.alert("Erreur", String(e));
      setSubmitting(false);
    }
  }

  const showClip = !!clipUrl && !url;

  return (
    <SafeAreaView style={{ flex: 1 }} edges={["top", "bottom"]}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Pressable onPress={() => router.back()}>
            <Glass radius={20} style={styles.back}>
              <BackIcon size={18} color={colors.ink} />
            </Glass>
          </Pressable>

          <View style={{ marginTop: 14 }}>
            <Text style={styles.title}>
              Coller un <Text style={styles.titleItalic}>Reel</Text>
            </Text>
            <Text style={styles.title}>on s'occupe du reste.</Text>
            <Text style={styles.sub}>
              L'IA regarde la vidéo et lit la légende pour extraire la recette en français
              avec des unités métriques.
            </Text>
          </View>

          <Glass variant="strong" radius={radii.md} style={styles.urlField}>
            <Text style={styles.urlLabel}>LIEN INSTAGRAM</Text>
            <TextInput
              value={url}
              onChangeText={setUrl}
              placeholder="instagram.com/reel/…"
              placeholderTextColor={colors.ink3}
              style={styles.urlInput}
              autoCapitalize="none"
              autoCorrect={false}
              spellCheck={false}
              keyboardType="url"
              editable={!submitting}
            />
          </Glass>

          {showClip && (
            <Pressable onPress={useClip}>
              <Glass radius={radii.md} style={styles.clip}>
                <View style={styles.clipIcon}>
                  <ClipIcon size={16} color={colors.accent} />
                </View>
                <View style={styles.clipText}>
                  <Text style={styles.clipBold}>Lien détecté dans le presse-papiers</Text>
                  <Text style={styles.clipUrl} numberOfLines={1}>
                    {clipUrl?.replace(/^https?:\/\/(www\.)?/, "").slice(0, 38) + "…"}
                  </Text>
                </View>
                <Text style={styles.clipCta}>Coller</Text>
              </Glass>
            </Pressable>
          )}

          {previewVisible && <IGPreviewCard url={url.trim()} />}
        </ScrollView>

        <View style={styles.footer}>
          <Pressable
            onPress={submit}
            disabled={!previewVisible || submitting}
            style={({ pressed }) => [
              styles.cta,
              shadows.fab,
              (!previewVisible || submitting) && { opacity: 0.4 },
              pressed && previewVisible && !submitting && { transform: [{ scale: 0.98 }] },
            ]}
          >
            {submitting ? (
              <>
                <ProcessingOrb size={16} />
                <Text style={styles.ctaText}>Envoi…</Text>
              </>
            ) : (
              <>
                <SparkleIcon size={14} color="#fff" />
                <Text style={styles.ctaText}>Extraire la recette</Text>
              </>
            )}
          </Pressable>
          <Text style={styles.ctaHint}>
            ≈ 20 à 60 secondes · l'extraction tourne en arrière-plan
          </Text>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  scroll: { padding: 20, paddingBottom: 40, gap: 20 },
  back: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontFamily: fonts.serif,
    fontSize: 32,
    color: colors.ink,
    letterSpacing: -0.6,
    lineHeight: 34,
  },
  titleItalic: { fontFamily: fonts.serifItalic, color: colors.accent },
  sub: {
    fontFamily: fonts.body,
    fontSize: 13,
    color: colors.ink2,
    lineHeight: 19,
    maxWidth: 320,
    marginTop: 10,
  },
  urlField: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    minHeight: 64,
    gap: 6,
  },
  urlLabel: {
    fontFamily: fonts.bodySemi,
    fontSize: 11,
    color: colors.ink3,
    letterSpacing: 1,
  },
  urlInput: {
    fontFamily: fonts.mono,
    fontSize: 15,
    color: colors.ink,
    padding: 0,
  },
  clip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    padding: 12,
  },
  clipIcon: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: colors.accentSoft,
    alignItems: "center",
    justifyContent: "center",
  },
  clipText: { flex: 1 },
  clipBold: { fontFamily: fonts.bodySemi, fontSize: 13, color: colors.ink },
  clipUrl: { fontFamily: fonts.mono, fontSize: 11, color: colors.ink3, marginTop: 2 },
  clipCta: { fontFamily: fonts.bodySemi, fontSize: 12, color: colors.accent },
  footer: { paddingHorizontal: 20, paddingBottom: 20, gap: 6 },
  cta: {
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.ink,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  ctaText: { fontFamily: fonts.bodySemi, fontSize: 16, color: "#fff", letterSpacing: -0.2 },
  ctaHint: { fontFamily: fonts.body, fontSize: 11, color: colors.ink3, textAlign: "center" },
});
