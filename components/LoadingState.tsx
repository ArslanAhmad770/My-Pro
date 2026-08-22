import React from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withRepeat, withTiming, Easing } from 'react-native-reanimated';
import { TText } from './Themed';
import { useTheme } from '../hooks/useTheme';

interface LoadingStateProps {
  title?: string;
  subtitle?: string;
  steps?: string[];
  currentStep?: number;
}

export function LoadingState({ title = 'Solving...', subtitle, steps, currentStep = 0 }: LoadingStateProps) {
  const { theme } = useTheme();
  const pulse = useSharedValue(1);
  pulse.value = withRepeat(
    withTiming(1.3, { duration: 1000, easing: Easing.inOut(Easing.ease) }),
    -1,
    true
  );
  const pulseStyle = useAnimatedStyle(() => ({ transform: [{ scale: pulse.value }] }));

  const displaySteps = steps || ['Reading problem...', 'Understanding...', 'Calculating...', 'Checking...', 'Ready!'];

  return (
    <View style={styles.center}>
      <Animated.View style={[styles.dot, { backgroundColor: theme.accent }, pulseStyle]} />
      <ActivityIndicator color={theme.accent} style={{ marginTop: 24 }} size="large" />
      <TText style={[styles.title, { marginTop: 20 }]}>{title}</TText>
      {subtitle ? <TText style={[styles.subtitle, { color: theme.textSecondary }]}>{subtitle}</TText> : null}
      <View style={styles.steps}>
        {displaySteps.map((s, i) => (
          <TText
            key={s}
            style={[
              styles.step,
              { color: i <= currentStep ? theme.accentLight : theme.textMuted },
              i === currentStep && { fontWeight: '700' },
            ]}
          >
            {i <= currentStep ? '✓' : '○'} {s}
          </TText>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
  dot: {
    width: 24,
    height: 24,
    borderRadius: 12,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
  },
  subtitle: {
    fontSize: 14,
    marginTop: 8,
    textAlign: 'center',
  },
  steps: {
    marginTop: 24,
    alignSelf: 'stretch',
  },
  step: {
    fontSize: 14,
    paddingVertical: 6,
    textAlign: 'center',
  },
});
