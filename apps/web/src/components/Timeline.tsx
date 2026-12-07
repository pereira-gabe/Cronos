import { View } from "react-native";
import { AppEvent } from "../data/mock";
import { Text } from "./ui";

const dot = { Prova: "bg-danger", Trabalho: "bg-muted", Seminário: "bg-ok" };

export function Timeline({ weeks, current, events, compact }: { weeks: number; current: number; events: AppEvent[]; compact?: boolean }) {
  return (
    <View>
      <View className={`flex-row ${compact ? "gap-[2px]" : "gap-1"}`}>
        {Array.from({ length: weeks }, (_, i) => {
          const w = i + 1;
          const here = events.filter((e) => current + Math.floor(e.days / 7) === w);
          const state = w < current ? "bg-ink" : w === current ? "bg-accent" : "bg-line";
          return (
            <View key={w} className="flex-1">
              <View className="h-10 items-center justify-end gap-1">
                {here.map((e) => (
                  <View key={e.id} className={`h-2 w-2 rounded-full ${dot[e.type]}`} />
                ))}
              </View>
              <View className={`mt-1.5 h-1.5 rounded-sm ${state}`} />
              {compact ? null : (
                <Text className={`mt-1.5 text-center text-[11px] ${w === current ? "font-mono-bd text-ink" : "font-mono text-ink"}`}>
                  {w}
                </Text>
              )}
            </View>
          );
        })}
      </View>
      <View className="mt-5 flex-row flex-wrap gap-x-5 gap-y-2">
        {(["Prova", "Trabalho", "Seminário"] as const).map((t) => (
          <View key={t} className="flex-row items-center gap-2">
            <View className={`h-2 w-2 rounded-full ${dot[t]}`} />
            <Text className="text-[12px] text-ink">{t}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}
