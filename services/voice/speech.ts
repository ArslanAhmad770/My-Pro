import * as Speech from 'expo-speech';
import { Platform } from 'react-native';

export async function speak(text: string): Promise<void> {
  if (Platform.OS === 'web' && !('speechSynthesis' in window)) return;
  try {
    await Speech.speak(text, { language: 'en', pitch: 1, rate: 1 });
  } catch {}
}

export async function stopSpeaking(): Promise<void> {
  try {
    await Speech.stop();
  } catch {}
}
