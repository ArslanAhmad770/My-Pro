import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { TText } from './Themed';
import { useTheme } from '../hooks/useTheme';
import { AnimatedButton } from './AnimatedButton';

interface ErrorStateProps {
  title?: string;
  subtitle?: string;
  onRetry?: () => void;
}

export function ErrorState({ title = 'Something went wrong', subtitle = 'Try again.', onRetry }: ErrorStateProps) {
  const { theme } = useTheme();
  return (
    <View style={styles.container}>
      <Ionicons name="alert-circle-outline" size={56} color={theme.error} />
      <TText style={[styles.title, { color: theme.error }]}>{title}</TText>
      <TText style={[styles.subtitle, { color: theme.textSecondary }]}>{subtitle}</TText>
      {onRetry ? (
        <AnimatedButton title="Retry" onPress={onRetry} variant="outline" style={{ marginTop: 20 }} />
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
