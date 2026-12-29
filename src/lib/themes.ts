export type ThemeKey = "moss" | "slate" | "midnight" | "warm";

export interface PortfolioTheme {
  key: ThemeKey;
  name: string;
  description: string;
  plusOnly: boolean;
  pageClass: string;
  accentClass: string;
  mutedClass: string;
  cardClass: string;
  pillClass: string;
  btnClass: string;
}

export const THEMES: Record<ThemeKey, PortfolioTheme> = {
  moss: {
    key: "moss",
    name: "Moss (Default)",
    description: "Clean cream paper with forest-green accents",
    plusOnly: false,
    pageClass: "bg-[#f7f7f1] text-[#17211d]",
    accentClass: "text-[#2e604d]",
    mutedClass: "text-[#66736a]",
    cardClass: "bg-white border border-[#e5e8df]",
    pillClass: "bg-white border border-[#e5e8df] text-[#17211d]",
    btnClass: "bg-[#2e604d] text-white",
  },
  slate: {
    key: "slate",
    name: "Slate",
    description: "Crisp cool-gray surface with deep navy accents",
    plusOnly: true,
    pageClass: "bg-slate-100 text-slate-900",
    accentClass: "text-slate-700",
    mutedClass: "text-slate-600",
    cardClass: "bg-white border border-slate-200",
    pillClass: "bg-white border border-slate-200 text-slate-800",
    btnClass: "bg-slate-900 text-white",
  },
  midnight: {
    key: "midnight",
    name: "Midnight",
    description: "Dark slate canvas with electric lime highlights",
    plusOnly: true,
    pageClass: "bg-slate-950 text-slate-50",
    accentClass: "text-[#d9f27a]",
    mutedClass: "text-slate-400",
    cardClass: "bg-slate-900 border border-slate-800",
    pillClass: "bg-slate-900 border border-slate-800 text-slate-200",
    btnClass: "bg-[#d9f27a] !text-slate-950",
  },
  warm: {
    key: "warm",
    name: "Warm Sand",
    description: "Editorial warm sand with amber accents",
    plusOnly: true,
    pageClass: "bg-[#fdf8f3] text-[#291d14]",
    accentClass: "text-amber-700",
    mutedClass: "text-[#786252]",
    cardClass: "bg-white border border-amber-200/70",
    pillClass: "bg-white border border-amber-200/70 text-[#291d14]",
    btnClass: "bg-amber-700 text-white",
  },
};

export function getTheme(key?: string | null): PortfolioTheme {
  if (key && key in THEMES) return THEMES[key as ThemeKey];
  return THEMES.moss;
}
