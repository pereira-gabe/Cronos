import { ReactNode, createContext, useCallback, useContext, useEffect, useState } from "react";
import { Animated, Easing, Platform, View, useWindowDimensions } from "react-native";
import { useEnter, useReduceMotion } from "../motion";
import { Text } from "./ui";

type Toast = { id: number; message: string };

const ToastContext = createContext<{ toast: Toast | null; show: (message: string) => void; clear: () => void } | null>(null);

let seq = 0;

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<Toast | null>(null);
  const show = useCallback((message: string) => setToast({ id: ++seq, message }), []);
  const clear = useCallback(() => setToast(null), []);
  const value = { toast, show, clear };
  return <ToastContext.Provider value={value}>{children}</ToastContext.Provider>;
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast precisa estar dentro de <ToastProvider>");
  return ctx.show;
}

function ToastView({ message, fromTop, onDone }: { message: string; fromTop: boolean; onDone: () => void }) {
  const progress = useEnter(true, 200);
  const reduce = useReduceMotion();

  useEffect(() => {
    const timer = setTimeout(() => {
      if (reduce) {
        onDone();
        return;
      }
      Animated.timing(progress, {
        toValue: 0,
        duration: 160,
        easing: Easing.in(Easing.cubic),
        useNativeDriver: Platform.OS !== "web",
      }).start(({ finished }) => {
        if (finished) onDone();
      });
    }, 3200);
    return () => clearTimeout(timer);
  }, [progress, reduce, onDone]);

  return (
    <Animated.View
      style={{
        opacity: progress,
        transform: [{ translateY: progress.interpolate({ inputRange: [0, 1], outputRange: [fromTop ? -8 : 8, 0] }) }],
      }}
    >
      <View role="status" aria-live="polite" className="rounded-full bg-ink px-4 py-2.5 shadow-lg">
        <Text className="text-[13px] font-sans-md text-bg">{message}</Text>
      </View>
    </Animated.View>
  );
}

export function ToastHost() {
  const ctx = useContext(ToastContext);
  const wide = useWindowDimensions().width >= 768;
  if (!ctx?.toast) return null;
  return (
    <View className={`pointer-events-none absolute inset-x-0 items-center px-5 ${wide ? "top-3" : "bottom-4"}`}>
      <ToastView key={ctx.toast.id} message={ctx.toast.message} fromTop={wide} onDone={ctx.clear} />
    </View>
  );
}
