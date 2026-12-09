import { Link } from "expo-router";
import { Pressable, View, useWindowDimensions } from "react-native";
import { EventList } from "../../src/components/EventList";
import { Schedule } from "../../src/components/Schedule";
import { Timeline } from "../../src/components/Timeline";
import { Bar, Card, PageTitle, SectionHeader, Text } from "../../src/components/ui";
import { course, limitOf, semester, toneOf } from "../../src/data/mock";
import { useData } from "../../src/data/store";

export default function Home() {
  const { subjects, events } = useData();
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
          <Text className="font-sans-sb text-[15px] text-ink">Semestre {semester.label}</Text>
          <Text className="text-[13px] text-ink">
            Semana {semester.current} de {semester.weeks}
          </Text>
        </View>
        <Timeline weeks={semester.weeks} current={semester.current} events={events} compact={compact} />
      </Card>

      <Link href="/calendario?tab=horario" asChild>
        <Pressable className="mb-6">
          <Card className="p-6">
            <SectionHeader title="Horário da semana" />
            <Schedule subjects={subjects} compact={compact} />
          </Card>
        </Pressable>
      </Link>

      <View className="flex-row flex-wrap gap-6">
        <Link href="/calendario" asChild>
          <Pressable className="min-w-[260px] flex-1 basis-[460px]">
            <Card className="h-full p-6">
              <SectionHeader title="Próximos prazos" />
              <EventList items={events.slice(0, 4)} />
            </Card>
          </Pressable>
        </Link>

        <View className="min-w-[260px] flex-1 basis-[320px]">
          <Link href="/disciplinas" asChild>
            <Pressable className="flex-1">
              <Card className="flex-1 p-6 pb-24">
                <SectionHeader title="Faltas" />
                <View>
                  {Array.from({ length: 4 }, (_, i) => {
                    const s = risky[i];
                    if (!s) return <View key={`empty-${i}`} className="h-[56px]" />;
                    const limit = limitOf(s);
                    return (
                      <View key={s.id} className="flex h-[56px] flex-col justify-center">
                        <View className="mb-1.5 flex-row justify-between gap-3">
                          <Text className="flex-1 font-sans-md text-[14px] text-ink">{s.name}</Text>
                          <Text className="font-mono text-[13px] text-ink">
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
          <Link href="/novo/falta" asChild>
            <Pressable className="absolute inset-x-6 bottom-6 items-center rounded-md bg-ink px-5 py-3 hover:opacity-90 active:opacity-80">
              <Text className="text-[13px] font-sans-md text-bg">Registrar falta</Text>
            </Pressable>
          </Link>
        </View>
      </View>

      <Link href="/curso" asChild>
        <Pressable className="mt-6">
          <Card className="p-6">
            <SectionHeader title="Progresso do curso" />
            <View className="flex-row items-baseline justify-between">
              <Text className="font-mono text-[13px] text-ink">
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
