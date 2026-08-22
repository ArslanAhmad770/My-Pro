import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { TText } from './Themed';
import { useTheme } from '../hooks/useTheme';
import { AnimatedButton } from './AnimatedButton';

interface EmptyStateProps {
  icon: string;
  title: string;
  subtitle: string;
  actionTitle?: string;
  onAction?: () => void;
}

export function EmptyState({ icon, title, subtitle, actionTitle, onAction }: EmptyStateProps) {
  const { theme } = useTheme();
  return (
    <View style={styles.container}>
      <Ionicons name={icon as any} size={64} color={theme.accentLight} />
      <TText style={styles.title}>{title}</TText>
      <TText style={[styles.subtitle, { color: theme.textSecondary }]}>{subtitle}</TText>
      {actionTitle && onAction ? (
        <AnimatedButton title={actionTitle} onPress={onAction} variant="primary" style={{ marginTop: 24 }} />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    marginTop: 16,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    marginTop: 8,
    textAlign: 'center',
  },
});
