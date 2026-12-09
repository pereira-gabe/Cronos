import AsyncStorage from "@react-native-async-storage/async-storage";
import { useColorScheme } from "nativewind";
import { useCallback } from "react";

export type Scheme = "light" | "dark";

const STORAGE_KEY = "cronos-theme";

// keep in sync with globals.css
export const palette = {
  light: {
    bg: "#F4F2EC",
    surface: "#FFFFFF",
    ink: "#232426",
    muted: "#8E8E93",
    line: "#E5E5EA",
    accent: "#fd6e4c",
  },
  dark: {
    bg: "#121418",
    surface: "#1C1C1E",
    ink: "#e8e6e0",
    muted: "#98989D",
    line: "#38383A",
    accent: "#fd6e4c",
  },
} as const;

export const brand = {
  light: { ink: "#232426", accent: "#fd6e4c" },
  dark: { ink: "#e8e6e0", accent: "#fd6e4c" },
} as const;

export async function loadSavedScheme(): Promise<Scheme> {
  try {
    return (await AsyncStorage.getItem(STORAGE_KEY)) === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

export function useTheme() {
  const { colorScheme, setColorScheme } = useColorScheme();
  const scheme: Scheme = colorScheme === "dark" ? "dark" : "light";

  const setScheme = useCallback(
    (next: Scheme) => {
      setColorScheme(next);
      AsyncStorage.setItem(STORAGE_KEY, next).catch(() => {});
    },
    [setColorScheme],
  );

  const toggle = useCallback(() => setScheme(scheme === "dark" ? "light" : "dark"), [scheme, setScheme]);

  return { scheme, colors: palette[scheme], setScheme, toggle };
}
