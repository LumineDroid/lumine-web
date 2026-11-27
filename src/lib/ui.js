/**
 * Shared UI class presets.
 * Centralizing frequently reused class strings keeps styling consistent and
 * makes global changes a one-line edit.
 */

export const btnPrimary =
  "inline-flex items-center justify-center gap-2 bg-pink-500 text-white font-semibold transition-all duration-300 hover:bg-pink-600";

export const badgeSoft =
  "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold";

export const surfaceCard =
  "rounded-2xl border bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl";

/**
 * Glassmorphism presets — frosted translucent surfaces with hairline borders.
 */
export const glassSurface =
  "bg-white/80 dark:bg-slate-900/55 backdrop-blur-xl border border-white/40 dark:border-white/10";

export const glassCard = `${glassSurface} rounded-2xl shadow-xl shadow-pink-500/5`;

export const glassPanel = `${glassSurface} rounded-3xl shadow-xl shadow-pink-500/5`;
