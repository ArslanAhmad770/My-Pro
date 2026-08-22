import React from 'react';
import { useRouter } from 'expo-router';
import { TSafeArea } from '../components/Themed';
import { VoiceAssistant } from '../components/VoiceAssistant';
import { impact } from '../utils/haptics';

export default function VoiceScreen() {
  const router = useRouter();

  return (
    <TSafeArea style={{ flex: 1 }}>
      <VoiceAssistant
        onResult={(text) => {
          impact('medium');
          router.replace({ pathname: '/solve', params: { problem: text } });
        }}
        onCancel={() => router.back()}
        examples={[
          'solve x squared plus 5x minus 6 equals zero',
          'What is the derivative of x cubed?',
          'Explain Pythagoras theorem.',
        ]}
      />
    </TSafeArea>
  );
}
