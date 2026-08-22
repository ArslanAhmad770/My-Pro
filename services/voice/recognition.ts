import { Platform } from 'react-native';
import ExpoSpeechRecognition, { useSpeechRecognitionEvent } from 'expo-speech-recognition';

export interface VoiceResult {
  text: string;
  isFinal: boolean;
  success: boolean;
  error?: string;
}

let webRecognition: any = null;

export function isVoiceSupported(): boolean {
  if (Platform.OS === 'web') {
    return typeof window !== 'undefined' && ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window);
  }
  return true;
}

export async function startVoiceRecognition(
  locale = 'en-US',
  onResult: (result: VoiceResult) => void
): Promise<void> {
  if (Platform.OS === 'web') {
    return startWebRecognition(onResult);
  }
  try {
    await ExpoSpeechRecognition.requestPermissionsAsync();
    ExpoSpeechRecognition.start({
      lang: locale,
      interimResults: true,
      maxAlternatives: 1,
      continuous: true,
    });
    useSpeechRecognitionEvent('result', (event) => {
      const result = event.results?.[0];
      onResult({
        text: result?.transcript || '',
        isFinal: event.isFinal || false,
        success: true,
      });
    });
    useSpeechRecognitionEvent('error', (event) => {
      onResult({ text: '', isFinal: true, success: false, error: event.error || 'Speech recognition error' });
    });
  } catch (err) {
    onResult({ text: '', isFinal: true, success: false, error: 'Could not start voice recognition' });
  }
}

export async function stopVoiceRecognition(): Promise<void> {
  if (Platform.OS === 'web') {
    webRecognition?.stop();
    return;
  }
  try {
    ExpoSpeechRecognition.stop();
  } catch {}
}

function startWebRecognition(onResult: (result: VoiceResult) => void): Promise<void> {
  return new Promise((resolve, reject) => {
    try {
      const SpeechRecognition =
        (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (!SpeechRecognition) {
        onResult({ text: '', isFinal: true, success: false, error: 'Web Speech API not available' });
        reject(new Error('Not supported'));
        return;
      }
      webRecognition = new SpeechRecognition();
      webRecognition.lang = 'en-US';
      webRecognition.interimResults = true;
      webRecognition.continuous = true;
      webRecognition.onresult = (event: any) => {
        const transcript = Array.from(event.results)
          .map((r: any) => r[0].transcript)
          .join('');
        const isFinal = event.results[event.results.length - 1].isFinal;
        onResult({ text: transcript, isFinal, success: true });
      };
      webRecognition.onerror = (event: any) => {
        onResult({ text: '', isFinal: true, success: false, error: event.error || 'Speech error' });
      };
      webRecognition.start();
      resolve();
    } catch (err) {
      onResult({ text: '', isFinal: true, success: false, error: 'Could not start web speech recognition' });
      reject(err);
    }
  });
}
