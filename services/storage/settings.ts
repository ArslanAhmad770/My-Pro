import AsyncStorage from '@react-native-async-storage/async-storage';
import { AppSettings } from '../../types';

const SETTINGS_KEY = '@mads:settings';

export const defaultSettings: AppSettings = {
  theme: 'system',
  notifications: true,
  haptics: true,
  language: 'en',
  sound: true,
  onboarded: false,
};

export async function getSettings(): Promise<AppSettings> {
  const raw = await AsyncStorage.getItem(SETTINGS_KEY);
  if (!raw) return defaultSettings;
  try {
    return { ...defaultSettings, ...JSON.parse(raw) };
  } catch {
    return defaultSettings;
  }
}

export async function updateSettings(partial: Partial<AppSettings>): Promise<AppSettings> {
  const current = await getSettings();
  const next = { ...current, ...partial };
  await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(next));
  return next;
}

export async function markOnboarded(): Promise<void> {
  await updateSettings({ onboarded: true });
}

export async function isOnboarded(): Promise<boolean> {
  const settings = await getSettings();
  return settings.onboarded;
}
