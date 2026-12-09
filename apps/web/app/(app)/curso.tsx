import { View } from "react-native";
import { Ring } from "../../src/components/Ring";
import { Bar, Card, PageTitle, SectionHeader, Text } from "../../src/components/ui";
import { course } from "../../src/data/mock";

export default function Curso() {
  const pct = Math.round((course.done / course.total) * 100);
  const left = course.total - course.done;
  const semesters = Math.max(1, Math.round(left / 24));

  return (
    <>
      <PageTitle title="Curso" />

      <Card className="mb-6 p-6">
        <SectionHeader title="Progresso" />
        <View className="flex-row flex-wrap items-center gap-10">
          <Ring pct={pct} label={`${pct}%`} />
          <View className="min-w-[220px] flex-1 gap-4">
            {course.groups.map((g) => (
              <View key={g.label}>
                <View className="mb-1.5 flex-row justify-between">
                  <Text className="font-sans-md text-[13px] text-ink">{g.label}</Text>
                  <Text className="font-mono text-[12px] text-ink">
                    {g.done}/{g.total}
                  </Text>
                </View>
                <Bar pct={(g.done / g.total) * 100} tone="accent" />
              </View>
            ))}
          </View>
        </View>
      </Card>

      <SectionHeader title="Planejamento" />
      <Card className="mb-5 p-6">
        <Text className="text-[15px] text-ink">
          Faltam <Text className="font-mono-sb">{left} créditos</Text> — cerca de{" "}
          <Text className="font-mono-sb">{semesters} {semesters === 1 ? "semestre" : "semestres"}</Text> para se formar.
        </Text>
        <Text className="mt-1 text-[13px] text-ink">Considerando uma média de 24 créditos por semestre.</Text>
      </Card>

      <SectionHeader title="Próximos semestres" />
      <Card className="p-6">
        <Text className="text-[15px] text-ink">Funcionalidade em desenvolvimento.</Text>
      </Card>
    </>
  );
}
