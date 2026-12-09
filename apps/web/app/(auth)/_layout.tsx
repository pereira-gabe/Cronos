import { Redirect, Slot } from "expo-router";
import { ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAuth } from "../../src/auth/AuthProvider";
import { ThemeToggle } from "../../src/components/ThemeToggle";

export default function AuthLayout() {
  const { user, loading } = useAuth();
  const insets = useSafeAreaInsets();

  if (loading) return null;
  if (user) return <Redirect href="/" />;

  return (
    <View className="flex-1 bg-bg">
      <View className="absolute right-3 z-10" style={{ top: insets.top + 8 }}>
        <ThemeToggle variant="icon" />
      </View>
      <ScrollView className="flex-1" contentContainerClassName="flex-grow justify-center px-5 py-16" keyboardShouldPersistTaps="handled">
        <View className="w-full max-w-[400px] self-center">
          <Slot />
        </View>
      </ScrollView>
    </View>
  );
}
