import { useEffect, useLayoutEffect, useState } from "react";
import { AccessibilityInfo, Animated, Easing, Platform } from "react-native";

const prefersReducedMotion = () =>
  Platform.OS === "web" && typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function useReduceMotion() {
  const [reduce, setReduce] = useState(prefersReducedMotion);

  useEffect(() => {
    const sub = AccessibilityInfo.addEventListener("reduceMotionChanged", setReduce);
    AccessibilityInfo.isReduceMotionEnabled().then(setReduce);
    return () => sub.remove();
  }, []);

  return reduce;
}

export function useEnter(active: boolean, duration = 180) {
  const reduce = useReduceMotion();
  const [progress] = useState(() => new Animated.Value(0));

  useLayoutEffect(() => {
    progress.stopAnimation();
    if (!active) {
      progress.setValue(0);
      return;
    }
    if (reduce) {
      progress.setValue(1);
      return;
    }
    progress.setValue(0);
    Animated.timing(progress, {
      toValue: 1,
      duration,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: Platform.OS !== "web",
    }).start();
    return () => progress.stopAnimation();
  }, [active, reduce, duration, progress]);

  return progress;
}
