import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { View } from "react-native";
import { FormScreen } from "../../../src/components/FormScreen";
import { ChipSelect, Stepper } from "../../../src/components/inputs";
import { useToast } from "../../../src/components/Toast";
import { Bar, Text, toneText } from "../../../src/components/ui";
import { limitOf, toneOf } from "../../../src/data/mock";
import { useData } from "../../../src/data/store";

export default function NewAbsence() {
  const { disciplina } = useLocalSearchParams<{ disciplina?: string }>();
  const router = useRouter();
  const notify = useToast();
  const { subjects, addAbsences } = useData();
  const [subjectId, setSubjectId] = useState(subjects.some((s) => s.id === disciplina) ? (disciplina as string) : "");
  const [count, setCount] = useState(1);
  const [error, setError] = useState<string>();

  const subject = subjects.find((s) => s.id === subjectId);
  const limit = subject ? limitOf(subject) : 0;
  const after = subject ? subject.absences + count : 0;
  const left = limit - after;
  const tone = toneOf(after, limit);
  const message =
    left > 0
      ? `Você ainda poderá faltar ${left} ${left === 1 ? "vez" : "vezes"}.`
      : left === 0
        ? "Você atingirá o limite de faltas."
        : `Você ultrapassará o limite em ${-left} ${-left === 1 ? "falta" : "faltas"}.`;

  function submit() {
    if (!subject) {
      setError("Escolha a disciplina.");
      return;
    }
    addAbsences(subject.id, count);
    notify(count === 1 ? "Falta registrada" : `${count} faltas registradas`);
    router.replace(`/disciplinas/${subject.id}` as any);
  }

  return (
    <FormScreen title="Registrar falta" submitLabel="Registrar falta" onSubmit={submit}>
      <ChipSelect
        label="Disciplina"
        value={subjectId}
        options={subjects.map((s) => ({ value: s.id, label: s.name }))}
        onChange={(v) => {
          setSubjectId(v);
          setError(undefined);
        }}
        error={error}
      />

      <View className="w-[180px]">
        <Stepper label="Quantidade de faltas" value={count} min={1} max={10} onChange={setCount} />
      </View>

      {subject ? (
        <View className="gap-2.5 rounded-md border border-line bg-bg px-4 py-3.5">
          <View className="flex-row items-baseline justify-between gap-3">
            <Text className="flex-1 text-[13px] text-ink">{subject.name} depois de registrar</Text>
            <Text className="font-mono-sb text-[15px] text-ink">
              {after}/{limit}
            </Text>
          </View>
          <Bar pct={(after / limit) * 100} tone={tone} />
          <Text className={`font-sans-md text-[13px] ${toneText[tone]}`}>{message}</Text>
        </View>
      ) : null}
    </FormScreen>
  );
}
