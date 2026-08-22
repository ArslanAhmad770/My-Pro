import React from 'react';
import { useRouter } from 'expo-router';
import { TSafeArea } from '../components/Themed';
import { CameraScanner } from '../components/CameraScanner';
import { impact } from '../utils/haptics';

export default function CameraScreen() {
  const router = useRouter();

  return (
    <TSafeArea style={{ flex: 1 }}>
      <CameraScanner
        onDetected={(question) => {
          impact('medium');
          router.replace({ pathname: '/solve', params: { problem: question } });
        }}
        onCancel={() => router.back()}
      />
    </TSafeArea>
  );
}
