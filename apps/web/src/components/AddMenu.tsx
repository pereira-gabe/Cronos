import { useRouter } from "expo-router";
import { ComponentRef, ComponentType, useRef, useState } from "react";
import { Animated, Modal, Pressable, StyleSheet, View, useWindowDimensions } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useEnter } from "../motion";
import { useTheme } from "../theme";
import { BookIcon, CalendarIcon, ChartIcon, PlusIcon, UserMinusIcon } from "./Icons";
import { Text } from "./ui";

type Action = { href: string; label: string; hint: string; icon: ComponentType<{ size?: number; color: string }> };

const actions: Action[] = [
  { href: "/novo/falta", label: "Registrar falta", hint: "Some uma ausência a uma disciplina", icon: UserMinusIcon },
  { href: "/novo/prazo", label: "Novo prazo", hint: "Prova, trabalho ou seminário", icon: CalendarIcon },
  { href: "/novo/avaliacao", label: "Nova avaliação", hint: "Defina o peso e lance a nota", icon: ChartIcon },
  { href: "/novo/disciplina", label: "Nova disciplina", hint: "Cadastre uma matéria do semestre", icon: BookIcon },
];

function Row({ action, onPress }: { action: Action; onPress: () => void }) {
  const { colors } = useTheme();
  const Icon = action.icon;
  return (
    <Pressable role="menuitem" onPress={onPress} className="flex-row items-center gap-3.5 rounded-xl px-3 py-3 hover:bg-ink/5 active:bg-ink/10">
      <View className="h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
        <Icon size={20} color={colors.accent} />
      </View>
      <View className="flex-1">
        <Text className="font-sans-md text-[15px] text-ink">{action.label}</Text>
        <Text className="mt-0.5 text-[13px] text-ink">{action.hint}</Text>
      </View>
    </Pressable>
  );
}

export function AddMenu({ variant }: { variant: "fab" | "nav" }) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const { colors } = useTheme();
  const trigger = useRef<ComponentRef<typeof Pressable>>(null);
  const [open, setOpen] = useState(false);
  const [anchor, setAnchor] = useState({ top: 64, right: 32 });
  const progress = useEnter(open);
  const sheet = variant === "fab";

  const close = () => setOpen(false);

  const show = () => {
    if (sheet) {
      setOpen(true);
      return;
    }
    trigger.current?.measureInWindow((x, y, w, h) => {
      setAnchor({ top: y + h + 8, right: Math.max(16, width - x - w) });
      setOpen(true);
    });
  };

  const go = (href: string) => {
    close();
    router.push(href as any);
  };

  const rows = actions.map((a) => <Row key={a.href} action={a} onPress={() => go(a.href)} />);

  return (
    <>
      {sheet ? (
        <Pressable
          ref={trigger}
          accessibilityRole="button"
          accessibilityLabel="Adicionar"
          accessibilityState={{ expanded: open }}
          onPress={show}
          className="absolute bottom-4 right-5 h-14 w-14 items-center justify-center rounded-full bg-ink shadow-lg active:opacity-80"
        >
          <PlusIcon size={24} color={colors.bg} />
        </Pressable>
      ) : (
        <Pressable
          ref={trigger}
          accessibilityRole="button"
          accessibilityLabel="Adicionar"
          accessibilityState={{ expanded: open }}
          onPress={show}
          className="flex-row items-center gap-2 rounded-md bg-ink px-3.5 py-2.5 hover:opacity-90 active:opacity-80"
        >
          <PlusIcon size={16} color={colors.bg} />
          <Text className="text-[13px] font-sans-md text-bg">Adicionar</Text>
        </Pressable>
      )}

      <Modal visible={open} transparent animationType="none" onRequestClose={close}>
        <View style={{ flex: 1, justifyContent: sheet ? "flex-end" : undefined }}>
          <Pressable accessibilityLabel="Fechar" onPress={close} style={StyleSheet.absoluteFill} />
          {sheet ? (
            <Animated.View style={[StyleSheet.absoluteFill, { backgroundColor: "rgba(0,0,0,0.4)", opacity: progress, pointerEvents: "none" }]} />
          ) : null}
          <Animated.View
            style={[
              sheet ? { width: "100%", maxWidth: 520, alignSelf: "center" } : { position: "absolute", top: anchor.top, right: anchor.right, width: 320 },
              { opacity: progress, transform: [{ translateY: progress.interpolate({ inputRange: [0, 1], outputRange: [sheet ? 32 : -6, 0] }) }] },
            ]}
          >
            {sheet ? (
              <View role="menu" className="rounded-t-3xl border-x border-t border-line bg-surface px-3 pt-3" style={{ paddingBottom: insets.bottom + 12 }}>
                <View className="mb-3 h-1 w-10 self-center rounded-full bg-line" />
                <Text className="px-3 pb-2 font-sans-sb text-[15px] text-ink">Adicionar</Text>
                {rows}
              </View>
            ) : (
              <View role="menu" className="rounded-2xl border border-line bg-surface p-2 shadow-lg">
                {rows}
              </View>
            )}
          </Animated.View>
        </View>
      </Modal>
    </>
  );
}
