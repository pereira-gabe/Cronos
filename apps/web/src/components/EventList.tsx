import { View } from "react-native";
import { AppEvent } from "../data/mock";
import { useData } from "../data/store";
import { Badge, Text } from "./ui";

function when(days: number) {
  if (days === 0) return "Hoje";
  if (days === 1) return "Amanhã";
  return `Em ${days} dias`;
}

export function EventList({ items }: { items: AppEvent[] }) {
  const { subjects } = useData();
  if (items.length === 0) {
    return <Text className="py-4 text-sm text-ink">Nenhum prazo cadastrado.</Text>;
  }
  return (
    <View>
      {items.map((e, i) => {
        const subject = subjects.find((s) => s.id === e.subjectId);
        const month = e.date.toLocaleDateString("pt-BR", { month: "short" }).replace(".", "");
        return (
          <View key={e.id} className={`flex-row items-center gap-4 py-4 ${i > 0 ? "border-t border-line" : ""}`}>
            <View className="w-12 items-center">
              <Text className="font-mono-sb text-xl text-ink">{e.date.getDate()}</Text>
              <Text className="text-[11px] uppercase tracking-wide text-ink">{month}</Text>
            </View>
            <View className="flex-1">
              <Text className="font-sans-md text-sm text-ink">{e.title}</Text>
              <Text className="text-[13px] text-ink">{subject?.name}</Text>
            </View>
            <View className="items-end gap-1">
              <Badge label={e.type} />
              <Text className="text-[12px] text-ink">{when(e.days)}</Text>
            </View>
          </View>
        );
      })}
    </View>
  );
}
