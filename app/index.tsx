import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, FlatList, RefreshControl } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { TSafeArea, TText, TView, TInput } from '../components/Themed';
import { HomeHeader } from '../components/Header';
import { GlassCard } from '../components/GlassCard';
import { AnimatedButton } from '../components/AnimatedButton';
import { BottomNav } from '../components/BottomNav';
import { useTheme } from '../hooks/useTheme';
import { useMathSolver } from '../hooks/useMathSolver';
import { useHistory } from '../hooks/useHistory';
import { useUser } from '../hooks/useUser';
import { MathSolution } from '../types';
import { impact } from '../utils/haptics';
import { truncate, timeLabel } from '../utils/format';
import { LinearGradient } from 'expo-linear-gradient';

const tools = [
  { icon: 'color-wand', label: 'AI Solver', path: '/solve' },
  { icon: 'camera', label: 'Camera', path: '/camera' },
  { icon: 'mic', label: 'Voice', path: '/voice' },
  { icon: 'calculator', label: 'Calculator', path: '/calculator' },
  { icon: 'school', label: 'AI Tutor', path: '/tutor' },
  { icon: 'fitness', label: 'Practice', path: '/practice' },
];

export default function HomeScreen() {
  const { theme, isDark } = useTheme();
  const router = useRouter();
  const [query, setQuery] = useState('');
  const { solve, solution, loading } = useMathSolver();
  const { items: recent, refresh: refreshHistory } = useHistory();
  const { user } = useUser();
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = async () => {
    setRefreshing(true);
    await refreshHistory();
    setRefreshing(false);
  };

  const handleQuickSolve = async () => {
    if (!query.trim()) return;
    impact('medium');
    await solve(query);
    router.push({ pathname: '/solve', params: { result: '1' } });
  };

  return (
    <TSafeArea style={{ flex: 1 }}>
      <HomeHeader />
      <FlatList
        data={recent.slice(0, 5)}
        keyExtractor={(item) => item.id}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={theme.accent} />}
        ListHeaderComponent={
          <View>
            <LinearGradient
              colors={isDark ? [theme.surface, theme.background] : [theme.gradientStart, theme.gradientEnd]}
              style={styles.hero}
            >
              <TText style={styles.heroTitle}>What are you solving today?</TText>
              <TView style={styles.inputWrapper}>
                <TInput
                  placeholder="Ask MADS AI anything..."
                  value={query}
                  onChangeText={setQuery}
                  style={styles.heroInput}
                />
                <TouchableOpacity onPress={handleQuickSolve} style={[styles.goBtn, { backgroundColor: theme.accent }]}>
                  <Ionicons name="arrow-forward" size={24} color="#fff" />
                </TouchableOpacity>
              </TView>
              <TText style={[styles.example, { color: theme.textMuted }]}>Example: "Solve 2x² + 5x - 3 = 0"</TText>

              <View style={styles.instantActions}>
                <TouchableOpacity onPress={() => router.push('/camera')} style={[styles.instantBtn, { backgroundColor: theme.surface2 }]}>
                  <Ionicons name="scan-outline" size={22} color={theme.accent} />
                  <TText style={styles.instantLabel}>Scan</TText>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => router.push('/voice')} style={[styles.instantBtn, { backgroundColor: theme.surface2 }]}>
                  <Ionicons name="mic-outline" size={22} color={theme.accent} />
                  <TText style={styles.instantLabel}>Speak</TText>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => router.push('/solve')} style={[styles.instantBtn, { backgroundColor: theme.surface2 }]}>
                  <Ionicons name="create-outline" size={22} color={theme.accent} />
                  <TText style={styles.instantLabel}>Type</TText>
                </TouchableOpacity>
              </View>
            </LinearGradient>

            <View style={styles.section}>
              <TText style={styles.sectionTitle}>Quick Tools</TText>
              <View style={styles.toolsGrid}>
                {tools.map((t) => (
                  <TouchableOpacity
                    key={t.label}
                    onPress={() => router.push(t.path as any)}
                    style={[styles.tool, { backgroundColor: theme.surface, borderColor: theme.border }]}
                  >
                    <Ionicons name={t.icon as any} size={24} color={theme.accent} />
                    <TText style={styles.toolLabel}>{t.label}</TText>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {recent.length > 0 && (
              <View style={styles.sectionHeader}>
                <TText style={styles.sectionTitle}>Recent Solutions</TText>
                <TouchableOpacity onPress={() => router.push('/history')}>
                  <TText style={[styles.seeAll, { color: theme.accent }]}>See all</TText>
                </TouchableOpacity>
              </View>
            )}
          </View>
        }
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => router.push({ pathname: '/solve', params: { problem: item.problem } })}>
            <GlassCard style={styles.recentCard}>
              <TText style={[styles.recentCategory, { color: theme.accent }]}>{item.category.toUpperCase()}</TText>
              <TText style={styles.recentProblem}>{truncate(item.problem, 40)}</TText>
              <TText style={[styles.recentAnswer, { color: theme.success }]}>{truncate(item.answer, 30)}</TText>
              <TText style={[styles.recentTime, { color: theme.textMuted }]}>{timeLabel(item.timestamp)}</TText>
            </GlassCard>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <GlassCard style={styles.emptyCard}>
            <Ionicons name="bulb-outline" size={40} color={theme.accent} />
            <TText style={[styles.emptyText, { color: theme.textSecondary }]}>Your solutions will appear here.</TText>
            <AnimatedButton title="Solve Something" onPress={() => router.push('/solve')} variant="primary" style={{ marginTop: 12 }} />
          </GlassCard>
        }
        ListFooterComponent={
          <GlassCard style={[styles.banner, { backgroundColor: theme.accent + '12' }]}>
            <TText style={[styles.bannerTitle, { color: theme.accent }]}>Learn with friends</TText>
            <TText style={[styles.bannerText, { color: theme.textSecondary }]}>Share problems and solutions in chat.</TText>
            <AnimatedButton title="Open Chats" onPress={() => router.push('/chats')} variant="primary" style={{ marginTop: 12, alignSelf: 'flex-start' }} />
          </GlassCard>
        }
        contentContainerStyle={{ paddingBottom: 120 }}
      />
      <BottomNav />
    </TSafeArea>
  );
}

const styles = StyleSheet.create({
  hero: { padding: 24, borderRadius: 28, margin: 16, marginTop: 4 },
  heroTitle: { fontSize: 24, fontWeight: '800', marginBottom: 16 },
  inputWrapper: { flexDirection: 'row', alignItems: 'center' },
  heroInput: { flex: 1, marginRight: 10, backgroundColor: 'rgba(255,255,255,0.06)' },
  goBtn: { width: 48, height: 48, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  example: { fontSize: 13, marginTop: 10 },
  instantActions: { flexDirection: 'row', marginTop: 20 },
  instantBtn: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, paddingVertical: 10, borderRadius: 12, marginRight: 10 },
  instantLabel: { marginLeft: 6, fontWeight: '600' },
  section: { paddingHorizontal: 16, marginTop: 8 },
  sectionTitle: { fontSize: 18, fontWeight: '700', marginBottom: 12 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, marginTop: 24, marginBottom: 8 },
  seeAll: { fontSize: 14, fontWeight: '600' },
  toolsGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  tool: { width: '31%', alignItems: 'center', paddingVertical: 16, borderRadius: 18, borderWidth: 1, marginBottom: 12 },
  toolLabel: { fontSize: 12, fontWeight: '600', marginTop: 8 },
  recentCard: { marginHorizontal: 16, marginVertical: 6 },
  recentCategory: { fontSize: 11, fontWeight: '800', marginBottom: 6 },
  recentProblem: { fontSize: 15, fontWeight: '600' },
  recentAnswer: { fontSize: 14, fontWeight: '700', marginTop: 4 },
  recentTime: { fontSize: 11, marginTop: 6 },
  emptyCard: { marginHorizontal: 16, alignItems: 'center', padding: 28 },
  emptyText: { marginTop: 12, textAlign: 'center' },
  banner: { marginHorizontal: 16, marginTop: 20, marginBottom: 24 },
  bannerTitle: { fontSize: 18, fontWeight: '700' },
  bannerText: { fontSize: 14, marginTop: 4, marginBottom: 4 },
});
