import { useRouter } from "expo-router";
import { ReactNode } from "react";
import { Pressable, View } from "react-native";
import { Button } from "./form";
import { Card, PageTitle, Text } from "./ui";

type Props = {
  title: string;
  submitLabel: string;
  onSubmit: () => void;
  children: ReactNode;
};

export function FormScreen({ title, submitLabel, onSubmit, children }: Props) {
  const router = useRouter();
  const back = () => (router.canGoBack() ? router.back() : router.replace("/"));

  return (
    <View className="w-full max-w-[560px]">
      <Pressable accessibilityRole="button" onPress={back} hitSlop={8} className="mb-6 self-start">
        <Text className="text-[13px] text-accent">Voltar</Text>
      </Pressable>
      <PageTitle title={title} />
      <Card className="gap-5 p-6">
        {children}
        <View className="mt-1 flex-row gap-3">
          <View className="flex-1">
            <Button variant="secondary" label="Cancelar" onPress={back} />
          </View>
          <View className="flex-[2]">
            <Button label={submitLabel} onPress={onSubmit} />
          </View>
        </View>
      </Card>
    </View>
  );
}
