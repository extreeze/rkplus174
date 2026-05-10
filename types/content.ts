export type IconName =
  | "Building2"
  | "Clock3"
  | "FileCheck2"
  | "HardHat"
  | "ShieldCheck"
  | "Sparkles"
  | "TimerReset"
  | "Wrench"
  | "Hammer"
  | "Factory"
  | "BadgeCheck"
  | "Ruler"
  | "ClipboardCheck"
  | "Phone";

export type Service = {
  title: string;
  description: string;
  icon: IconName;
  metric: string;
};

export type Advantage = {
  title: string;
  description: string;
  icon: IconName;
};

export type PortfolioProject = {
  title: string;
  type: string;
  result: string;
  image: string;
  alt: string;
};

export type Review = {
  author: string;
  role: string;
  text: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type Stat = {
  value: string;
  label: string;
};

export type Contact = {
  phone: string;
  phoneHref: string;
  email: string;
  telegram: string;
  whatsapp: string;
  address: string;
};
