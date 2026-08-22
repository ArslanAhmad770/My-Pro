import { ColorSchemeName } from 'react-native';

export type ThemeMode = 'dark' | 'light' | 'system';

export const brand = {
  violet: '#7C3AED',
  violetLight: '#A78BFA',
  violetDark: '#5B21B6',
  electric: '#8B5CF6',
  purple: '#6D28D9',
  pink: '#EC4899',
  cyan: '#06B6D4',
  teal: '#14B8A6',
  amber: '#F59E0B',
  rose: '#F43F5E',
  emerald: '#10B981',
  sky: '#0EA5E9',
};

export const dark = {
  key: 'dark' as const,
  background: '#0B0B1E',
  surface: '#141428',
  surface2: '#1E1E3A',
  surface3: '#29294D',
  card: '#16162E',
  glass: 'rgba(22,22,46,0.72)',
  border: 'rgba(124,58,237,0.22)',
  divider: 'rgba(255,255,255,0.08)',
  text: '#F8FAFC',
  textSecondary: '#94A3B8',
  textMuted: '#64748B',
  accent: brand.violet,
  accentLight: brand.violetLight,
  accentDark: brand.violetDark,
  success: brand.emerald,
  warning: brand.amber,
  error: brand.rose,
  info: brand.sky,
  gradientStart: '#1E1B4B',
  gradientEnd: '#0B0B1E',
};

export const light = {
  key: 'light' as const,
  background: '#F5F3FF',
  surface: '#FFFFFF',
  surface2: '#EDE9FE',
  surface3: '#DDD6FE',
  card: '#FFFFFF',
  glass: 'rgba(255,255,255,0.82)',
  border: 'rgba(124,58,237,0.18)',
  divider: 'rgba(15,23,42,0.08)',
  text: '#0F172A',
  textSecondary: '#475569',
  textMuted: '#64748B',
  accent: brand.violet,
  accentLight: '#8B5CF6',
  accentDark: '#5B21B6',
  success: '#059669',
  warning: '#D97706',
  error: '#E11D48',
  info: '#0284C7',
  gradientStart: '#EDE9FE',
  gradientEnd: '#F5F3FF',
};

export type Theme = typeof dark;

export function getTheme(mode: ThemeMode, system: ColorSchemeName): Theme {
  if (mode === 'system') return system === 'light' ? light : dark;
  return mode === 'light' ? light : dark;
}

export function getOpposite(theme: Theme): Theme {
  return theme.key === 'dark' ? light : dark;
}
