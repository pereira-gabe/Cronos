import { Pressable } from "react-native";
import { useTheme } from "../theme";
import { MoonIcon, SunIcon } from "./Icons";
import { Text } from "./ui";

type Props = {
  variant?: "text" | "icon";
};

export function ThemeToggle({ variant = "text" }: Props) {
  const { scheme, colors, toggle } = useTheme();
  const toDark = scheme === "light";
  const label = toDark ? "Mudar para o tema escuro" : "Mudar para o tema claro";

  if (variant === "icon") {
    return (
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={label}
        onPress={toggle}
        hitSlop={4}
        className="h-11 w-11 items-center justify-center rounded-full hover:bg-ink/5 active:bg-ink/10"
      >
        {toDark ? <MoonIcon color={colors.ink} /> : <SunIcon color={colors.ink} />}
      </Pressable>
    );
  }

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={toggle}
      className="rounded-md border border-line px-3 py-1.5 hover:bg-ink/5"
    >
      <Text className="text-[11px] text-ink">{toDark ? "Tema escuro" : "Tema claro"}</Text>
    </Pressable>
  );
}
