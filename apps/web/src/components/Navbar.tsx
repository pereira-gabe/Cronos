import { Link, usePathname } from "expo-router";
import { ComponentType } from "react";
import { Pressable, View, useWindowDimensions } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { semester } from "../data/mock";
import { useTheme } from "../theme";
import { BookIcon, CalendarIcon, ChartIcon, GridIcon, SettingsIcon } from "./Icons";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";
import { Text } from "./ui";

type Item = { href: string; label: string; icon: ComponentType<{ size?: number; color: string }> };

const items: Item[] = [
  { href: "/", label: "Visão geral", icon: GridIcon },
  { href: "/disciplinas", label: "Disciplinas", icon: BookIcon },
  { href: "/calendario", label: "Calendário", icon: CalendarIcon },
  { href: "/notas", label: "Notas", icon: ChartIcon },
  { href: "/configuracoes", label: "Configurações", icon: SettingsIcon },
];

const isActive = (path: string, href: string) => (href === "/" ? path === "/" : path.startsWith(href));

export function Brand() {
  return (
    <View className="flex-row items-center gap-3">
      <Logo size={22} />
      <Text className="font-mono-bd text-lg tracking-tight text-ink">cronos</Text>
    </View>
  );
}

/* desktop and tablets */
export function TopNav() {
  const path = usePathname();
  // const showSemester = useWindowDimensions().width >= 960;

  return (
    <View className="border-b border-line bg-surface">
      <View role="navigation" aria-label="Principal" className="h-14 w-full max-w-[1080px] flex-row items-center self-center px-8">
        <View className="mr-8">
          <Brand />
        </View>
        <View className="flex-1 flex-row items-center gap-6">
          {items.map((it) => {
            const active = isActive(path, it.href);
            return (
              <Link key={it.href} href={it.href as any} asChild>
                <Pressable
                  accessibilityRole="link"
                  aria-current={active ? "page" : undefined}
                  className="py-2"
                >
                  <Text className={`text-[14px] ${active ? "font-mono-sb text-ink" : "text-muted"}`}>{it.label}</Text>
                </Pressable>
              </Link>
            );
          })}
        </View>
        <View className="flex-row items-center gap-5">
          {/* {showSemester ? <Text className="text-[11px] text-muted">Semestre {semester.label}</Text> : null} */}
          <ThemeToggle variant="icon" />
        </View>
      </View>
    </View>
  );
}

export function MobileHeader() {
  const insets = useSafeAreaInsets();
  return (
    <View className="border-b border-line bg-surface" style={{ paddingTop: insets.top }}>
      <View className="h-14 flex-row items-center justify-between pl-5 pr-3">
        <Brand />
        <ThemeToggle variant="icon" />
      </View>
    </View>
  );
}

/* only mobile */
export function TabBar() {
  const path = usePathname();
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();

  return (
    <View role="navigation" aria-label="Principal" className="border-t border-line bg-surface" style={{ paddingBottom: insets.bottom }}>
      <View className="flex-row">
        {items.map((it) => {
          const active = isActive(path, it.href);
          const Icon = it.icon;
          return (
            <Link key={it.href} href={it.href as any} asChild>
              <Pressable
                accessibilityRole="link"
                accessibilityLabel={it.label}
                aria-current={active ? "page" : undefined}
                className="min-h-[56px] flex-1 items-center justify-center gap-1 py-2 active:bg-ink/5"
              >
                <View className={`absolute top-0 h-0.5 w-8 rounded-b-full ${active ? "bg-accent" : "bg-transparent"}`} />
                <Icon size={22} color={active ? colors.accent : colors.muted} />
              </Pressable>
            </Link>
          );
        })}
      </View>
    </View>
  );
}
