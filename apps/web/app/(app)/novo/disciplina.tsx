import { useRouter } from "expo-router";
import { useRef, useState } from "react";
import { View } from "react-native";
import { FormScreen } from "../../../src/components/FormScreen";
import { Field, InputRef } from "../../../src/components/form";
import { ScheduleEditor, Stepper } from "../../../src/components/inputs";
import { useToast } from "../../../src/components/Toast";
import { ScheduleSlot } from "../../../src/data/mock";
import { useData } from "../../../src/data/store";

type Errors = { name?: string; code?: string; professor?: string; limit?: string };

const fmt = (v: number) => v.toFixed(1).replace(".", ",");

export default function NewSubject() {
  const router = useRouter();
  const notify = useToast();
  const { subjects, addSubject } = useData();
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [professor, setProfessor] = useState("");
  const [slots, setSlots] = useState<ScheduleSlot[]>([]);
  const [credits, setCredits] = useState(4);
  const [target, setTarget] = useState(6);
  const [limit, setLimit] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const codeRef = useRef<InputRef>(null);
  const professorRef = useRef<InputRef>(null);
  const limitRef = useRef<InputRef>(null);

  const automatic = 2 * credits - 1;
  const clear = (key: keyof Errors) => setErrors((e) => ({ ...e, [key]: undefined }));

  function submit() {
    const next: Errors = {};
    const normalizedCode = code.trim().toUpperCase();
    const customLimit = limit.trim() === "" ? undefined : Number(limit.trim());

    if (!name.trim()) next.name = "Informe o nome da disciplina.";
    if (!normalizedCode) next.code = "Informe o código da disciplina, como MAT0112.";
    else if (subjects.some((s) => s.code.toUpperCase() === normalizedCode)) next.code = "Já existe uma disciplina com este código.";
    if (!professor.trim()) next.professor = "Informe o nome de quem ministra a aula.";
    if (customLimit !== undefined && (!Number.isInteger(customLimit) || customLimit < 1)) {
      next.limit = "Informe um número inteiro maior que zero, ou deixe em branco.";
    }
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const subject = addSubject({
      name: name.trim(),
      code: normalizedCode,
      professor: professor.trim(),
      schedule: slots.filter((s) => s.time.trim() !== ""),
      credits,
      customLimit,
      target,
    });
    notify("Disciplina adicionada");
    router.replace(`/disciplinas/${subject.id}` as any);
  }

  return (
    <FormScreen title="Nova disciplina" submitLabel="Adicionar disciplina" onSubmit={submit}>
      <Field
        label="Nome"
        value={name}
        onChangeText={(v) => {
          setName(v);
          clear("name");
        }}
        error={errors.name}
        autoCapitalize="words"
        returnKeyType="next"
        onSubmitEditing={() => codeRef.current?.focus()}
        // placeholder="Cálculo II"
      />
      <Field
        ref={codeRef}
        label="Código"
        value={code}
        onChangeText={(v) => {
          setCode(v.toUpperCase());
          clear("code");
        }}
        error={errors.code}
        autoCapitalize="characters"
        autoCorrect={false}
        returnKeyType="next"
        onSubmitEditing={() => professorRef.current?.focus()}
        // placeholder="MAT0112"
      />
      <Field
        ref={professorRef}
        label="Professor(a)"
        value={professor}
        onChangeText={(v) => {
          setProfessor(v);
          clear("professor");
        }}
        error={errors.professor}
        autoComplete="name"
        autoCapitalize="words"
        returnKeyType="next"
        onSubmitEditing={() => limitRef.current?.focus()}
      />
      <ScheduleEditor label="Horários" value={slots} onChange={setSlots} />

      <View className="flex-row flex-wrap gap-5">
        <View className="min-w-[150px] flex-1">
          <Stepper label="Créditos" value={credits} min={1} max={12} onChange={setCredits} />
        </View>
        <View className="min-w-[150px] flex-1">
          <Stepper label="Média para aprovação" value={target} min={0} max={10} step={0.5} format={fmt} onChange={setTarget} />
        </View>
      </View>

      <Field
        ref={limitRef}
        label="Limite de faltas"
        value={limit}
        onChangeText={(v) => {
          setLimit(v);
          clear("limit");
        }}
        error={errors.limit}
        hint={`Fórmula padrão: 2n - 1`}
        keyboardType="number-pad"
        returnKeyType="go"
        onSubmitEditing={submit}
        placeholder={String(automatic)}
      />
    </FormScreen>
  );
}
