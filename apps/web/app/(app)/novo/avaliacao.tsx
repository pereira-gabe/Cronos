import { useLocalSearchParams, useRouter } from "expo-router";
import { useRef, useState } from "react";
import { FormScreen } from "../../../src/components/FormScreen";
import { Field, InputRef } from "../../../src/components/form";
import { ChipSelect } from "../../../src/components/inputs";
import { useToast } from "../../../src/components/Toast";
import { Text } from "../../../src/components/ui";
import { useData } from "../../../src/data/store";

type Errors = { subject?: string; label?: string; weight?: string; score?: string };

const toNumber = (v: string) => Number(v.trim().replace(",", "."));

export default function NewAssessment() {
  const { disciplina } = useLocalSearchParams<{ disciplina?: string }>();
  const router = useRouter();
  const notify = useToast();
  const { subjects, grades, addAssessment } = useData();
  const [subjectId, setSubjectId] = useState(subjects.some((s) => s.id === disciplina) ? (disciplina as string) : "");
  const [label, setLabel] = useState("");
  const [weight, setWeight] = useState("");
  const [score, setScore] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const weightRef = useRef<InputRef>(null);
  const scoreRef = useRef<InputRef>(null);

  const existing = grades.find((g) => g.subjectId === subjectId)?.assessments ?? [];
  const available = 100 - existing.reduce((sum, a) => sum + Math.round(a.weight * 100), 0);

  const clear = (...keys: (keyof Errors)[]) =>
    setErrors((e) => ({ ...e, ...Object.fromEntries(keys.map((k) => [k, undefined])) }));

  function submit() {
    const next: Errors = {};
    const name = label.trim();
    const w = toNumber(weight);
    const hasScore = score.trim() !== "";
    const s = toNumber(score);

    if (!subjectId) next.subject = "Escolha a disciplina.";
    if (!name) next.label = "Informe o nome da avaliação, como P2 ou Projeto.";
    else if (existing.some((a) => a.label.toLowerCase() === name.toLowerCase())) next.label = `Esta disciplina já tem uma avaliação chamada ${name}.`;
    if (!Number.isInteger(w) || w < 1 || w > 100) next.weight = "Informe o peso em porcentagem, de 1 a 100.";
    else if (subjectId && available <= 0) next.weight = "Esta disciplina já tem 100% do peso distribuído.";
    else if (subjectId && w > available) next.weight = `O peso passa do que resta. Esta disciplina ainda tem ${available}%.`;
    if (hasScore && (Number.isNaN(s) || s < 0 || s > 10)) next.score = "Informe uma nota de 0 a 10, ou deixe em branco.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    addAssessment(subjectId, { label: name, weight: w / 100, score: hasScore ? s : undefined });
    notify("Avaliação adicionada");
    router.replace("/notas");
  }

  return (
    <FormScreen title="Nova avaliação" submitLabel="Adicionar avaliação" onSubmit={submit}>
      <ChipSelect
        label="Disciplina"
        value={subjectId}
        options={subjects.map((s) => ({ value: s.id, label: s.name }))}
        onChange={(v) => {
          setSubjectId(v);
          clear("subject", "weight", "label");
        }}
        error={errors.subject}
      />
      <Field
        label="Nome"
        value={label}
        onChangeText={(v) => {
          setLabel(v);
          clear("label");
        }}
        error={errors.label}
        autoCapitalize="sentences"
        returnKeyType="next"
        onSubmitEditing={() => weightRef.current?.focus()}
        // placeholder="P2, Projeto, Lista 3"
      />
      <Field
        ref={weightRef}
        label="Peso na média"
        value={weight}
        onChangeText={(v) => {
          setWeight(v);
          clear("weight");
        }}
        error={errors.weight}
        hint={subjectId ? `Ainda disponível nesta disciplina: ${available}%.` : "Quanto esta avaliação vale na média final."}
        keyboardType="number-pad"
        returnKeyType="next"
        onSubmitEditing={() => scoreRef.current?.focus()}
        // placeholder="40"
        trailing={<Text className="pr-3 text-[13px] text-ink">%</Text>}
      />
      <Field
        ref={scoreRef}
        label="Nota"
        value={score}
        onChangeText={(v) => {
          setScore(v);
          clear("score");
        }}
        error={errors.score}
        hint="Deixe em branco se a nota ainda não saiu."
        keyboardType="decimal-pad"
        returnKeyType="go"
        onSubmitEditing={submit}
        // placeholder="7,5"
      />
    </FormScreen>
  );
}
