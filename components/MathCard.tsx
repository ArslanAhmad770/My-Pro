import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { TText } from './Themed';
import { useTheme } from '../hooks/useTheme';
import { GlassCard } from './GlassCard';
import { AnimatedButton } from './AnimatedButton';

interface MathCardProps {
  problem: string;
  onSolve?: () => void;
  onView?: () => void;
  onReply?: () => void;
  compact?: boolean;
}

export function MathCard({ problem, onSolve, onView, onReply, compact }: MathCardProps) {
  const { theme } = useTheme();
  return (
    <GlassCard style={styles.card}>
      <View style={styles.header}>
        <View style={[styles.badge, { backgroundColor: theme.accent + '20' }]}>
          <TText style={[styles.badgeText, { color: theme.accent }]}>MATH</TText>
        </View>
      </View>
      <TText style={[styles.problem, { color: theme.text }]}>{problem}</TText>
      {!compact && (
        <View style={styles.actions}>
          {onSolve && <AnimatedButton title="Solve" onPress={onSolve} variant="primary" style={styles.btn} />}
          {onView && <AnimatedButton title="View Solution" onPress={onView} variant="secondary" style={styles.btn} />}
          {onReply && <AnimatedButton title="Reply" onPress={onReply} variant="outline" style={styles.btn} />}
        </View>
      )}
    </GlassCard>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 0,
    marginVertical: 8,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
  },
  problem: {
    fontSize: 18,
    fontWeight: '600',
    lineHeight: 26,
  },
  actions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 16,
  },
  btn: {
    marginRight: 8,
    marginBottom: 8,
  },
});
