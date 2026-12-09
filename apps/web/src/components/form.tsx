import { ComponentRef, ReactNode, forwardRef, useState } from "react";
import { Pressable, TextInput, TextInputProps, View } from "react-native";
import { useTheme } from "../theme";
import { Text } from "./ui";

export type InputRef = ComponentRef<typeof TextInput>;

type FieldProps = TextInputProps & {
  label: string;
  error?: string;
  hint?: string;
  trailing?: ReactNode;
};

export const Field = forwardRef<InputRef, FieldProps>(function Field({ label, error, hint, trailing, onFocus, onBlur, ...input }, ref) {
  const [focused, setFocused] = useState(false);
  const { colors } = useTheme();

  return (
    <View className="gap-2">
      <Text className="text-[13px] font-sans-md text-ink">{label}</Text>
      <View
        className={`flex-row items-center rounded-md border bg-surface ${error ? "border-danger" : focused ? "border-accent" : "border-line"}`}
        style={focused ? { outlineWidth: 2, outlineOffset: 1, outlineStyle: "solid", outlineColor: colors.accent } : undefined}
      >
        <TextInput
          ref={ref}
          aria-label={label}
          aria-invalid={error ? true : undefined}
          className="flex-1 px-3 py-3 font-sans text-sm text-ink placeholder:text-muted"
          onFocus={(e) => {
            setFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            onBlur?.(e);
          }}
          {...input}
        />
        {trailing}
      </View>
      {error ? (
        <Text role="alert" className="text-[13px] text-danger">
          {error}
        </Text>
      ) : hint ? (
        <Text className="text-[13px] text-ink">{hint}</Text>
      ) : null}
    </View>
  );
});

type ButtonProps = {
  label: string;
  onPress: () => void;
  loading?: boolean;
  loadingLabel?: string;
  variant?: "primary" | "secondary";
};

export function Button({ label, onPress, loading, loadingLabel, variant = "primary" }: ButtonProps) {
  const primary = variant === "primary";
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: !!loading, busy: !!loading }}
      disabled={loading}
      onPress={onPress}
      className={`items-center rounded-md px-5 py-3.5 ${
        primary ? "bg-ink hover:opacity-90 active:opacity-80" : "border border-line hover:bg-ink/5 active:bg-ink/10"
      } ${loading ? "opacity-60" : ""}`}
    >
      <Text className={`text-sm font-sans-md ${primary ? "text-bg" : "text-ink"}`}>{loading && loadingLabel ? loadingLabel : label}</Text>
    </Pressable>
  );
}

export function PrototypeNotice({ children }: { children: ReactNode }) {
  return (
    <View className="rounded-md border border-dashed border-line px-4 py-3">
      <Text className="text-[13px] leading-5 text-ink">{children}</Text>
    </View>
  );
}
