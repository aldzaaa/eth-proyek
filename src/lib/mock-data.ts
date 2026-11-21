export const CATEGORY_TAG_COLORS: Record<string, string> = {
  web: "text-cyan-700 dark:text-cyan-400 border-cyan-500/30 bg-cyan-500/10",
  crypto: "text-purple-700 dark:text-purple-400 border-purple-500/30 bg-purple-500/10",
  reverse: "text-amber-700 dark:text-amber-400 border-amber-500/30 bg-amber-500/10",
  forensics: "text-rose-700 dark:text-rose-400 border-rose-500/30 bg-rose-500/10",
  osint: "text-sky-700 dark:text-sky-400 border-sky-500/30 bg-sky-500/10",
};

export const DEFAULT_CATEGORY_TAG_COLOR =
  "text-zinc-700 dark:text-zinc-300 border-zinc-300 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-800/80";

export const DIFFICULTY_COLORS: Record<string, string> = {
  Easy: "text-emerald-600 dark:text-emerald-400",
  Medium: "text-amber-600 dark:text-amber-400",
  Hard: "text-orange-600 dark:text-orange-400",
  Expert: "text-red-600 dark:text-red-400",
};

export const EVENT_CONFIG = {
  title: "ETH-0 Flag Hunt 2026",
  flagPrefix: "ETH0{",
  rateLimitSec: 5,
  startAt: "2026-09-11T08:00",
  endAt: "2026-09-12T08:00",
};
