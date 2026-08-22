import { Platform } from 'react-native';

export interface OCRResult {
  text: string;
  confidence: number;
  success: boolean;
  reason?: string;
}

let tesseract: any = null;

export async function recognizeMathFromImage(uri: string): Promise<OCRResult> {
  try {
    if (Platform.OS === 'web') {
      return await recognizeWeb(uri);
    }
    // Native: real OCR service would run here (Apple Vision / ML Kit / cloud with backend).
    // We do not ship API keys in the app, so native OCR returns a graceful explanation.
    return {
      text: '',
      confidence: 0,
      success: false,
      reason: 'Native OCR requires a device model or secure backend. Please type or edit the question.',
    };
  } catch (err) {
    return {
      text: '',
      confidence: 0,
      success: false,
      reason: 'Could not read this clearly.',
    };
  }
}

async function recognizeWeb(uri: string): Promise<OCRResult> {
  try {
    if (!tesseract) {
      const Tesseract = await import('tesseract.js');
      tesseract = Tesseract;
    }
    const result = await tesseract.recognize(uri, 'eng', {
      logger: () => {},
    });
    const text = result.data.text.replace(/\n/g, ' ').trim();
    if (!text) {
      return { text: '', confidence: 0, success: false, reason: 'No text detected. Try a clearer photo.' };
    }
    return { text, confidence: result.data.confidence / 100, success: true };
  } catch (err) {
    return { text: '', confidence: 0, success: false, reason: 'Could not read this clearly. Try retaking the photo.' };
  }
}

export function suggestMathFromText(text: string): string {
  // Convert common OCR words into math symbols
  return text
    .replace(/x\^2/g, 'x^2')
    .replace(/squared/g, '^2')
    .replace(/cubed/g, '^3')
    .replace(/equals?/g, '=')
    .replace(/plus/g, '+')
    .replace(/minus/g, '-')
    .replace(/divided by/g, '/')
    .replace(/square root/g, 'sqrt')
    .replace(/\btimes\b/g, '*');
}
