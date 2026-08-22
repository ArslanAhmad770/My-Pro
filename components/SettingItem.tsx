import React from 'react';
import { View, TouchableOpacity, StyleSheet, Switch } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { TText } from './Themed';
import { useTheme } from '../hooks/useTheme';

interface SettingItemProps {
  icon: string;
  title: string;
  subtitle?: string;
  value?: boolean;
  onValueChange?: (value: boolean) => void;
  onPress?: () => void;
  destructive?: boolean;
  chevron?: boolean;
}

export function SettingItem({ icon, title, subtitle, value, onValueChange, onPress, destructive, chevron }: SettingItemProps) {
  const { theme } = useTheme();
  const color = destructive ? theme.error : theme.accent;
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      style={[styles.row, { backgroundColor: theme.surface, borderBottomColor: theme.divider }]}
    >
      <View style={[styles.icon, { backgroundColor: color + '15' }]}>
        <Ionicons name={icon as any} size={22} color={color} />
      </View>
      <View style={styles.info}>
        <TText style={[styles.title, { color: destructive ? theme.error : theme.text }]}>{title}</TText>
        {subtitle ? <TText style={[styles.subtitle, { color: theme.textMuted }]}>{subtitle}</TText> : null}
      </View>
      {onValueChange !== undefined ? (
        <Switch value={value} onValueChange={onValueChange} trackColor={{ false: theme.surface3, true: theme.accent }} thumbColor="#fff" />
      ) : (
        chevron !== false && <Ionicons name="chevron-forward" size={20} color={theme.textMuted} />
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
  },
  icon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  info: {
    flex: 1,
    marginLeft: 14,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
  },
  subtitle: {
    fontSize: 13,
    marginTop: 2,
  },
});
