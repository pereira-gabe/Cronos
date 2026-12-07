import "../global.css";
import {
  JetBrainsMono_400Regular,
  JetBrainsMono_500Medium,
  JetBrainsMono_600SemiBold,
  JetBrainsMono_700Bold,
  useFonts,
} from "@expo-google-fonts/jetbrains-mono";
import { Slot } from "expo-router";
import { useColorScheme } from "nativewind";
import { useEffect } from "react";
import { AuthProvider } from "../src/auth/AuthProvider";
import { loadSavedScheme } from "../src/theme";

export default function Root() {
  const { setColorScheme } = useColorScheme();
  const [loaded] = useFonts({
    JetBrainsMono_400Regular,
    JetBrainsMono_500Medium,
    JetBrainsMono_600SemiBold,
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
