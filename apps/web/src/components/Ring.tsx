import { View } from "react-native";
import Svg, { Circle } from "react-native-svg";
import { useTheme } from "../theme";
import { Text } from "./ui";

export function Ring({
  pct,
  size = 132,
  stroke = 12,
  label,
  sublabel,
}: {
  pct: number;
  size?: number;
  stroke?: number;
  label: string;
  sublabel?: string;
}) {
  const { colors } = useTheme();
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const w = Math.min(100, Math.max(0, pct));

  return (
    <View style={{ width: size, height: size, alignItems: "center", justifyContent: "center" }}>
      <Svg width={size} height={size} style={{ position: "absolute" }}>
        <Circle cx={size / 2} cy={size / 2} r={r} stroke={colors.line} strokeWidth={stroke} fill="none" />
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={colors.accent}
          strokeWidth={stroke}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={`${(c * w) / 100} ${c}`}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </Svg>
      <View className="items-center">
        <Text className="font-mono-sb text-[30px] leading-none tracking-[-0.02em] text-ink">{label}</Text>
        {sublabel ? <Text className="mt-1 text-[12px] text-muted">{sublabel}</Text> : null}
      </View>
    </View>
  );
}
