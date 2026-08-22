import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { useTheme } from '../hooks/useTheme';
import { impact } from '../utils/haptics';

interface AnimatedButtonProps {
  title: string;
  onPress: () => void;
  style?: ViewStyle;
  variant?: 'primary' | 'secondary' | 'outline';
  icon?: React.ReactNode;
  disabled?: boolean;
}

export function AnimatedButton({ title, onPress, style, variant = 'primary', icon, disabled }: AnimatedButtonProps) {
  const { theme } = useTheme();
  const scale = useSharedValue(1);
  const animatedStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  const handlePress = () => {
    if (disabled) return;
    impact('light');
    scale.value = withSpring(0.95, { stiffness: 400 }, () => {
      scale.value = withSpring(1);
    });
    onPress();
  };

  const bg = {
    primary: { backgroundColor: theme.accent },
    secondary: { backgroundColor: theme.surface2 },
    outline: { backgroundColor: 'transparent', borderWidth: 1, borderColor: theme.border },
  }[variant];

  const textColor = variant === 'primary' ? '#FFFFFF' : theme.text;

  return (
    <Animated.View style={[animatedStyle, style]}>
      <TouchableOpacity
        activeOpacity={0.8}
        disabled={disabled}
        onPress={handlePress}
        style={[styles.button, bg, { opacity: disabled ? 0.5 : 1 }]}
      >
        {icon}
        <Text style={[styles.text, { color: textColor, marginLeft: icon ? 8 : 0 }]}>{title}</Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 22,
    paddingVertical: 14,
    borderRadius: 18,
  },
  text: {
    fontWeight: '600',
    fontSize: 15,
  },
});
