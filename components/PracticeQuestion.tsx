import React from 'react';
import { View, StyleSheet } from 'react-native';
import { TText } from './Themed';
import { useTheme } from '../hooks/useTheme';
import { GlassCard } from './GlassCard';
import { AnimatedButton } from './AnimatedButton';
import { PracticeQuestion as QuestionType } from '../types';

interface PracticeQuestionProps {
  question: QuestionType;
  index: number;
  onAnswer: (answer: string) => void;
  selected?: string;
  showResult?: boolean;
}

export function PracticeQuestionCard({ question, index, onAnswer, selected, showResult }: PracticeQuestionProps) {
  const { theme } = useTheme();
  const choices = question.choices || [question.answer, generateDistractor(question.answer)];

  return (
    <GlassCard style={styles.card}>
      <TText style={[styles.counter, { color: theme.accent }]}>Question {index + 1}</TText>
      <TText style={styles.question}>{question.question}</TText>
      <View style={styles.choices}>
        {choices.map((choice) => {
          const isSelected = selected === choice;
          const isCorrect = choice === question.answer;
          let bg = theme.surface;
          if (showResult) bg = isCorrect ? theme.success + '30' : isSelected ? theme.error + '30' : theme.surface;
          else if (isSelected) bg = theme.accent + '20';
          return (
            <AnimatedButton
              key={choice}
              title={choice}
              onPress={() => !showResult && onAnswer(choice)}
              variant="ghost"
              style={[styles.choice, { backgroundColor: bg, borderColor: showResult ? (isCorrect ? theme.success : theme.border) : theme.border }]}
            />
          );
        })}
      </View>
      {showResult && (
        <View style={[styles.explanation, { backgroundColor: theme.surface2 }]}>
          <TText style={{ color: theme.textSecondary }}>{question.explanation}</TText>
        </View>
      )}
    </GlassCard>
  );
}

function generateDistractor(answer: string): string {
  const n = parseFloat(answer);
  if (!isNaN(n)) return String(n + 1);
  return '0';
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    marginVertical: 8,
  },
  counter: {
    fontSize: 12,
    fontWeight: '800',
    marginBottom: 8,
  },
  question: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 16,
    lineHeight: 26,
  },
  choices: {
    gap: 10,
  },
  choice: {
    width: '100%',
    borderWidth: 1,
  },
  explanation: {
    marginTop: 16,
    padding: 12,
    borderRadius: 12,
  },
});
