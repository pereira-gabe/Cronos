import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { FormScreen } from "../../../src/components/FormScreen";
import { Field } from "../../../src/components/form";
import { ChipSelect, DateInput, Segmented } from "../../../src/components/inputs";
import { useToast } from "../../../src/components/Toast";
import { addDays, formatDate, parseDate, startOfToday } from "../../../src/data/dates";
import { EventType } from "../../../src/data/mock";
import { useData } from "../../../src/data/store";

type Errors = { subject?: string; title?: string; date?: string };

const types: { value: EventType; label: string }[] = [
  { value: "Prova", label: "Prova" },
  { value: "Trabalho", label: "Trabalho" },
  { value: "Seminário", label: "Seminário" },
];

export default function NewEvent() {
  const { disciplina } = useLocalSearchParams<{ disciplina?: string }>();
  const router = useRouter();
  const notify = useToast();
  const { subjects, addEvent } = useData();
  const [subjectId, setSubjectId] = useState(subjects.some((s) => s.id === disciplina) ? (disciplina as string) : "");
  const [type, setType] = useState<EventType>("Prova");
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [errors, setErrors] = useState<Errors>({});

  const clear = (key: keyof Errors) => setErrors((e) => ({ ...e, [key]: undefined }));

  function submit() {
    const next: Errors = {};
    const parsed = parseDate(date);
    if (!subjectId) next.subject = "Escolha a disciplina.";
    if (!title.trim()) next.title = "Informe o título do prazo.";
    if (!parsed) next.date = `Informe uma data válida, como ${formatDate(addDays(startOfToday(), 7))}.`;
    else if (parsed < startOfToday()) next.date = "A data precisa ser hoje ou uma data futura.";
    setErrors(next);
    if (Object.keys(next).length > 0 || !parsed) return;

    addEvent({ subjectId, title: title.trim(), type, date: parsed });
    notify("Prazo adicionado");
    router.replace("/calendario");
  }

  return (
    <FormScreen title="Novo prazo" submitLabel="Adicionar prazo" onSubmit={submit}>
      <ChipSelect
        label="Disciplina"
        value={subjectId}
        options={subjects.map((s) => ({ value: s.id, label: s.name }))}
        onChange={(v) => {
          setSubjectId(v);
          clear("subject");
        }}
        error={errors.subject}
      />
      <Segmented label="Tipo" value={type} options={types} onChange={setType} />
      <Field
        label="Título"
        value={title}
        onChangeText={(v) => {
          setTitle(v);
          clear("title");
        }}
        error={errors.title}
        autoCapitalize="sentences"
        returnKeyType="next"
      />
      <DateInput
        label="Data"
        value={date}
        onChange={(v) => {
          setDate(v);
          clear("date");
        }}
        error={errors.date}
        onSubmit={submit}
      />
    </FormScreen>
  );
}
