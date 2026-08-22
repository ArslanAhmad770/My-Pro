import React, { useState } from 'react';
import { View, FlatList, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { TSafeArea, TText, TView } from '../components/Themed';
import { Header } from '../components/Header';
import { BottomNav } from '../components/BottomNav';
import { GlassCard } from '../components/GlassCard';
import { AnimatedButton } from '../components/AnimatedButton';
import { EmptyState } from '../components/EmptyState';
import { useTheme } from '../hooks/useTheme';
import { useHistory } from '../hooks/useHistory';
import { MathCategory } from '../types';
import { impact } from '../utils/haptics';
import { truncate, timeLabel } from '../utils/format';
import { Ionicons } from '@expo/vector-icons';

const categories: (MathCategory | 'all')[] = ['all', 'algebra', 'geometry', 'calculus', 'trigonometry', 'statistics', 'arithmetic'];

export default function HistoryScreen() {
  const { theme } = useTheme();
  const router = useRouter();
  const { items, loading, remove, toggleSave, filter, search } = useHistory();
  const [active, setActive] = useState<MathCategory | 'all'>('all');
  const [query, setQuery] = useState('');

  const setCategory = (c: MathCategory | 'all') => {
    setActive(c);
    filter(c);
  };

  const onSearch = (text: string) => {
    setQuery(text);
    if (text) search(text);
    else filter(active);
  };

  return (
    <TSafeArea style={{ flex: 1 }}>
      <Header title="History" subtitle="Saved solutions & recent problems" onBack={() => router.back()} />
      <View style={styles.searchRow}>
        <TextInput
          value={query}
          onChangeText={onSearch}
          placeholder="Search history..."
          placeholderTextColor={theme.textMuted}
          style={[styles.searchInput, { color: theme.text, backgroundColor: theme.surface, borderColor: theme.border }]}
        />
      </View>
      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={categories}
        keyExtractor={(item) => item}
        contentContainerStyle={{ paddingHorizontal: 12, paddingBottom: 8 }}
        renderItem={({ item }) => (
          <AnimatedButton
            title={item === 'all' ? 'All' : item.charAt(0).toUpperCase() + item.slice(1)}
            onPress={() => setCategory(item)}
            variant={active === item ? 'primary' : 'ghost'}
            style={styles.categoryBtn}
          />
        )}
      />

      {items.length === 0 && !loading ? (
        <EmptyState
          icon="time-outline"
          title="Your solutions will appear here"
          subtitle="Solve something and your history will be saved automatically."
          actionTitle="Solve Something"
          onAction={() => router.push('/solve')}
        />
      ) : (
        <FlatList
          data={items}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity onPress={() => router.push({ pathname: '/solve', params: { problem: item.problem } })}>
              <GlassCard style={styles.card}>
                <View style={styles.row}>
                  <View style={{ flex: 1 }}>
                    <TText style={[styles.category, { color: theme.accent }]}>{item.category.toUpperCase()}</TText>
                    <TText style={styles.problem}>{truncate(item.problem, 40)}</TText>
                    <TText style={[styles.answer, { color: theme.success }]}>{truncate(item.answer, 35)}</TText>
                    <TText style={[styles.time, { color: theme.textMuted }]}>{timeLabel(item.timestamp)}</TText>
                  </View>
                  <View>
                    <TouchableOpacity onPress={() => { toggleSave(item.id); impact('light'); }} style={styles.iconBtn}>
                      <Ionicons name={item.saved ? 'bookmark' : 'bookmark-outline'} size={22} color={item.saved ? theme.accent : theme.text} />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => { remove(item.id); impact('light'); }} style={styles.iconBtn}>
                      <Ionicons name="trash-outline" size={22} color={theme.error} />
                    </TouchableOpacity>
                  </View>
                </View>
              </GlassCard>
            </TouchableOpacity>
          )}
          contentContainerStyle={{ paddingBottom: 140 }}
        />
      )}
      <BottomNav />
    </TSafeArea>
  );
}

const styles = StyleSheet.create({
  searchRow: { paddingHorizontal: 16, marginBottom: 8 },
  searchInput: { borderRadius: 14, borderWidth: 1, paddingHorizontal: 16, paddingVertical: 10, fontSize: 14 },
  categoryBtn: { marginRight: 8, paddingHorizontal: 12, paddingVertical: 8 },
  card: { marginHorizontal: 16, marginVertical: 6 },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  category: { fontSize: 11, fontWeight: '800', marginBottom: 6 },
  problem: { fontSize: 15, fontWeight: '600' },
  answer: { fontSize: 14, fontWeight: '700', marginTop: 4 },
  time: { fontSize: 11, marginTop: 6 },
  iconBtn: { padding: 8, marginBottom: 4 },
});
