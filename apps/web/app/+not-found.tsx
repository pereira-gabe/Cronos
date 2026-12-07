import { Link } from "expo-router";
import { Pressable, View } from "react-native";
import { Text } from "../src/components/ui";

export default function NotFound() {
  return (
    <View className="flex-1 items-center justify-center gap-4 bg-bg px-5">
      <Text className="font-mono-sb text-2xl text-ink">Página não encontrada</Text>
      <Text className="text-center text-[13px] text-muted">O endereço não existe ou foi movido.</Text>
      <Link href="/" asChild>
        <Pressable accessibilityRole="link" className="rounded-md border border-line px-5 py-3 hover:bg-ink/5">
          <Text className="text-[13px] text-ink">Voltar ao início</Text>
        </Pressable>
      </Link>
    </View>
  );
}
