import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Pressable, View, useWindowDimensions } from "react-native";
import { EventList } from "../../src/components/EventList";
import { Schedule } from "../../src/components/Schedule";
import { Card, PageTitle, Text } from "../../src/components/ui";
import { AppEvent } from "../../src/data/mock";
import { useData } from "../../src/data/store";

const groups: { label: string; test: (e: AppEvent) => boolean }[] = [
  { label: "Esta semana", test: (e) => e.days < 7 },
  { label: "Próxima semana", test: (e) => e.days >= 7 && e.days < 14 },
  { label: "Mais adiante", test: (e) => e.days >= 14 },
];

const tabs: { value: "agenda" | "horario"; label: string }[] = [
  { value: "agenda", label: "Agenda" },
  { value: "horario", label: "Horário" },
];

export default function Calendar() {
  const { subjects, events } = useData();
  const { tab: initialTab } = useLocalSearchParams<{ tab?: string }>();
  const [tab, setTab] = useState<"agenda" | "horario">(initialTab === "horario" ? "horario" : "agenda");
  const mobile = useWindowDimensions().width < 768;

  return (
    <>
      <PageTitle title="Calendário" />
      <View role="tablist" aria-label="Visão" className="mb-6 flex-row self-start rounded-lg border border-line bg-bg p-1">
        {tabs.map((t) => {
          const active = tab === t.value;
          return (
            <Pressable
              key={t.value}
              accessibilityRole="tab"
              accessibilityState={{ selected: active }}
              onPress={() => setTab(t.value)}
              className={`rounded-md px-4 py-2 ${active ? "bg-ink" : "hover:bg-ink/5 active:bg-ink/10"}`}
            >
              <Text className={`font-sans-md text-[13px] ${active ? "text-bg" : "text-ink"}`}>{t.label}</Text>
            </Pressable>
          );
        })}
      </View>

      {tab === "agenda" ? (
        <View className="gap-6">
          {groups.map((g) => {
            const items = events.filter(g.test);
            if (items.length === 0) return null;
            return (
              <Card key={g.label} className="p-6">
                <Text className="mb-2 font-sans-sb text-sm text-ink">{g.label}</Text>
                <EventList items={items} />
              </Card>
            );
          })}
        </View>
      ) : (
        <Card className="p-6">
          <Schedule subjects={subjects} list={mobile} />
        </Card>
      )}
    </>
  );
}
