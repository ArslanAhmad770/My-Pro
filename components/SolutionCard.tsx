import React from 'react';
import { View, ScrollView, StyleSheet, Share, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { TText } from './Themed';
import { useTheme } from '../hooks/useTheme';
import { GlassCard } from './GlassCard';
import { AnimatedButton } from './AnimatedButton';
import { MathSolution } from '../types';
import { toggleSaved } from '../services/storage/history';
import { notification } from '../utils/haptics';

interface SolutionCardProps {
  solution: MathSolution;
  onExplainAgain?: () => void;
  onSimpler?: () => void;
  onAnotherMethod?: () => void;
  onVerify?: () => void;
  onSave?: (saved: boolean) => void;
  onShare?: () => void;
  onShareWithFriend?: () => void;
  showFriendShare?: boolean;
}

export function SolutionCard({
  solution,
  onExplainAgain,
  onSimpler,
  onAnotherMethod,
  onVerify,
  onSave,
  onShare,
  onShareWithFriend,
  showFriendShare,
}: SolutionCardProps) {
  const { theme } = useTheme();

  const handleSave = async () => {
    const updated = await toggleSaved(solution.id);
    if (updated) {
      notification(updated.saved ? 'success' : 'warning');
      onSave?.(!!updated.saved);
    }
  };

  const handleShare = async () => {
    const text = `${solution.problem}\nAnswer: ${solution.answer}\n\nSolved with MADS MATHS`;
    await Share.share({ message: text });
    onShare?.();
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 120 }}>
      <GlassCard style={styles.problemCard}>
        <TText style={[styles.category, { color: theme.accent }]}>{solution.category.toUpperCase()}</TText>
        <TText style={styles.problem}>{solution.problem}</TText>
      </GlassCard>

      {solution.steps.map((step, idx) => (
        <View key={idx} style={styles.stepRow}>
          <View style={[styles.stepNumber, { backgroundColor: theme.accent }]}>
            <TText style={{ color: '#fff', fontWeight: '700', fontSize: 12 }}>{idx + 1}</TText>
          </View>
          <GlassCard level={2} style={styles.stepCard}>
            <TText style={styles.stepTitle}>{step.title}</TText>
            <TText style={[styles.stepContent, { color: theme.textSecondary }]}>{step.content}</TText>
          </GlassCard>
        </View>
      ))}

      <GlassCard style={[styles.answerCard, { borderColor: theme.success, shadowColor: theme.success }]}>
        <TText style={[styles.answerLabel, { color: theme.success }]}>FINAL ANSWER</TText>
        <TText style={styles.answer}>{solution.answer}</TText>
      </GlassCard>

      <View style={styles.actions}>
        {onExplainAgain && <AnimatedButton title="Explain Again" onPress={onExplainAgain} variant="secondary" style={styles.btn} />}
        {onSimpler && <AnimatedButton title="Simpler" onPress={onSimpler} variant="secondary" style={styles.btn} />}
        {onAnotherMethod && <AnimatedButton title="Another Method" onPress={onAnotherMethod} variant="secondary" style={styles.btn} />}
        {onVerify && <AnimatedButton title="Verify" onPress={onVerify} variant="secondary" style={styles.btn} />}
        <TouchableOpacity
          onPress={handleSave}
          style={[styles.iconBtn, { backgroundColor: theme.surface2 }]}
        >
          <Ionicons name={solution.saved ? 'bookmark' : 'bookmark-outline'} size={22} color={solution.saved ? theme.accent : theme.text} />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={handleShare}
          style={[styles.iconBtn, { backgroundColor: theme.surface2 }]}
        >
          <Ionicons name="share-outline" size={22} color={theme.text} />
        </TouchableOpacity>
      </View>

      {showFriendShare && onShareWithFriend && (
        <AnimatedButton
          title="Share with Friend"
          onPress={onShareWithFriend}
          variant="primary"
          style={{ marginTop: 12 }}
        />
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  problemCard: {
    marginHorizontal: 16,
    marginTop: 16,
  },
  category: {
    fontSize: 12,
    fontWeight: '800',
    marginBottom: 8,
  },
  problem: {
    fontSize: 22,
    fontWeight: '700',
    lineHeight: 30,
  },
  stepRow: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginTop: 12,
  },
  stepNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    marginTop: 20,
  },
  stepCard: {
    flex: 1,
  },
  stepTitle: {
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 6,
  },
  stepContent: {
    fontSize: 14,
    lineHeight: 20,
  },
  answerCard: {
    marginHorizontal: 16,
    marginTop: 20,
    borderWidth: 2,
  },
  answerLabel: {
    fontSize: 12,
    fontWeight: '800',
    marginBottom: 8,
  },
  answer: {
    fontSize: 28,
    fontWeight: '800',
  },
  actions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: 16,
    marginTop: 16,
  },
  btn: {
    marginRight: 8,
    marginBottom: 8,
  },
  iconBtn: {
    width: 46,
    height: 46,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
    marginBottom: 8,
  },
});
