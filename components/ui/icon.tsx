import {
  BadgeCheck,
  Building2,
  ClipboardCheck,
  Clock3,
  Factory,
  FileCheck2,
  Hammer,
  HardHat,
  Phone,
  Ruler,
  ShieldCheck,
  Sparkles,
  TimerReset,
  Wrench
} from "lucide-react";
import type { IconName } from "@/types/content";

const icons = {
  BadgeCheck,
  Building2,
  ClipboardCheck,
  Clock3,
  Factory,
  FileCheck2,
  Hammer,
  HardHat,
  Phone,
  Ruler,
  ShieldCheck,
  Sparkles,
  TimerReset,
  Wrench
};

type IconProps = {
  name: IconName;
  className?: string;
  strokeWidth?: number;
};

export function Icon({ name, className, strokeWidth = 1.8 }: IconProps) {
  const Component = icons[name];

  return <Component aria-hidden="true" className={className} strokeWidth={strokeWidth} />;
}
