import { View } from "react-native";
import { EventList } from "../../src/components/EventList";
import { Card, PageTitle, Text } from "../../src/components/ui";
import { AppEvent, events } from "../../src/data/mock";

const groups: { label: string; test: (e: AppEvent) => boolean }[] = [
  { label: "Esta semana", test: (e) => e.days < 7 },
  { label: "Próxima semana", test: (e) => e.days >= 7 && e.days < 14 },
  { label: "Mais adiante", test: (e) => e.days >= 14 },
];

export default function Calendar() {
  return (
    <>
      <PageTitle title="Calendário" subtitle="Provas, trabalhos e seminários em ordem de data" />
      <View className="gap-6">
        {groups.map((g) => {
          const items = events.filter(g.test);
          if (items.length === 0) return null;
          return (
            <Card key={g.label} className="p-6">
              <Text className="mb-2 text-sm font-mono-md text-ink">{g.label}</Text>
              <EventList items={items} />
            </Card>
          );
        })}
      </View>
    </>
  );
}
