import { Link } from "expo-router";
import { Pressable, View, useWindowDimensions } from "react-native";
import { EventList } from "../../src/components/EventList";
import { Timeline } from "../../src/components/Timeline";
import { Bar, Card, PageTitle, SectionHeader, Text } from "../../src/components/ui";
import { course, events, limitOf, semester, subjects, toneOf } from "../../src/data/mock";

export default function Home() {
  const compact = useWindowDimensions().width < 768;
  const d = new Date().toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" });
  const subtitle = d.charAt(0).toUpperCase() + d.slice(1);
  const pct = Math.round((course.done / course.total) * 100);
  const risky = [...subjects].sort((a, b) => b.absences / limitOf(b) - a.absences / limitOf(a)).slice(0, 4);

  return (
    <>
      <PageTitle title="Esta semana" subtitle={subtitle} />

      <Card className="mb-6 p-6">
        <View className="mb-5 flex-row items-baseline justify-between">
          <Text className="font-mono-sb text-[15px] text-ink">Semestre {semester.label}</Text>
          <Text className="text-[13px] text-muted">
            Semana {semester.current} de {semester.weeks}
          </Text>
        </View>
        <Timeline weeks={semester.weeks} current={semester.current} events={events} compact={compact} />
      </Card>

      <View className="flex-row flex-wrap gap-6">
        <Link href="/calendario" asChild>
          <Pressable className="min-w-[260px] flex-1 basis-[460px]">
            <Card className="h-full p-6">
              <SectionHeader title="Próximos prazos" />
              <EventList items={events.slice(0, 4)} />
            </Card>
          </Pressable>
        </Link>

        <Link href="/disciplinas" asChild>
          <Pressable className="min-w-[260px] flex-1 basis-[320px]">
            <Card className="h-full p-6">
              <SectionHeader title="Faltas" />
              <View>
                {risky.map((s) => {
                  const limit = limitOf(s);
                  return (
                    <View key={s.id} className="py-3">
                      <View className="mb-1.5 flex-row justify-between gap-3">
                        <Text className="flex-1 text-[14px] text-ink">{s.name}</Text>
                        <Text className="font-mono text-[13px] text-muted">
                          {s.absences}/{limit}
                        </Text>
                      </View>
                      <Bar pct={(s.absences / limit) * 100} tone={toneOf(s.absences, limit)} />
                    </View>
                  );
                })}
              </View>
            </Card>
          </Pressable>
        </Link>
      </View>

      <Link href="/curso" asChild>
        <Pressable className="mt-6">
          <Card className="p-6">
            <SectionHeader title="Progresso do curso" />
            <View className="flex-row items-baseline justify-between">
              <Text className="font-mono text-[13px] text-muted">
                {course.done} de {course.total} créditos
              </Text>
              <Text className="font-mono-sb text-[15px] text-ink">{pct}%</Text>
            </View>
            <Bar pct={pct} tone="accent" className="mt-2" />
          </Card>
        </Pressable>
      </Link>
    </>
  );
}
