import React, { useState } from 'react';
import { ScrollView, View, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { TSafeArea, TText, TView } from '../components/Themed';
import { Header } from '../components/Header';
import { BottomNav } from '../components/BottomNav';
import { GlassCard } from '../components/GlassCard';
import { AnimatedButton } from '../components/AnimatedButton';
import { useTheme } from '../hooks/useTheme';
import { useUser } from '../hooks/useUser';
import { impact } from '../utils/haptics';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileScreen() {
  const { theme } = useTheme();
  const router = useRouter();
  const { user, update } = useUser();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user?.name || '');

  if (!user) return null;

  const save = async () => {
    impact('light');
    await update({ name });
    setEditing(false);
  };

  const stats = [
    { label: 'Problems Solved', value: user.problemsSolved },
    { label: 'Accuracy', value: `${user.accuracy}%` },
    { label: 'Study Streak', value: `${user.streak} days` },
    { label: 'Practice Score', value: user.practiceScore },
  ];

  return (
    <TSafeArea style={{ flex: 1 }}>
      <Header title="Profile" onBack={() => router.back()} />
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 160 }}>
        <View style={styles.avatarContainer}>
          <View style={[styles.avatar, { backgroundColor: theme.accent }]}>
            <TText style={{ color: '#fff', fontSize: 40, fontWeight: '800' }}>{user.name.charAt(0).toUpperCase()}</TText>
          </View>
          {editing ? (
            <TextInput
              value={name}
              onChangeText={setName}
              style={[styles.nameInput, { color: theme.text, borderColor: theme.border, backgroundColor: theme.surface }]}
              autoFocus
            />
          ) : (
            <TText style={styles.name}>{user.name}</TText>
          )}
          <TText style={[styles.username, { color: theme.textMuted }]}>{user.username}</TText>
          <TouchableOpacity onPress={() => (editing ? save() : setEditing(true))} style={styles.editBtn}>
            <TText style={{ color: theme.accent, fontWeight: '600' }}>{editing ? 'Save' : 'Edit Profile'}</TText>
          </TouchableOpacity>
        </View>

        <GlassCard style={styles.statsCard}>
          <View style={styles.statsGrid}>
            {stats.map((s) => (
              <View key={s.label} style={styles.stat}>
                <TText style={[styles.statValue, { color: theme.accent }]}>{s.value}</TText>
                <TText style={[styles.statLabel, { color: theme.textMuted }]}>{s.label}</TText>
              </View>
            ))}
          </View>
        </GlassCard>

        <AnimatedButton title="History" onPress={() => router.push('/history')} variant="secondary" style={styles.menuBtn} />
        <AnimatedButton title="Settings" onPress={() => router.push('/settings')} variant="secondary" style={styles.menuBtn} />
        <AnimatedButton title="Help & Support" onPress={() => router.push('/help')} variant="secondary" style={styles.menuBtn} />
      </ScrollView>
      <BottomNav />
    </TSafeArea>
  );
}

const styles = StyleSheet.create({
  avatarContainer: { alignItems: 'center', marginVertical: 24 },
  avatar: { width: 100, height: 100, borderRadius: 50, alignItems: 'center', justifyContent: 'center' },
  name: { fontSize: 24, fontWeight: '800', marginTop: 16 },
  nameInput: { fontSize: 24, fontWeight: '800', marginTop: 16, borderRadius: 12, borderWidth: 1, paddingHorizontal: 16, paddingVertical: 8, textAlign: 'center' },
  username: { fontSize: 15, marginTop: 4 },
  editBtn: { marginTop: 12, padding: 8 },
  statsCard: { marginTop: 8 },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  stat: { width: '48%', alignItems: 'center', marginVertical: 12 },
  statValue: { fontSize: 26, fontWeight: '800' },
  statLabel: { fontSize: 12, marginTop: 4 },
  menuBtn: { marginTop: 12 },
});
