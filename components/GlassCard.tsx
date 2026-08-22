import React from 'react';
import { View, ViewStyle } from 'react-native';
import { useTheme } from '../hooks/useTheme';

export function GlassCard({ children, style, level = 1 }: { children: React.ReactNode; style?: ViewStyle; level?: 1 | 2 }) {
  const { theme } = useTheme();
  const bg = level === 1 ? theme.card : theme.surface2;
  return (
    <View
      style={[
        {
          backgroundColor: bg,
          borderRadius: 24,
          borderWidth: 1,
          borderColor: theme.border,
          padding: 20,
          shadowColor: theme.accent,
          shadowOffset: { width: 0, height: 8 },
          shadowOpacity: 0.12,
          shadowRadius: 24,
          elevation: 8,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}
