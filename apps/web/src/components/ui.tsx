import { ReactNode, useEffect, useState } from "react";
import { Animated, Easing, Platform, Pressable, Text as RNText, TextProps, View } from "react-native";
import type { Tone } from "../data/mock";
import { useReduceMotion } from "../motion";

export function Text({ className = "", ...props }: TextProps) {
  return <RNText {...props} className={/\bfont-(mono|sans)/.test(className) ? className : `font-sans ${className}`} />;
}

export function PageTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <View className="mb-8">
      <Text className="font-sans-sb text-[30px] leading-tight tracking-[-0.02em] text-ink">{title}</Text>
      {subtitle ? <Text className="mt-1.5 text-[15px] text-ink">{subtitle}</Text> : null}
    </View>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <View className={`rounded-2xl border border-line bg-surface ${className}`}>{children}</View>;
}

export function SectionHeader({ title, right }: { title: string; right?: ReactNode }) {
  return (
    <View className="mb-3 flex-row items-baseline justify-between">
      <Text className="font-sans-sb text-[15px] text-ink">{title}</Text>
      {right ?? null}
    </View>
  );
}

const fill = { ok: "bg-ok", warn: "bg-warn", danger: "bg-danger", ink: "bg-ink", accent: "bg-accent" };
export const toneText = { ok: "text-ok", warn: "text-warn", danger: "text-danger" };

export function Bar({ pct, tone = "ink", className = "" }: { pct: number; tone?: Tone | "ink" | "accent"; className?: string }) {
  const w = Math.min(100, Math.max(0, pct));
  return (
    <View className={`h-1.5 w-full overflow-hidden rounded-full bg-line ${className}`}>
      <View className={`h-full rounded-full ${fill[tone]}`} style={{ width: `${w}%` }} />
    </View>
  );
}

export function Badge({ label }: { label: string }) {
  const isExam = label === "Prova";
  return (
    <View className={`rounded-md px-2 py-0.5 ${isExam ? "bg-accent/10" : "bg-line/60"}`}>
      <Text className={`text-[11px] ${isExam ? "text-accent" : "text-ink"}`}>{label}</Text>
    </View>
  );
}

export function Toggle({ value, onChange }: { value: boolean; onChange: (v: boolean) => void }) {
  const reduce = useReduceMotion();
  const [progress] = useState(() => new Animated.Value(value ? 1 : 0));

  useEffect(() => {
    if (reduce) {
      progress.setValue(value ? 1 : 0);
      return;
    }
    Animated.timing(progress, {
      toValue: value ? 1 : 0,
      duration: 180,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: Platform.OS !== "web",
    }).start();
  }, [value, reduce, progress]);

  const translateX = progress.interpolate({ inputRange: [0, 1], outputRange: [0, 20] });

  return (
    <Pressable
      onPress={() => onChange(!value)}
      className={`h-[31px] w-[51px] rounded-full p-[2px] ${value ? "bg-ok" : "bg-line"}`}
    >
      <Animated.View style={{ transform: [{ translateX }] }}>
        <View className="h-[27px] w-[27px] rounded-full bg-white shadow-sm" />
      </Animated.View>
    </Pressable>
  );
}
