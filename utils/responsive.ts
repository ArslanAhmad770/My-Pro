import { Dimensions, PixelRatio } from 'react-native';

const { width, height } = Dimensions.get('window');

export const screen = { width, height };

export function s(size: number): number {
  return PixelRatio.roundToNearestPixel(size);
}

export function hp(percent: number): number {
  return PixelRatio.roundToNearestPixel((height * percent) / 100);
}

export function wp(percent: number): number {
  return PixelRatio.roundToNearestPixel((width * percent) / 100);
}

export const isTablet = Math.min(width, height) >= 600;
