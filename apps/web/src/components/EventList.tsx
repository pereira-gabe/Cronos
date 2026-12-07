import { View } from "react-native";
import { AppEvent, subjects } from "../data/mock";
import { Badge, Text } from "./ui";

function when(days: number) {
  if (days === 0) return "Hoje";
  if (days === 1) return "Amanhã";
  return `Em ${days} dias`;
}

export function EventList({ items }: { items: AppEvent[] }) {
  if (items.length === 0) {
    return <Text className="py-4 text-sm text-muted">Nenhum prazo cadastrado.</Text>;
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
              <Text className="text-[11px] text-muted">{month}</Text>
            </View>
            <View className="flex-1">
              <Text className="text-sm text-ink">{e.title}</Text>
              <Text className="text-[13px] text-muted">{subject?.name}</Text>
            </View>
            <View className="items-end gap-1">
              <Badge label={e.type} />
              <Text className="text-[11px] text-muted">{when(e.days)}</Text>
            </View>
          </View>
        );
      })}
    </View>
  );
}
