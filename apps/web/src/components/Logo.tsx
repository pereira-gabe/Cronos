import FullLogo from "../../assets/logo/logo.svg";
import Mark from "../../assets/logo/mark.svg";
import { brand, useTheme } from "../theme";

type Props = {
  size?: number;
  variant?: "mark" | "full";
};

export function Logo({ size = 24, variant = "mark" }: Props) {
  const { scheme } = useTheme();
  const { ink, accent } = brand[scheme];
  const Svg = variant === "full" ? FullLogo : Mark;
  return <Svg width={size} height={size} ink={ink} accent={accent} accessibilityLabel="Cronos" />;
}
