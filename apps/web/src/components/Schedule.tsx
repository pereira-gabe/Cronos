import { View } from "react-native";
import { Subject, Weekday } from "../data/mock";
import { Text } from "./ui";

const DAYS: { key: Weekday; label: string }[] = [
  { key: "seg", label: "Seg" },
  { key: "ter", label: "Ter" },
  { key: "qua", label: "Qua" },
  { key: "qui", label: "Qui" },
  { key: "sex", label: "Sex" },
  { key: "sab", label: "Sáb" },
];

function startHour(time: string) {
  const m = time.match(/(\d{1,2})/);
  return m ? Number(m[1]) : 0;
}

function abbreviate(name: string) {
  return name
    .split(" ")
    .map((w) => (/^(I|II|III|IV|V|VI|VII|VIII|IX|X)$/i.test(w) ? w.toUpperCase() : (w[0] ?? "").toUpperCase()))
    .join("");
}

export function Schedule({ subjects, compact = false, list = false }: { subjects: Subject[]; compact?: boolean; list?: boolean }) {
  const days = DAYS.map((d) => {
    const items = subjects
      .flatMap((s) => s.schedule.filter((slot) => slot.day === d.key).map((slot) => ({ subject: s, time: slot.time })))
      .sort((a, b) => startHour(a.time) - startHour(b.time));
    return { ...d, items };
  }).filter((d) => d.items.length > 0);

  if (days.length === 0) {
    return <Text className="text-[13px] text-ink">Nenhum horário cadastrado.</Text>;
  }

  if (list) {
    return (
      <View className="gap-4">
        {days.map((d) => (
          <View key={d.key} className="gap-2">
            <Text className="font-sans-sb text-[12px] text-ink">{d.label}</Text>
            {d.items.map((it, i) => (
              <View key={`${it.subject.id}-${i}`} className="flex-row items-baseline justify-between gap-4 rounded-lg border border-line bg-bg px-3 py-2">
                <Text className="flex-1 font-sans-md text-[13px] text-ink">{it.subject.name}</Text>
                <Text className="font-mono text-[11px] text-accent">{it.time}</Text>
              </View>
            ))}
          </View>
        ))}
      </View>
    );
  }

  return (
    <View className="flex-row gap-2">
      {days.map((d) => (
        <View key={d.key} className="flex-1 gap-1.5">
          <View className="items-center rounded-md bg-bg py-1.5 dark:bg-line">
            <Text className="font-sans-sb text-[11px] text-ink">{d.label}</Text>
          </View>
          {d.items.map((it, i) => (
            <View key={`${it.subject.id}-${i}`} className="rounded-lg border border-line bg-surface px-2 py-1.5">
              <Text className="font-mono text-[10px] text-accent">{it.time}</Text>
              <Text className="mt-0.5 font-sans-md text-[11px] leading-tight text-ink">{compact ? abbreviate(it.subject.name) : it.subject.name}</Text>
            </View>
          ))}
        </View>
      ))}
    </View>
  );
}
