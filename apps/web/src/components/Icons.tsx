import Svg, { Circle, Line, Path, Rect } from "react-native-svg";

type IconProps = { size?: number; color: string };

function Base({ size = 22, color, children }: IconProps & { children: React.ReactNode }) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </Svg>
  );
}

export const SunIcon = (p: IconProps) => (
  <Base {...p}>
    <Circle cx={12} cy={12} r={4} />
    <Line x1={12} y1={2} x2={12} y2={4} />
    <Line x1={12} y1={20} x2={12} y2={22} />
    <Line x1={2} y1={12} x2={4} y2={12} />
    <Line x1={20} y1={12} x2={22} y2={12} />
    <Line x1={4.93} y1={4.93} x2={6.34} y2={6.34} />
    <Line x1={17.66} y1={17.66} x2={19.07} y2={19.07} />
    <Line x1={4.93} y1={19.07} x2={6.34} y2={17.66} />
    <Line x1={17.66} y1={6.34} x2={19.07} y2={4.93} />
  </Base>
);

export const MoonIcon = (p: IconProps) => (
  <Base {...p}>
    <Path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
  </Base>
);

export const GridIcon = (p: IconProps) => (
  <Base {...p}>
    <Rect x={3} y={3} width={7} height={7} rx={1.5} />
    <Rect x={14} y={3} width={7} height={7} rx={1.5} />
    <Rect x={14} y={14} width={7} height={7} rx={1.5} />
    <Rect x={3} y={14} width={7} height={7} rx={1.5} />
  </Base>
);

export const BookIcon = (p: IconProps) => (
  <Base {...p}>
    <Path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
    <Path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" />
  </Base>
);

export const CalendarIcon = (p: IconProps) => (
  <Base {...p}>
    <Rect x={3} y={4} width={18} height={18} rx={2} />
    <Line x1={16} y1={2} x2={16} y2={6} />
    <Line x1={8} y1={2} x2={8} y2={6} />
    <Line x1={3} y1={10} x2={21} y2={10} />
  </Base>
);

export const UserIcon = (p: IconProps) => (
  <Base {...p}>
    <Circle cx={12} cy={8} r={4} />
    <Path d="M4 21a8 8 0 0 1 16 0" />
  </Base>
);

export const ChartIcon = (p: IconProps) => (
  <Base {...p}>
    <Line x1={6} y1={20} x2={6} y2={12} />
    <Line x1={12} y1={20} x2={12} y2={5} />
    <Line x1={18} y1={20} x2={18} y2={9} />
    <Line x1={4} y1={20} x2={20} y2={20} />
  </Base>
);

export const SettingsIcon = (p: IconProps) => (
  <Base {...p}>
    <Line x1={4} y1={7} x2={20} y2={7} />
    <Circle cx={9} cy={7} r={2.25} />
    <Line x1={4} y1={17} x2={20} y2={17} />
    <Circle cx={15} cy={17} r={2.25} />
  </Base>
);

export const GraduationCapIcon = (p: IconProps) => (
  <Base {...p}>
    <Path d="M22 10 12 5 2 10l10 5 10-5Z" />
    <Path d="M6 12.5V17c0 2 3 3 6 3s6-1 6-3v-4.5" />
    <Line x1={22} y1={10} x2={22} y2={16} />
  </Base>
);

export const PlusIcon = (p: IconProps) => (
  <Base {...p}>
    <Line x1={12} y1={5} x2={12} y2={19} />
    <Line x1={5} y1={12} x2={19} y2={12} />
  </Base>
);

export const MinusIcon = (p: IconProps) => (
  <Base {...p}>
    <Line x1={5} y1={12} x2={19} y2={12} />
  </Base>
);

export const UserMinusIcon = (p: IconProps) => (
  <Base {...p}>
    <Circle cx={9} cy={8} r={4} />
    <Path d="M2 21a7 7 0 0 1 14 0" />
    <Line x1={17} y1={11} x2={23} y2={11} />
  </Base>
);
