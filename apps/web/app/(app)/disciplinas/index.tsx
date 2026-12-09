import { Link } from "expo-router";
import { Pressable, View } from "react-native";
import { Bar, Card, PageTitle, Text } from "../../../src/components/ui";
import { limitOf, toneOf } from "../../../src/data/mock";
import { useData } from "../../../src/data/store";

export default function Subjects() {
  const { subjects } = useData();
  return (
    <>
      <PageTitle title="Disciplinas" />
      <View className="flex-row flex-wrap items-start gap-4">
        {subjects.map((s) => {
          const limit = limitOf(s);
          const left = limit - s.absences;
          return (
            <Link key={s.id} href={`/disciplinas/${s.id}` as any} asChild>
              <Pressable className="min-w-[260px] flex-1 basis-[300px]">
                <Card className="p-5">
                  <Text className="font-mono text-[12px] text-ink">{s.code}</Text>
                  <Text className="mb-1 mt-1 font-sans-sb text-xl text-ink">{s.name}</Text>
                  <Text className="mb-6 text-[13px] text-ink">{s.professor}</Text>
                  <Bar pct={(s.absences / limit) * 100} tone={toneOf(s.absences, limit)} />
                  <Text className="mt-3 text-[13px] text-ink">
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
