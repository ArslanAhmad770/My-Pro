import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { TText } from './Themed';
import { useTheme } from '../hooks/useTheme';
import { Friend } from '../types';
import { GlassCard } from './GlassCard';

interface FriendCardProps {
  friend: Friend;
  onPress?: () => void;
  onRemove?: () => void;
  onBlock?: () => void;
}

export function FriendCard({ friend, onPress, onRemove, onBlock }: FriendCardProps) {
  const { theme } = useTheme();
  return (
    <TouchableOpacity activeOpacity={0.8} onPress={onPress}>
      <GlassCard style={styles.card}>
        <View style={styles.row}>
          <View style={[styles.avatar, { backgroundColor: theme.accent }]}>
            <TText style={{ color: '#fff', fontWeight: '700', fontSize: 18 }}>
              {friend.displayName.charAt(0).toUpperCase()}
            </TText>
          </View>
          <View style={styles.info}>
            <TText style={styles.name}>{friend.displayName}</TText>
            <TText style={[styles.username, { color: theme.textMuted }]}>@{friend.username}</TText>
            <TText style={[styles.status, { color: friend.online ? theme.success : theme.textMuted }]}>
              {friend.online ? '● Online' : friend.lastSeen ? `Last seen recently` : 'Offline'}
            </TText>
          </View>
          <View style={styles.actions}>
            {onRemove && (
              <TouchableOpacity onPress={onRemove} style={styles.iconBtn}>
                <Ionicons name="person-remove-outline" size={22} color={theme.error} />
              </TouchableOpacity>
            )}
            {onBlock && (
              <TouchableOpacity onPress={onBlock} style={styles.iconBtn}>
                <Ionicons name="shield-outline" size={22} color={theme.warning} />
              </TouchableOpacity>
            )}
          </View>
        </View>
      </GlassCard>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    marginVertical: 6,
    padding: 14,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  info: {
    flex: 1,
    marginLeft: 14,
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
  },
  username: {
    fontSize: 13,
    marginTop: 2,
  },
  status: {
    fontSize: 12,
    marginTop: 2,
  },
  actions: {
    flexDirection: 'row',
  },
  iconBtn: {
    padding: 8,
    marginLeft: 4,
  },
});
