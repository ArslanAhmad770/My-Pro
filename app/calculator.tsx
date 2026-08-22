import React, { useState } from 'react';
import { useRouter } from 'expo-router';
import { TSafeArea, TView } from '../components/Themed';
import { Header } from '../components/Header';
import { BottomNav } from '../components/BottomNav';
import { Calculator } from '../components/Calculator';
import { useTheme } from '../hooks/useTheme';

export default function CalculatorScreen() {
  const router = useRouter();
  const { theme } = useTheme();
  const [result, setResult] = useState('');

  return (
    <TSafeArea style={{ flex: 1 }}>
      <Header title="Calculator" subtitle="Premium math tools" onBack={() => router.back()} />
      <TView style={{ flex: 1, padding: 0 }}>
        <Calculator onResult={setResult} />
      </TView>
      <BottomNav />
    </TSafeArea>
  );
}
