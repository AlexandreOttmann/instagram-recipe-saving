import React from "react";
import Svg, { Circle, Path, Rect } from "react-native-svg";

type Props = { size?: number; color?: string };

const C = (color?: string) => color ?? "#1a1612";

export const SearchIcon = ({ size = 18, color }: Props) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Circle cx={11} cy={11} r={7} stroke={C(color)} strokeWidth={1.8} />
    <Path d="m20 20-3.5-3.5" stroke={C(color)} strokeWidth={1.8} strokeLinecap="round" />
  </Svg>
);

export const PlusIcon = ({ size = 24, color }: Props) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M12 5v14M5 12h14" stroke={C(color)} strokeWidth={2} strokeLinecap="round" />
  </Svg>
);

export const BackIcon = ({ size = 20, color }: Props) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d="m14 6-6 6 6 6"
      stroke={C(color)}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

export const BookmarkIcon = ({
  size = 16,
  color,
  filled = false,
}: Props & { filled?: boolean }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? C(color) : "none"}>
    <Path
      d="M6 4h12v18l-6-4-6 4V4Z"
      stroke={C(color)}
      strokeWidth={1.7}
      strokeLinejoin="round"
    />
  </Svg>
);

export const ShareIcon = ({ size = 18, color }: Props) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d="M12 4v12m0-12 4 4m-4-4-4 4M5 14v4a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4"
      stroke={C(color)}
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

export const MoreIcon = ({ size = 18, color }: Props) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill={C(color)}>
    <Circle cx={5} cy={12} r={1.8} />
    <Circle cx={12} cy={12} r={1.8} />
    <Circle cx={19} cy={12} r={1.8} />
  </Svg>
);

export const FilterIcon = ({ size = 14, color }: Props) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d="M3 6h18M6 12h12M10 18h4"
      stroke={C(color)}
      strokeWidth={1.8}
      strokeLinecap="round"
    />
  </Svg>
);

export const ClipIcon = ({ size = 16, color }: Props) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Rect x={7} y={3} width={10} height={3} rx={1} stroke={C(color)} strokeWidth={1.7} />
    <Rect x={5} y={6} width={14} height={15} rx={2} stroke={C(color)} strokeWidth={1.7} />
  </Svg>
);

export const SparkleIcon = ({ size = 14, color }: Props) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill={C(color)}>
    <Path d="M12 2 14 9l7 2-7 2-2 7-2-7-7-2 7-2z" />
  </Svg>
);

export const ClockIcon = ({ size = 14, color }: Props) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Circle cx={12} cy={12} r={9} stroke={C(color)} strokeWidth={1.7} />
    <Path
      d="M12 7v5l3 2"
      stroke={C(color)}
      strokeWidth={1.7}
      strokeLinecap="round"
    />
  </Svg>
);

export const MinusIcon = ({ size = 18, color }: Props) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M5 12h14" stroke={C(color)} strokeWidth={2.2} strokeLinecap="round" />
  </Svg>
);

export const PlusSmIcon = ({ size = 18, color }: Props) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d="M12 5v14M5 12h14"
      stroke={C(color)}
      strokeWidth={2.2}
      strokeLinecap="round"
    />
  </Svg>
);

export const InstagramIcon = ({ size = 14, color }: Props) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill={C(color)}>
    <Path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Zm5-3a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z" />
  </Svg>
);

export const PlayIcon = ({ size = 16, color }: Props) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill={C(color)}>
    <Path d="M8 5v14l11-7L8 5Z" />
  </Svg>
);
