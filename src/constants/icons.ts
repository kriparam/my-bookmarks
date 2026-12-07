import {
  Briefcase,
  Globe,
  Laptop,
  Users,
  Code2,
  MessagesSquare,
  BrainCircuit,
  Trophy,
  Rocket,
  GraduationCap,
  Palette,
  Folder,
  type LucideIcon,
} from "lucide-react";

export const CATEGORY_ICONS: Record<string, LucideIcon> = {
  briefcase: Briefcase,
  globe: Globe,
  laptop: Laptop,
  users: Users,
  code: Code2,
  messages: MessagesSquare,
  brain: BrainCircuit,
  trophy: Trophy,
  rocket: Rocket,
  graduation: GraduationCap,
  palette: Palette,
  folder: Folder,
};

export const CATEGORY_ICON_KEYS = Object.keys(CATEGORY_ICONS);

export interface ColorOption {
  key: string;
  label: string;
  /** Tailwind classes keyed by color name */
  badge: string;
  dot: string;
  soft: string;
}

export const CATEGORY_COLORS: Record<string, ColorOption> = {
  slate: { key: "slate", label: "Slate", badge: "bg-slate-500/15 text-slate-300 border-slate-500/30", dot: "bg-slate-400", soft: "bg-slate-500/10" },
  blue: { key: "blue", label: "Blue", badge: "bg-blue-500/15 text-blue-300 border-blue-500/30", dot: "bg-blue-400", soft: "bg-blue-500/10" },
  indigo: { key: "indigo", label: "Indigo", badge: "bg-indigo-500/15 text-indigo-300 border-indigo-500/30", dot: "bg-indigo-400", soft: "bg-indigo-500/10" },
  violet: { key: "violet", label: "Violet", badge: "bg-violet-500/15 text-violet-300 border-violet-500/30", dot: "bg-violet-400", soft: "bg-violet-500/10" },
  fuchsia: { key: "fuchsia", label: "Fuchsia", badge: "bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-500/30", dot: "bg-fuchsia-400", soft: "bg-fuchsia-500/10" },
  rose: { key: "rose", label: "Rose", badge: "bg-rose-500/15 text-rose-300 border-rose-500/30", dot: "bg-rose-400", soft: "bg-rose-500/10" },
  orange: { key: "orange", label: "Orange", badge: "bg-orange-500/15 text-orange-300 border-orange-500/30", dot: "bg-orange-400", soft: "bg-orange-500/10" },
  amber: { key: "amber", label: "Amber", badge: "bg-amber-500/15 text-amber-300 border-amber-500/30", dot: "bg-amber-400", soft: "bg-amber-500/10" },
  emerald: { key: "emerald", label: "Emerald", badge: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30", dot: "bg-emerald-400", soft: "bg-emerald-500/10" },
  teal: { key: "teal", label: "Teal", badge: "bg-teal-500/15 text-teal-300 border-teal-500/30", dot: "bg-teal-400", soft: "bg-teal-500/10" },
  cyan: { key: "cyan", label: "Cyan", badge: "bg-cyan-500/15 text-cyan-300 border-cyan-500/30", dot: "bg-cyan-400", soft: "bg-cyan-500/10" },
};

export const CATEGORY_COLOR_KEYS = Object.keys(CATEGORY_COLORS);

export const UNCATEGORIZED_ID = "cat-uncategorized";
export const UNCATEGORIZED_NAME = "Uncategorized";
