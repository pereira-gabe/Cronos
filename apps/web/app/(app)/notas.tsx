import { View } from "react-native";
import { Card, PageTitle, Text } from "../../src/components/ui";
import { currentAverage, grades, neededFor, subjects } from "../../src/data/mock";

const fmt = (v: number, digits = 1) => v.toFixed(digits).replace(".", ",");

function statusText(avg: number, target: number, needed: number | null, remainingLabel: string) {
  if (needed === null) {
    return avg >= target ? "Aprovado" : "Média abaixo do mínimo";
  }
  if (needed <= 0) return "Média garantida";
  return `Falta ${fmt(needed)} em ${remainingLabel} para fechar ${fmt(target, 0)}`;
}

export default function Notas() {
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
          return (
            <Card key={sub.id} className="p-5">
              <View className="flex-row items-start justify-between gap-4">
                <View className="flex-1">
                  <Text className="font-mono text-[12px] text-ink">{sub.code}</Text>
                  <Text className="mt-0.5 font-sans-sb text-[16px] text-ink">{sub.name}</Text>
                  <Text className="mt-1 text-[12px] leading-relaxed text-ink">
                    {g.assessments.map((a, i) => (
                      <Text key={a.label}>
                        {i > 0 ? " · " : ""}
                        {a.label} {a.score !== undefined ? fmt(a.score) : "—"}
                        <Text className="text-ink"> ({Math.round(a.weight * 100)}%)</Text>
                      </Text>
                    ))}
                  </Text>
                </View>
                <View className="items-end">
                  <Text className="font-mono-bd text-[24px] leading-none tracking-tight text-ink">{fmt(avg)}</Text>
                  <Text className="mt-0.5 text-[12px] text-ink">
                    {done}/{g.assessments.length} avaliações
                  </Text>
                </View>
              </View>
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
