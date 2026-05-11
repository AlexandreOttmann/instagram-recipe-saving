import {
  InstrumentSerif_400Regular,
  InstrumentSerif_400Regular_Italic,
} from "@expo-google-fonts/instrument-serif";
import {
  Manrope_500Medium,
  Manrope_600SemiBold,
  Manrope_700Bold,
} from "@expo-google-fonts/manrope";
import { useFonts } from "expo-font";
import { Stack, useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import { StyleSheet, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { useShareIntent } from "expo-share-intent";

import { api, isInstagramUrl } from "@/api";
import { MeshBackdrop } from "@/components/MeshBackdrop";

export default function RootLayout() {
  const router = useRouter();
  const { hasShareIntent, shareIntent, resetShareIntent } = useShareIntent();

  const [fontsLoaded] = useFonts({
    InstrumentSerif_400Regular,
    InstrumentSerif_400Regular_Italic,
    Manrope_500Medium,
    Manrope_600SemiBold,
    Manrope_700Bold,
  });

  useEffect(() => {
    if (!hasShareIntent) return;
    const url = shareIntent?.webUrl ?? shareIntent?.text;
    resetShareIntent();
    if (url && isInstagramUrl(url)) {
      api
        .submit(url)
        .then((recipe) => router.push(`/recipe/${recipe.id}`))
        .catch((err) => console.warn("submit from share failed", err));
    }
  }, [hasShareIntent, shareIntent, resetShareIntent, router]);

  if (!fontsLoaded) return null;

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <View style={StyleSheet.absoluteFill}>
        <MeshBackdrop />
      </View>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: "transparent" },
          animation: "fade",
        }}
      >
        <Stack.Screen name="index" />
        <Stack.Screen name="add" options={{ animation: "slide_from_bottom" }} />
        <Stack.Screen name="recipe/[id]" />
      </Stack>
    </GestureHandlerRootView>
  );
}
