import { useState } from "react";
import { Pressable, View } from "react-native";
import { Card, PageTitle, Text, toneText } from "../../src/components/ui";
import { currentAverage, neededFor } from "../../src/data/mock";
import { useData } from "../../src/data/store";

const fmt = (v: number, digits = 1) => v.toFixed(digits).replace(".", ",");

function statusText(avg: number, target: number, needed: number | null, remainingLabel: string) {
  if (needed === null) {
    return avg >= target ? "Aprovado" : "Média abaixo do mínimo";
  }
  if (needed <= 0) return "Média garantida";
  return `Falta ${fmt(needed)} em ${remainingLabel} para fechar ${fmt(target, 0)}`;
}

export default function Notas() {
  const { subjects, grades } = useData();
  const [openId, setOpenId] = useState<string | null>(null);

  const rows = subjects.map((sub) => {
    const g = grades.find((x) => x.subjectId === sub.id);
    if (!g) return null;
    const avg = currentAverage(g);
    const needed = neededFor(g, sub.target);
    const remaining = g.assessments.filter((a) => a.score === undefined);
    const remainingLabel = remaining.length === 1 ? remaining[0].label : remaining.map((a) => a.label).join(" e ");
    return { sub, g, avg, needed, remainingLabel };
  }).filter(Boolean) as { sub: (typeof subjects)[number]; g: (typeof grades)[number]; avg: number; needed: number | null; remainingLabel: string }[];

  return (
    <>
      <PageTitle title="Notas" />

      <View className="gap-4">
        {rows.map(({ sub, g, avg, needed, remainingLabel }) => {
          const done = g.assessments.filter((a) => a.score !== undefined).length;
          const ok = avg >= sub.target;
          const open = openId === sub.id;
          return (
            <Card key={sub.id} className="p-5">
              <Pressable
                accessibilityRole="button"
                accessibilityState={{ expanded: open }}
                onPress={() => setOpenId(open ? null : sub.id)}
              >
                <View className="flex-row items-start justify-between gap-4">
                  <View className="flex-1">
                    <Text className="font-mono text-[12px] text-ink">{sub.code}</Text>
                    <Text className="mt-0.5 font-sans-sb text-[16px] text-ink">{sub.name}</Text>
                  </View>
                  <View className="items-end">
                    <View className="flex-row items-baseline gap-1.5">
                      <Text className="font-mono-bd text-[24px] leading-none tracking-tight text-ink">{fmt(avg)}</Text>
                      <Text className="text-[13px] text-ink">{open ? "▾" : "▸"}</Text>
                    </View>
                    <Text className="mt-0.5 text-[12px] text-ink">
                      {done}/{g.assessments.length} avaliações
                    </Text>
                  </View>
                </View>
              </Pressable>

              {open ? (
                <View className="mt-3 border-t border-line pt-3">
                  {g.assessments.map((a) => {
                    const score = a.score;
                    const tone = score !== undefined ? (score >= sub.target ? "ok" : score >= sub.target - 1 ? "warn" : "danger") : null;
                    return (
                      <View key={a.label} className="flex-row items-baseline gap-3 py-1.5">
                        <Text className="flex-1 font-sans-md text-[13px] text-ink">{a.label}</Text>
                        <Text className="w-14 text-right text-[12px] text-ink">{Math.round(a.weight * 100)}%</Text>
                        <Text className={`w-12 text-right font-mono-sb text-[15px] ${tone ? toneText[tone] : "text-ink"}`}>
                          {score !== undefined ? fmt(score) : "—"}
                        </Text>
                      </View>
                    );
                  })}
                </View>
              ) : null}

              <View className="mt-3 border-t border-line pt-3">
                <Text className={`font-sans-md text-[13px] ${needed === null ? (ok ? "text-ok" : "text-danger") : needed <= 0 ? "text-ok" : "text-warn"}`}>
                  {statusText(avg, sub.target, needed, remainingLabel)}
                </Text>
              </View>
            </Card>
          );
        })}
      </View>
    </>
  );
}
