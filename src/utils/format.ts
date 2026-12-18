export function formatDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function estimateReadingTime(text: string): string {
  const chineseChars = (text.match(/[\u4e00-\u9fa5]/g) || []).length;
  const englishWords = (text.replace(/[\u4e00-\u9fa5]/g, ' ').match(/[a-zA-Z0-9_]+/g) || []).length;
  const minutes = Math.max(1, Math.ceil(chineseChars / 320 + englishWords / 200));
  return `${minutes} 分钟阅读`;
}

export const ACCENT_STYLES: Record<
  string,
  {
    gradient: string;
    badge: string;
    glow: string;
    ring: string;
  }
> = {
  indigo: {
    gradient: 'from-indigo-500/20 via-sky-500/10 to-transparent',
    badge: 'bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 border-indigo-500/25',
    glow: 'from-indigo-500 to-sky-400',
    ring: 'group-hover:border-indigo-400/40',
  },
  cyan: {
    gradient: 'from-cyan-500/20 via-teal-500/10 to-transparent',
    badge: 'bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border-cyan-500/25',
    glow: 'from-cyan-400 to-blue-500',
    ring: 'group-hover:border-cyan-400/40',
  },
  emerald: {
    gradient: 'from-emerald-500/20 via-teal-500/10 to-transparent',
    badge: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/25',
    glow: 'from-emerald-400 to-cyan-400',
    ring: 'group-hover:border-emerald-400/40',
  },
  amber: {
    gradient: 'from-amber-500/20 via-orange-500/10 to-transparent',
    badge: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/25',
    glow: 'from-amber-400 to-rose-400',
    ring: 'group-hover:border-amber-400/40',
  },
  rose: {
    gradient: 'from-rose-500/20 via-fuchsia-500/10 to-transparent',
    badge: 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/25',
    glow: 'from-rose-400 to-fuchsia-500',
    ring: 'group-hover:border-rose-400/40',
  },
  violet: {
    gradient: 'from-violet-500/20 via-indigo-500/10 to-transparent',
    badge: 'bg-violet-500/15 text-violet-700 dark:text-violet-300 border-violet-500/25',
    glow: 'from-violet-400 to-fuchsia-400',
    ring: 'group-hover:border-violet-400/40',
  },
};
