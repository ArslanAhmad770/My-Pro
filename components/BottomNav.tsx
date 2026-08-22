import React from 'react';
import { View, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../hooks/useTheme';
import { TText } from './Themed';
import { usePathname, useRouter } from 'expo-router';
import { impact } from '../utils/haptics';

const tabs = [
  { icon: 'home-outline', active: 'home', label: 'Home', path: '/' },
  { icon: 'color-wand-outline', active: 'color-wand', label: 'Solve', path: '/solve' },
  { icon: 'calculator-outline', active: 'calculator', label: 'Calc', path: '/calculator' },
  { icon: 'chatbubble-ellipses-outline', active: 'chatbubble-ellipses', label: 'Chats', path: '/chats' },
  { icon: 'person-outline', active: 'person', label: 'Profile', path: '/profile' },
];

export function BottomNav() {
  const { theme } = useTheme();
  const router = useRouter();
  const pathname = usePathname();

  return (
    <View style={[styles.container, { backgroundColor: theme.card, borderTopColor: theme.border }]}>
      {tabs.map((tab) => {
        const isActive = pathname === tab.path || pathname.startsWith(tab.path + '/');
        return (
          <TouchableOpacity
            key={tab.path}
            onPress={() => {
              impact('light');
              router.push(tab.path as any);
            }}
            style={styles.tab}
          >
            <Ionicons name={isActive ? (tab.active as any) : (tab.icon as any)} size={24} color={isActive ? theme.accent : theme.textMuted} />
            <TText style={[styles.label, { color: isActive ? theme.accent : theme.textMuted, fontWeight: isActive ? '700' : '500' }]}>
              {tab.label}
            </TText>
            {isActive && <View style={[styles.indicator, { backgroundColor: theme.accent }]} />}
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingTop: 10,
    paddingBottom: Platform.OS === 'ios' ? 28 : 14,
    borderTopWidth: 1,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 4,
  },
  label: {
    fontSize: 11,
    marginTop: 4,
  },
  indicator: {
    position: 'absolute',
    top: 0,
    width: 24,
    height: 3,
    borderRadius: 2,
  },
});
