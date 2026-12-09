import { ReactNode } from "react";
import { Pressable, View } from "react-native";
import { addDays, formatDate, maskDate, startOfToday } from "../data/dates";
import { ScheduleSlot, Weekday } from "../data/mock";
import { useTheme } from "../theme";
import { Field } from "./form";
import { MinusIcon, PlusIcon } from "./Icons";
import { Text } from "./ui";

export type Option<T extends string> = { value: T; label: string };

function Label({ children }: { children: string }) {
  return <Text className="text-[13px] font-sans-md text-ink">{children}</Text>;
}

type ChoiceProps<T extends string> = {
  label: string;
  value: T | "";
  options: Option<T>[];
  onChange: (v: T) => void;
  error?: string;
};

export function ChipSelect<T extends string>({ label, value, options, onChange, error }: ChoiceProps<T>) {
  return (
    <View className="gap-2">
      <Label>{label}</Label>
      <View role="radiogroup" aria-label={label} className="flex-row flex-wrap gap-2">
        {options.map((o) => {
          const selected = o.value === value;
          return (
            <Pressable
              key={o.value}
              accessibilityRole="radio"
              accessibilityState={{ checked: selected }}
              onPress={() => onChange(o.value)}
              className={`rounded-full border px-3.5 py-2 ${selected ? "border-ink bg-ink" : "border-line bg-surface hover:bg-ink/5 active:bg-ink/10"}`}
            >
              <Text className={`text-[13px] font-sans-md ${selected ? "text-bg" : "text-ink"}`}>{o.label}</Text>
            </Pressable>
          );
        })}
      </View>
      {error ? (
        <Text role="alert" className="text-[13px] text-danger">
          {error}
        </Text>
      ) : null}
    </View>
  );
}

const WEEKDAY_OPTIONS: Option<Weekday>[] = [
  { value: "seg", label: "Seg" },
  { value: "ter", label: "Ter" },
  { value: "qua", label: "Qua" },
  { value: "qui", label: "Qui" },
  { value: "sex", label: "Sex" },
  { value: "sab", label: "Sáb" },
];

export function ScheduleEditor({ label, value, onChange }: { label: string; value: ScheduleSlot[]; onChange: (v: ScheduleSlot[]) => void }) {
  const update = (i: number, patch: Partial<ScheduleSlot>) => onChange(value.map((s, idx) => (idx === i ? { ...s, ...patch } : s)));
  const remove = (i: number) => onChange(value.filter((_, idx) => idx !== i));
  const add = () => onChange([...value, { day: "seg", time: "" }]);

  return (
    <View className="gap-3">
      <Label>{label}</Label>
      {value.map((slot, i) => (
        <View key={i} className="gap-2 rounded-md border border-line p-3">
          <View className="flex-row items-center justify-between">
            <Text className="font-sans-md text-[13px] text-ink">Horário {i + 1}</Text>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Remover horário"
              onPress={() => remove(i)}
              hitSlop={8}
              className="h-8 w-8 items-center justify-center rounded-md hover:bg-ink/5 active:bg-ink/10"
            >
              <Text className="text-[16px] leading-none text-ink">×</Text>
            </Pressable>
          </View>
          <ChipSelect label="Dia" value={slot.day} options={WEEKDAY_OPTIONS} onChange={(day) => update(i, { day })} />
          <Field label="Horário" value={slot.time} onChangeText={(t) => update(i, { time: t })} placeholder="8h ou 8h às 10h" />
        </View>
      ))}
      <Pressable
        accessibilityRole="button"
        onPress={add}
        className="items-center rounded-md border border-dashed border-line py-2.5 hover:bg-ink/5 active:bg-ink/10"
      >
        <Text className="font-sans-md text-[13px] text-accent">+ Adicionar horário</Text>
      </Pressable>
    </View>
  );
}

export function Segmented<T extends string>({ label, value, options, onChange }: Omit<ChoiceProps<T>, "error">) {
  return (
    <View className="gap-2">
      <Label>{label}</Label>
      <View role="radiogroup" aria-label={label} className="flex-row gap-1 rounded-lg border border-line bg-bg p-1">
        {options.map((o) => {
          const selected = o.value === value;
          return (
            <Pressable
              key={o.value}
              accessibilityRole="radio"
              accessibilityState={{ checked: selected }}
              onPress={() => onChange(o.value)}
              className={`flex-1 items-center rounded-md py-2.5 ${selected ? "bg-ink" : "hover:bg-ink/5 active:bg-ink/10"}`}
            >
              <Text className={`text-[13px] font-sans-md ${selected ? "text-bg" : "text-ink"}`}>{o.label}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

function StepButton({ label, disabled, onPress, children }: { label: string; disabled: boolean; onPress: () => void; children: ReactNode }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      disabled={disabled}
      onPress={onPress}
      className={`h-11 w-12 items-center justify-center hover:bg-ink/5 active:bg-ink/10 ${disabled ? "opacity-30" : ""}`}
    >
      {children}
    </Pressable>
  );
}

type StepperProps = {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  step?: number;
  format?: (v: number) => string;
};

export function Stepper({ label, value, onChange, min = 0, max = 99, step = 1, format = String }: StepperProps) {
  const { colors } = useTheme();
  const move = (dir: 1 | -1) => onChange(Math.min(max, Math.max(min, Math.round((value + dir * step) * 100) / 100)));

  return (
    <View className="gap-2">
      <Label>{label}</Label>
      <View role="group" aria-label={label} className="flex-row items-center overflow-hidden rounded-md border border-line bg-surface">
        <StepButton label={`Diminuir: ${label}`} disabled={value <= min} onPress={() => move(-1)}>
          <MinusIcon size={18} color={colors.ink} />
        </StepButton>
        <View className="flex-1 items-center">
          <Text aria-live="polite" className="font-mono-sb text-[15px] text-ink">
            {format(value)}
          </Text>
        </View>
        <StepButton label={`Aumentar: ${label}`} disabled={value >= max} onPress={() => move(1)}>
          <PlusIcon size={18} color={colors.ink} />
        </StepButton>
      </View>
    </View>
  );
}

type DateInputProps = {
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  onSubmit?: () => void;
};

export function DateInput({ label, value, onChange, error, onSubmit }: DateInputProps) {
  const today = startOfToday();
  const shortcuts = [
    { label: "Amanhã", date: formatDate(addDays(today, 1)) },
    { label: "Em 1 semana", date: formatDate(addDays(today, 7)) },
    { label: "Em 2 semanas", date: formatDate(addDays(today, 14)) },
  ];

  return (
    <View className="gap-3">
      <Field
        label={label}
        value={value}
        onChangeText={(t) => onChange(maskDate(t))}
        error={error}
        keyboardType="number-pad"
        maxLength={10}
        placeholder="dd/mm/aaaa"
        returnKeyType="go"
        onSubmitEditing={onSubmit}
      />
      <View className="flex-row flex-wrap gap-2">
        {shortcuts.map((s) => {
          const selected = value === s.date;
          return (
            <Pressable
              key={s.label}
              accessibilityRole="button"
              accessibilityLabel={`${s.label}, ${s.date}`}
              onPress={() => onChange(s.date)}
              className={`rounded-full border px-3 py-1.5 ${selected ? "border-ink bg-ink" : "border-line hover:bg-ink/5 active:bg-ink/10"}`}
            >
              <Text className={`text-[12px] font-sans-md ${selected ? "text-bg" : "text-ink"}`}>{s.label}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
