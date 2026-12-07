import { View } from "react-native";
import { Ring } from "../../src/components/Ring";
import { Bar, Card, PageTitle, SectionHeader, Text } from "../../src/components/ui";
import { course, remainingSubjects } from "../../src/data/mock";

function termLabel(term: number) {
  let y = 2026;
  let h = 2;
  for (let i = 0; i < term; i++) {
    if (h === 2) h = 1;
    else {
      h = 2;
      y++;
    }
  }
  return `${y}.${h}`;
}

export default function Curso() {
  const pct = Math.round((course.done / course.total) * 100);
  const left = course.total - course.done;
  const semesters = Math.max(1, Math.round(left / 24));

  const byTerm = remainingSubjects.reduce<Record<number, typeof remainingSubjects>>((acc, r) => {
    (acc[r.term] ??= []).push(r);
    return acc;
  }, {});

  return (
    <>
      <PageTitle title="Curso" subtitle="Progresso e o que falta para se formar" />

      <Card className="mb-6 p-6">
        <SectionHeader title="Progresso" />
        <View className="flex-row flex-wrap items-center gap-10">
          <Ring pct={pct} label={`${pct}%`} sublabel={`${course.done} de ${course.total} créditos`} />
          <View className="min-w-[220px] flex-1 gap-4">
            {course.groups.map((g) => (
              <View key={g.label}>
                <View className="mb-1.5 flex-row justify-between">
                  <Text className="text-[13px] text-ink">{g.label}</Text>
                  <Text className="font-mono text-[12px] text-muted">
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
        <Text className="mt-1 text-[13px] text-muted">Considerando uma média de 24 créditos por semestre.</Text>
      </Card>

      <View className="gap-5">
        {Object.keys(byTerm)
          .map(Number)
          .sort((a, b) => a - b)
          .map((term) => (
            <Card key={term} className="p-6">
              <SectionHeader title={term === 1 ? "Próximo semestre" : `Semestre ${termLabel(term)}`} />
              <View>
                {byTerm[term].map((r, i) => (
                  <View key={r.code} className={`flex-row items-center gap-4 py-3 ${i > 0 ? "border-t border-line" : ""}`}>
                    <Text className="w-20 shrink-0 font-mono text-[12px] text-muted">{r.code}</Text>
                    <View className="flex-1">
                      <Text className="text-[14px] text-ink">{r.name}</Text>
                      {r.requirement ? (
                        <Text className="mt-0.5 text-[12px] text-muted">Pré-requisito: {r.requirement}</Text>
                      ) : null}
                    </View>
                    <Text className="text-[12px] text-muted">{r.credits} cr</Text>
                  </View>
                ))}
              </View>
            </Card>
          ))}
      </View>
    </>
  );
}
