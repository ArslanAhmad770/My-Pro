import React from 'react';
import { Text, View, TextInput, TouchableOpacity, ScrollView, SafeAreaView, StyleSheet, TextProps, ViewProps, TextInputProps, TouchableOpacityProps, ScrollViewProps, SafeAreaViewProps } from 'react-native';
import { useTheme } from '../hooks/useTheme';

export function TText(props: TextProps) {
  const { theme } = useTheme();
  return <Text {...props} style={[{ color: theme.text, fontFamily: 'System' }, props.style]} />;
}

export function TView(props: ViewProps) {
  const { theme } = useTheme();
  return <View {...props} style={[{ backgroundColor: theme.background }, props.style]} />;
}

export function TSafeArea(props: SafeAreaViewProps) {
  const { theme } = useTheme();
  return <SafeAreaView {...props} style={[{ flex: 1, backgroundColor: theme.background }, props.style]} />;
}

export function TScroll(props: ScrollViewProps) {
  const { theme } = useTheme();
  return <ScrollView {...props} style={[{ backgroundColor: theme.background }, props.style]} />;
}

export function TInput(props: TextInputProps) {
  const { theme } = useTheme();
  return (
    <TextInput
      {...props}
      placeholderTextColor={theme.textMuted}
      style={[
        {
          color: theme.text,
          backgroundColor: theme.surface,
          borderColor: theme.border,
          borderWidth: 1,
          borderRadius: 16,
          paddingHorizontal: 16,
          paddingVertical: 14,
          fontSize: 16,
        },
        props.style,
      ]}
    />
  );
}

export function TButton(props: TouchableOpacityProps & { variant?: 'primary' | 'secondary' | 'ghost' }) {
  const { theme } = useTheme();
  const { variant = 'primary', style, ...rest } = props;
  const base = {
    primary: { backgroundColor: theme.accent },
    secondary: { backgroundColor: theme.surface2 },
    ghost: { backgroundColor: 'transparent', borderWidth: 1, borderColor: theme.border },
  }[variant];
  return (
    <TouchableOpacity
      activeOpacity={0.75}
      {...rest}
      style={[
        {
          paddingHorizontal: 20,
          paddingVertical: 14,
          borderRadius: 16,
          alignItems: 'center',
          justifyContent: 'center',
        },
        base,
        style,
      ]}
    />
  );
}
