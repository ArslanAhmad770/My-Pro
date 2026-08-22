import React, { useState } from 'react';
import { ScrollView, View, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { TSafeArea, TText, TView } from '../components/Themed';
import { Header } from '../components/Header';
import { BottomNav } from '../components/BottomNav';
import { GlassCard } from '../components/GlassCard';
import { AnimatedButton } from '../components/AnimatedButton';
import { PracticeQuestionCard } from '../components/PracticeQuestion';
import { ScoreCard } from '../components/ScoreCard';
import { useTheme } from '../hooks/useTheme';
import { generatePracticeSet } from '../services/ai/tutor';
import { updatePracticeScore, incrementProblemsSolved, updateUserProfile } from '../services/storage/user';
import { PracticeQuestion, PracticeSubject, Difficulty } from '../types';
import { impact, notification } from '../utils/haptics';

const subjects: PracticeSubject[] = ['Algebra', 'Geometry', 'Calculus', 'Trigonometry', 'Statistics', 'Arithmetic'];
const difficulties: Difficulty[] = ['Easy', 'Medium', 'Hard'];

export default function PracticeScreen() {
  const { theme } = useTheme();
  const router = useRouter();
  const [subject, setSubject] = useState<PracticeSubject>('Algebra');
  const [difficulty, setDifficulty] = useState<Difficulty>('Medium');
  const [count, setCount] = useState(5);
  const [questions, setQuestions] = useState<PracticeQuestion[] | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showResults, setShowResults] = useState(false);
  const [startedAt, setStartedAt] = useState(0);

  const start = () => {
    impact('medium');
    setQuestions(generatePracticeSet(subject, difficulty, count));
    setAnswers({});
    setShowResults(false);
    setStartedAt(Date.now());
  };

  const answer = (qid: string, value: string) => {
    if (showResults) return;
    setAnswers((prev) => ({ ...prev, [qid]: value }));
  };

  const finish = async () => {
    impact('heavy');
    setShowResults(true);
    let score = 0;
    questions?.forEach((q) => {
      if (answers[q.id] === q.answer) score++;
    });
    const mistakes = (questions?.length || 0) - score;
    const accuracy = Math.round((score / (questions?.length || 1)) * 100);
    await updatePracticeScore(score);
    await updateUserProfile({ accuracy });
    await Promise.all(questions?.map((q) => incrementProblemsSolved(answers[q.id] === q.answer)) || []);
    if (score >= mistakes) notification('success');
    else notification('warning');
  };

  const reset = () => {
    setQuestions(null);
    setAnswers({});
    setShowResults(false);
  };

  return (
    <TSafeArea style={{ flex: 1 }}>
      <Header title="Practice" subtitle="Train your math muscles" onBack={() => router.back()} />
      {!questions ? (
        <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 160 }}>
          <GlassCard>
            <TText style={[styles.label, { color: theme.textSecondary }]}>Subject</TText>
            <View style={styles.chipRow}>
              {subjects.map((s) => (
                <AnimatedButton
                  key={s}
                  title={s}
                  onPress={() => setSubject(s)}
                  variant={subject === s ? 'primary' : 'ghost'}
                  style={styles.chip}
                />
              ))}
            </View>

            <TText style={[styles.label, { color: theme.textSecondary, marginTop: 16 }]}>Difficulty</TText>
            <View style={styles.chipRow}>
              {difficulties.map((d) => (
                <AnimatedButton
                  key={d}
                  title={d}
                  onPress={() => setDifficulty(d)}
                  variant={difficulty === d ? 'primary' : 'ghost'}
                  style={styles.chip}
                />
              ))}
            </View>

            <TText style={[styles.label, { color: theme.textSecondary, marginTop: 16 }]}>Questions: {count}</TText>
            <View style={styles.countRow}>
              {[3, 5, 10, 15].map((n) => (
                <AnimatedButton
                  key={n}
                  title={String(n)}
                  onPress={() => setCount(n)}
                  variant={count === n ? 'primary' : 'ghost'}
                  style={styles.countBtn}
                />
              ))}
            </View>

            <AnimatedButton title="Start Practice" onPress={start} variant="primary" style={{ marginTop: 24 }} />
          </GlassCard>
        </ScrollView>
      ) : (
        <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 200 }}>
          {showResults && (
            <ScoreCard
              score={questions.filter((q) => answers[q.id] === q.answer).length}
              total={questions.length}
              accuracy={Math.round((questions.filter((q) => answers[q.id] === q.answer).length / questions.length) * 100)}
              mistakes={questions.filter((q) => answers[q.id] !== q.answer).length}
            />
          )}
          {questions.map((q, idx) => (
            <PracticeQuestionCard
              key={q.id}
              question={q}
              index={idx}
              onAnswer={answer}
              selected={answers[q.id]}
              showResult={showResults}
            />
          ))}
          {!showResults ? (
            <AnimatedButton title="Submit" onPress={finish} variant="primary" style={{ marginTop: 12 }} />
          ) : (
            <View style={styles.resultActions}>
              <AnimatedButton title="Practice Again" onPress={start} variant="primary" style={styles.resultBtn} />
              <AnimatedButton title="Change Settings" onPress={reset} variant="ghost" style={styles.resultBtn} />
            </View>
          )}
        </ScrollView>
      )}
      <BottomNav />
    </TSafeArea>
  );
}

const styles = StyleSheet.create({
  label: { fontSize: 14, fontWeight: '600', marginBottom: 8 },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap' },
  chip: { marginRight: 8, marginBottom: 8, paddingHorizontal: 12, paddingVertical: 8 },
  countRow: { flexDirection: 'row' },
  countBtn: { marginRight: 8, paddingHorizontal: 16, paddingVertical: 8 },
  resultActions: { flexDirection: 'row', marginTop: 12 },
  resultBtn: { flex: 1, marginRight: 8 },
});
