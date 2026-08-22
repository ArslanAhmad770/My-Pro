import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { TText } from './Themed';
import { useTheme } from '../hooks/useTheme';
import { useRouter } from 'expo-router';
import { greeting } from '../utils/format';

interface HeaderProps {
  title?: string;
  subtitle?: string;
  showAvatar?: boolean;
  onBack?: () => void;
}

export function Header({ title, subtitle, showAvatar = true, onBack }: HeaderProps) {
  const { theme } = useTheme();
  const router = useRouter();

  return (
    <View style={[styles.container, { borderBottomColor: theme.divider }]}>
      <View style={styles.row}>
        {onBack ? (
          <TouchableOpacity onPress={onBack} style={styles.iconBtn}>
            <Ionicons name="arrow-back" size={24} color={theme.text} />
          </TouchableOpacity>
        ) : null}
        <View style={styles.text}>
          <TText style={styles.title}>{title || 'MADS MATHS'}</TText>
          {subtitle ? <TText style={[styles.subtitle, { color: theme.textSecondary }]}>{subtitle}</TText> : null}
        </View>
        <View style={styles.actions}>
          <TouchableOpacity onPress={() => router.push('/settings')} style={styles.iconBtn}>
            <Ionicons name="notifications-outline" size={24} color={theme.text} />
          </TouchableOpacity>
          {showAvatar && (
            <TouchableOpacity onPress={() => router.push('/profile')} style={[styles.avatar, { backgroundColor: theme.accent }]}>
              <TText style={{ color: '#fff', fontWeight: '700' }}>M</TText>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </View>
  );
}

export function HomeHeader() {
  const { theme } = useTheme();
  const router = useRouter();
  return (
    <View style={styles.homeContainer}>
      <View style={styles.row}>
        <View>
          <TText style={styles.homeTitle}>MADS MATHS</TText>
          <TText style={[styles.subtitle, { color: theme.textSecondary }]}>
            {greeting()} — Ready to solve something?
          </TText>
        </View>
        <View style={styles.actions}>
          <TouchableOpacity onPress={() => router.push('/settings')} style={styles.iconBtn}>
            <Ionicons name="notifications-outline" size={24} color={theme.text} />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => router.push('/profile')} style={[styles.avatar, { backgroundColor: theme.accent }]}>
            <TText style={{ color: '#fff', fontWeight: '700' }}>M</TText>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 12,
    paddingBottom: 12,
    paddingHorizontal: 20,
    borderBottomWidth: 0,
  },
  homeContainer: {
    paddingTop: 12,
    paddingBottom: 8,
    paddingHorizontal: 20,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  text: {
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
  },
  homeTitle: {
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  subtitle: {
    fontSize: 13,
    marginTop: 2,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBtn: {
    padding: 8,
    borderRadius: 12,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
});
