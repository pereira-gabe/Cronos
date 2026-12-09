import { Link, useLocalSearchParams } from "expo-router";
import { Pressable, View } from "react-native";
import { EventList } from "../../../src/components/EventList";
import { Bar, Card, PageTitle, Text, toneText } from "../../../src/components/ui";
import { limitOf, toneOf } from "../../../src/data/mock";
import { useData } from "../../../src/data/store";

export default function SubjectDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { subjects, events, addAbsences } = useData();
  const subject = subjects.find((s) => s.id === id);

  if (!subject) return <Text className="text-sm text-ink">Disciplina não encontrada.</Text>;

  const n = subject.absences;
  const limit = limitOf(subject);
  const tone = toneOf(n, limit);
  const left = limit - n;
  const message =
    left > 0
      ? `Você ainda pode faltar ${left} ${left === 1 ? "vez" : "vezes"}.`
      : left === 0
        ? "Você atingiu o limite de faltas."
        : `Você ultrapassou o limite em ${-left} ${-left === 1 ? "falta" : "faltas"}.`;
  const rule = subject.customLimit ? "Limite definido manualmente" : `Limite: 2 × ${subject.credits} créditos − 1`;

  return (
    <>
      <Link href={"/disciplinas" as any} asChild>
        <Pressable className="mb-6 self-start">
          <Text className="text-[13px] text-accent">Voltar para disciplinas</Text>
        </Pressable>
      </Link>
      <PageTitle title={subject.name} />

      <View className="gap-6">
        <Card className="p-6">
          <Text className="mb-4 font-sans-sb text-sm text-ink">Faltas</Text>
          <View className="mb-5 flex-row items-baseline gap-2">
            <Text className="font-mono-sb text-5xl text-ink">{n}</Text>
            <Text className="text-lg text-ink">de {limit} permitidas</Text>
          </View>
          <Bar pct={(n / limit) * 100} tone={tone} />
          <Text className={`mt-4 font-sans-md text-sm ${toneText[tone]}`}>{message}</Text>
          <Text className="mt-1 text-[13px] text-ink">{rule}</Text>

          <View className="mt-6 flex-row gap-3">
            <Pressable onPress={() => addAbsences(subject.id, 1)} className="rounded-md bg-ink px-5 py-3 hover:opacity-90 active:opacity-80">
              <Text className="text-[13px] font-sans-md text-bg">Registrar falta</Text>
            </Pressable>
            <Pressable
              disabled={n === 0}
              onPress={() => addAbsences(subject.id, -1)}
              className={`rounded-md border border-line px-5 py-3 hover:bg-ink/5 ${n === 0 ? "opacity-40" : ""}`}
            >
              <Text className="text-[13px] text-ink">Desfazer</Text>
            </Pressable>
          </View>
        </Card>

        <Card className="p-6">
          <View className="mb-2 flex-row items-baseline justify-between">
            <Text className="font-sans-sb text-sm text-ink">Prazos</Text>
            <Link href={`/novo/prazo?disciplina=${subject.id}` as any} asChild>
              <Pressable accessibilityRole="link" hitSlop={8}>
                <Text className="text-[13px] font-sans-md text-accent">Adicionar prazo</Text>
              </Pressable>
            </Link>
          </View>
          <EventList items={events.filter((e) => e.subjectId === subject.id)} />
        </Card>
      </View>
    </>
  );
}
