import { Link } from "expo-router";
import { Pressable, View } from "react-native";
import { Bar, Card, PageTitle, Text } from "../../../src/components/ui";
import { limitOf, subjects, toneOf } from "../../../src/data/mock";

export default function Subjects() {
  return (
    <>
      <PageTitle title="Disciplinas" subtitle={`${subjects.length} matérias neste semestre`} />
      <View className="flex-row flex-wrap gap-4">
        {subjects.map((s) => {
          const limit = limitOf(s);
          const left = limit - s.absences;
          return (
            <Link key={s.id} href={`/disciplinas/${s.id}` as any} asChild>
              <Pressable className="min-w-[260px] flex-1 basis-[300px]">
                <Card className="h-full p-5">
                  <Text className="text-[13px] text-muted">{s.code}</Text>
                  <Text className="mb-1 mt-1 font-mono-sb text-xl text-ink">{s.name}</Text>
                  <Text className="mb-6 text-[13px] text-muted">{s.professor}</Text>
                  <Bar pct={(s.absences / limit) * 100} tone={toneOf(s.absences, limit)} />
                  <Text className="mt-3 text-[13px] text-muted">
                    {s.absences} de {limit} faltas, {left > 0 ? `restam ${left}` : "limite atingido"}
                  </Text>
                </Card>
              </Pressable>
            </Link>
          );
        })}
      </View>
    </>
  );
}
