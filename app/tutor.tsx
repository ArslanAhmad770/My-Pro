import React, { useState } from 'react';
import { ScrollView, View, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { TSafeArea, TText, TInput, TView } from '../components/Themed';
import { Header } from '../components/Header';
import { BottomNav } from '../components/BottomNav';
import { GlassCard } from '../components/GlassCard';
import { AnimatedButton } from '../components/AnimatedButton';
import { useTheme } from '../hooks/useTheme';
import { tutorResponse, generateHint, TutorResponse } from '../services/ai/tutor';
import { impact } from '../utils/haptics';

const modes = ['Beginner', 'Student', 'Advanced', 'Exam Mode'] as const;

const examples = [
  'Teach me quadratic equations.',
  'Explain integration like I\'m a beginner.',
  'Give me five algebra questions.',
  'Check my answer: 2x + 3 = 7, x = 2',
  'Give me a hint but don\'t tell me the answer.',
];

export default function TutorScreen() {
  const { theme } = useTheme();
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [mode, setMode] = useState<typeof modes[number]>('Student');
  const [response, setResponse] = useState<TutorResponse | null>(null);
  const [hint, setHint] = useState('');

  const ask = () => {
    if (!query.trim()) return;
    impact('medium');
    if (/hint/.test(query.toLowerCase())) {
      setHint(generateHint(query));
      setResponse(null);
    } else {
      setResponse(tutorResponse(query, mode));
      setHint('');
    }
  };

  return (
    <TSafeArea style={{ flex: 1 }}>
      <Header title="AI Tutor" subtitle={`Mode: ${mode}`} onBack={() => router.back()} />
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 160 }}>
        <View style={styles.modeRow}>
          {modes.map((m) => (
            <AnimatedButton
              key={m}
              title={m}
              onPress={() => setMode(m)}
              variant={mode === m ? 'primary' : 'ghost'}
              style={styles.modeBtn}
            />
          ))}
        </View>

        <GlassCard>
          <TInput
            value={query}
            onChangeText={setQuery}
            placeholder="Ask the AI tutor..."
            multiline
            style={styles.input}
          />
          <AnimatedButton title="Ask Tutor" onPress={ask} variant="primary" style={{ marginTop: 12 }} />
        </GlassCard>

        <TText style={[styles.sectionTitle, { color: theme.text }]}>Examples</TText>
        {examples.map((ex) => (
          <AnimatedButton
            key={ex}
            title={ex}
            onPress={() => { setQuery(ex); ask(); }}
            variant="ghost"
            style={{ marginBottom: 8, alignItems: 'flex-start' }}
          />
        ))}

        {hint ? (
          <GlassCard style={{ marginTop: 20, borderColor: theme.warning }}>
            <TText style={[styles.hintLabel, { color: theme.warning }]}>Hint</TText>
            <TText style={{ color: theme.text }}>{hint}</TText>
          </GlassCard>
        ) : null}

        {response ? (
          <GlassCard style={{ marginTop: 20 }}>
            <TText style={[styles.resTopic, { color: theme.accent }]}>{response.topic}</TText>
            <TText style={styles.resTitle}>{response.explanation}</TText>
            <TText style={[styles.resLabel, { color: theme.textSecondary, marginTop: 12 }]}>Example:</TText>
            <TView style={[styles.exampleBox, { backgroundColor: theme.surface2 }]}>
              <TText style={{ color: theme.text, fontWeight: '600' }}>{response.example}</TText>
            </TView>
            {response.steps.map((step, idx) => (
              <TText key={idx} style={[styles.step, { color: theme.textSecondary }]}>{idx + 1}. {step}</TText>
            ))}
          </GlassCard>
        ) : null}
      </ScrollView>
      <BottomNav />
    </TSafeArea>
  );
}

const styles = StyleSheet.create({
  modeRow: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 16 },
  modeBtn: { marginRight: 8, marginBottom: 8, paddingHorizontal: 12, paddingVertical: 8 },
  input: { minHeight: 80, textAlignVertical: 'top' },
  sectionTitle: { fontSize: 18, fontWeight: '700', marginTop: 20, marginBottom: 12 },
  hintLabel: { fontSize: 12, fontWeight: '800', marginBottom: 8 },
  resTopic: { fontSize: 12, fontWeight: '800', marginBottom: 8 },
  resTitle: { fontSize: 16, fontWeight: '600', lineHeight: 24 },
  resLabel: { fontSize: 13, fontWeight: '600' },
  exampleBox: { padding: 12, borderRadius: 12, marginTop: 8 },
  step: { fontSize: 14, marginTop: 8, lineHeight: 20 },
});
