export const colors = {
  accent: "#f08562",
  accentSoft: "rgba(241,131,98,0.15)",
  accentSoft2: "rgba(241,131,98,0.10)",
  ink: "#1a1612",
  ink2: "#4a4138",
  ink3: "#8a7e72",
  cream: "#fdf9f3",
  meshBase: "#fdf2e4",
  line: "rgba(26,22,18,0.08)",
  white: "#ffffff",
};

export const glass = {
  blurIntensity: 30,
  tint: "light" as const,
  bg: "rgba(255,255,255,0.62)",
  border: "rgba(255,255,255,0.4)",
};

export const glassStrong = {
  blurIntensity: 60,
  tint: "light" as const,
  bg: "rgba(255,255,255,0.78)",
  border: "rgba(255,255,255,0.7)",
};

export const fonts = {
  serif: "InstrumentSerif_400Regular",
  serifItalic: "InstrumentSerif_400Regular_Italic",
  body: "Manrope_500Medium",
  bodySemi: "Manrope_600SemiBold",
  bodyBold: "Manrope_700Bold",
  mono: "Menlo",
};

export const radii = {
  sm: 10,
  md: 14,
  lg: 18,
  xl: 22,
  pill: 28,
};

export const shadows = {
  card: {
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  fab: {
    shadowColor: "#000",
    shadowOpacity: 0.32,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 8 },
    elevation: 6,
  },
  pill: {
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },
};
