import React from 'react';
import { View, StyleSheet } from 'react-native';
import { TText } from './Themed';
import { useTheme } from '../hooks/useTheme';
import { GlassCard } from './GlassCard';

interface ScoreCardProps {
  score: number;
  total: number;
  accuracy: number;
  mistakes: number;
}

export function ScoreCard({ score, total, accuracy, mistakes }: ScoreCardProps) {
  const { theme } = useTheme();
  return (
    <GlassCard style={styles.card}>
      <View style={styles.row}>
        <View style={[styles.cell, { borderRightColor: theme.divider }]}>
          <TText style={[styles.value, { color: theme.success }]}>{score}</TText>
          <TText style={[styles.label, { color: theme.textMuted }]}>Correct</TText>
        </View>
        <View style={[styles.cell, { borderRightColor: theme.divider }]}>
          <TText style={[styles.value, { color: theme.error }]}>{mistakes}</TText>
          <TText style={[styles.label, { color: theme.textMuted }]}>Mistakes</TText>
        </View>
        <View style={styles.cell}>
          <TText style={[styles.value, { color: theme.accent }]}>{accuracy}%</TText>
          <TText style={[styles.label, { color: theme.textMuted }]}>Accuracy</TText>
        </View>
      </View>
      <TText style={[styles.total, { color: theme.textSecondary }]}>Out of {total} questions</TText>
    </GlassCard>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    marginVertical: 8,
    alignItems: 'center',
  },
  row: {
    flexDirection: 'row',
    width: '100%',
  },
  cell: {
    flex: 1,
    alignItems: 'center',
    borderRightWidth: 1,
  },
  value: {
    fontSize: 28,
    fontWeight: '800',
  },
  label: {
    fontSize: 12,
    marginTop: 4,
  },
  total: {
    fontSize: 14,
    marginTop: 12,
  },
});
