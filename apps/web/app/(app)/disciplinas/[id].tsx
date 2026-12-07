import { Link, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Pressable, View } from "react-native";
import { EventList } from "../../../src/components/EventList";
import { Bar, Card, PageTitle, Text, toneText } from "../../../src/components/ui";
import { events, limitOf, subjects, toneOf } from "../../../src/data/mock";

export default function SubjectDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const subject = subjects.find((s) => s.id === id);
  const [n, setN] = useState(subject?.absences ?? 0);

  if (!subject) return <Text className="text-sm text-muted">Disciplina não encontrada.</Text>;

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
      <PageTitle title={subject.name} subtitle={`${subject.professor}, ${subject.schedule}`} />

      <View className="gap-6">
        <Card className="p-6">
          <Text className="mb-4 text-sm font-mono-md text-ink">Faltas</Text>
          <View className="mb-5 flex-row items-baseline gap-2">
            <Text className="font-mono-sb text-5xl text-ink">{n}</Text>
            <Text className="text-lg text-muted">de {limit} permitidas</Text>
          </View>
          <Bar pct={(n / limit) * 100} tone={tone} />
          <Text className={`mt-4 text-sm ${toneText[tone]}`}>{message}</Text>
          <Text className="mt-1 text-[13px] text-muted">{rule}</Text>

          <View className="mt-6 flex-row gap-3">
            <Pressable onPress={() => setN(n + 1)} className="rounded-md bg-ink px-5 py-3 hover:opacity-90 active:opacity-80">
              <Text className="text-[13px] font-mono-md text-bg">Registrar falta</Text>
            </Pressable>
            <Pressable
              disabled={n === 0}
              onPress={() => setN(n - 1)}
              className={`rounded-md border border-line px-5 py-3 hover:bg-ink/5 ${n === 0 ? "opacity-40" : ""}`}
            >
              <Text className="text-[13px] text-ink">Desfazer</Text>
            </Pressable>
          </View>
        </Card>

        <Card className="p-6">
          <Text className="mb-2 text-sm font-mono-md text-ink">Prazos</Text>
          <EventList items={events.filter((e) => e.subjectId === subject.id)} />
        </Card>
      </View>
    </>
  );
}
