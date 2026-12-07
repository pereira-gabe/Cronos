import "../global.css";
import {
  Geist_400Regular,
  Geist_500Medium,
  Geist_600SemiBold,
  Geist_700Bold,
} from "@expo-google-fonts/geist";
import {
  GeistMono_400Regular,
  GeistMono_500Medium,
  GeistMono_600SemiBold,
  GeistMono_700Bold,
} from "@expo-google-fonts/geist-mono";
import { JetBrainsMono_700Bold } from "@expo-google-fonts/jetbrains-mono";
import { useFonts } from "expo-font";
import { Slot } from "expo-router";
import { useColorScheme } from "nativewind";
import { useEffect } from "react";
import { AuthProvider } from "../src/auth/AuthProvider";
import { loadSavedScheme } from "../src/theme";

export default function Root() {
  const { setColorScheme } = useColorScheme();
  const [loaded] = useFonts({
    Geist_400Regular,
    Geist_500Medium,
    Geist_600SemiBold,
    Geist_700Bold,
    GeistMono_400Regular,
    GeistMono_500Medium,
    GeistMono_600SemiBold,
    GeistMono_700Bold,
    JetBrainsMono_700Bold,
  });

  useEffect(() => {
    setColorScheme(loadSavedScheme());
  }, [setColorScheme]);

  if (!loaded) return null;
  return (
    <AuthProvider>
      <Slot />
    </AuthProvider>
  );
}
