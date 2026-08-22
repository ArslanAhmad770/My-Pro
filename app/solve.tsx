import React, { useState, useEffect } from 'react';
import { View, StyleSheet, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { TSafeArea, TText, TInput, TView } from '../components/Themed';
import { Header } from '../components/Header';
import { BottomNav } from '../components/BottomNav';
import { AnimatedButton } from '../components/AnimatedButton';
import { GlassCard } from '../components/GlassCard';
import { SolutionCard } from '../components/SolutionCard';
import { LoadingState } from '../components/LoadingState';
import { useTheme } from '../hooks/useTheme';
import { useMathSolver } from '../hooks/useMathSolver';
import { impact } from '../utils/haptics';

const examples = [
  'Solve 2x² + 5x - 3 = 0',
  'What is 25% of 800?',
  'Derivative of sin x',
  'Integrate 2x',
  'Mean of 4, 8, 12',
  'Pythagoras 3 4',
  'Convert 5 km to meters',
];

export default function SolveScreen() {
  const { theme } = useTheme();
  const router = useRouter();
  const params = useLocalSearchParams();
  const [query, setQuery] = useState((params.problem as string) || '');
  const { solve, solution, loading, setSolution, simpler, anotherMethod, verify } = useMathSolver();

  useEffect(() => {
    if (params.problem) {
      solve(params.problem as string);
    }
  }, [params.problem, solve]);

  const handleSolve = async () => {
    if (!query.trim()) return;
    impact('medium');
    await solve(query);
  };

  const shareWithFriend = () => {
    if (!solution) return;
    router.push({ pathname: '/chats', params: { shareSolution: solution.id, problem: solution.problem, answer: solution.answer } });
  };

  return (
    <TSafeArea style={{ flex: 1 }}>
      <Header title="Math Solver" subtitle="Type, scan, or speak" onBack={() => router.back()} />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        {!solution && !loading ? (
          <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 140 }}>
            <GlassCard>
              <TText style={[styles.label, { color: theme.textSecondary }]}>Ask MADS AI anything</TText>
              <TInput
                value={query}
                onChangeText={setQuery}
                placeholder="e.g. solve x² - 4 = 0"
                multiline
                style={styles.input}
              />
              <AnimatedButton title="Solve" onPress={handleSolve} variant="primary" style={{ marginTop: 12 }} />
            </GlassCard>

            <TText style={[styles.sectionTitle, { color: theme.text, marginTop: 20 }]}>Examples</TText>
            {examples.map((ex) => (
              <AnimatedButton
                key={ex}
                title={ex}
                onPress={() => { setQuery(ex); }}
                variant="ghost"
                style={{ marginBottom: 8, alignItems: 'flex-start' }}
              />
            ))}
          </ScrollView>
        ) : loading ? (
          <LoadingState title="Solving..." steps={['Reading problem...', 'Understanding...', 'Calculating...', 'Checking...', 'Ready!']} currentStep={2} />
        ) : solution ? (
          <SolutionCard
            solution={solution}
            onExplainAgain={() => setSolution({ ...solution })}
            onSimpler={() => simpler(solution)}
            onAnotherMethod={() => anotherMethod(solution)}
            onVerify={() => verify(solution)}
            showFriendShare
            onShareWithFriend={shareWithFriend}
          />
        ) : null}
      </KeyboardAvoidingView>
      <BottomNav />
    </TSafeArea>
  );
}

const styles = StyleSheet.create({
  label: { fontSize: 14, marginBottom: 8 },
  input: { minHeight: 80, textAlignVertical: 'top' },
  sectionTitle: { fontSize: 18, fontWeight: '700', marginBottom: 12 },
});
