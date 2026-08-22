import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { TSafeArea, TText } from '../components/Themed';
import { Header } from '../components/Header';
import { GlassCard } from '../components/GlassCard';

const faqs = [
  { q: 'Is MADS MATHS really free?', a: 'Yes. Every feature is free. No subscriptions, no pro plan, no paywall.' },
  { q: 'Does it work offline?', a: 'Yes. Calculator, basic math solving, practice, saved history, and settings work offline.' },
  { q: 'How do I scan a math problem?', a: 'Tap the Camera tab, allow camera permission, and capture the question.' },
  { q: 'Can I chat with friends?', a: 'Yes. Add friends by username and share math problems and solutions in the chat.' },
  { q: 'Where is my data stored?', a: 'History, settings, and chats are stored locally on your device.' },
];

export default function HelpScreen() {
  const router = useRouter();
  return (
    <TSafeArea style={{ flex: 1 }}>
      <Header title="Help & Support" onBack={() => router.back()} />
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 80 }}>
        {faqs.map((f, i) => (
          <GlassCard key={i} style={{ marginBottom: 12 }}>
            <TText style={styles.question}>{f.q}</TText>
            <TText style={styles.answer}>{f.a}</TText>
          </GlassCard>
        ))}
      </ScrollView>
    </TSafeArea>
  );
}

const styles = StyleSheet.create({
  question: { fontSize: 16, fontWeight: '700', marginBottom: 8 },
  answer: { fontSize: 14, lineHeight: 20 },
});
