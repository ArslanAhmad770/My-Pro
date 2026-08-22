import React from 'react';
import { ScrollView, View, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { TSafeArea, TText, TView } from '../components/Themed';
import { Header } from '../components/Header';
import { BottomNav } from '../components/BottomNav';
import { GlassCard } from '../components/GlassCard';
import { AnimatedButton } from '../components/AnimatedButton';
import { SettingItem } from '../components/SettingItem';
import { useTheme } from '../hooks/useTheme';
import { useSettings } from '../hooks/useSettings';
import { useUser } from '../hooks/useUser';

export default function SettingsScreen() {
  const { theme, mode, setMode } = useTheme();
  const router = useRouter();
  const { settings, update } = useSettings();
  const { reset } = useUser();

  if (!settings) return null;

  return (
    <TSafeArea style={{ flex: 1 }}>
      <Header title="Settings" onBack={() => router.back()} />
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 160 }}>
        <GlassCard style={styles.section}>
          <TText style={[styles.sectionTitle, { color: theme.accent }]}>Appearance</TText>
          <View style={styles.themeRow}>
            {(['dark', 'light', 'system'] as const).map((m) => (
              <AnimatedButton
                key={m}
                title={m.charAt(0).toUpperCase() + m.slice(1)}
                onPress={() => setMode(m)}
                variant={mode === m ? 'primary' : 'ghost'}
                style={styles.themeBtn}
              />
            ))}
          </View>
        </GlassCard>

        <SettingItem
          icon="notifications-outline"
          title="Notifications"
          subtitle="Get reminders and chat alerts"
          value={settings.notifications}
          onValueChange={(v) => update({ notifications: v })}
        />
        <SettingItem
          icon="hand-left-outline"
          title="Haptics"
          subtitle="Vibration feedback"
          value={settings.haptics}
          onValueChange={(v) => update({ haptics: v })}
        />
        <SettingItem
          icon="volume-high-outline"
          title="Sound"
          value={settings.sound}
          onValueChange={(v) => update({ sound: v })}
        />
        <SettingItem
          icon="language-outline"
          title="Language"
          subtitle={settings.language}
          onPress={() => {}}
          chevron
        />

        <TText style={[styles.sectionTitle, { color: theme.accent, marginTop: 24 }]}>Privacy & Security</TText>
        <SettingItem icon="lock-closed-outline" title="Privacy" onPress={() => router.push('/privacy')} chevron />
        <SettingItem icon="shield-checkmark-outline" title="Security" onPress={() => {}} chevron />
        <SettingItem icon="information-circle-outline" title="About MADS MATHS" onPress={() => router.push('/about')} chevron />
        <SettingItem icon="help-circle-outline" title="Help & Support" onPress={() => router.push('/help')} chevron />
        <SettingItem icon="trash-outline" title="Account Deletion" destructive onPress={() => router.push('/delete-account')} chevron />
      </ScrollView>
      <BottomNav />
    </TSafeArea>
  );
}

const styles = StyleSheet.create({
  section: { marginBottom: 16 },
  sectionTitle: { fontSize: 14, fontWeight: '800', marginBottom: 12 },
  themeRow: { flexDirection: 'row' },
  themeBtn: { marginRight: 8, paddingHorizontal: 12, paddingVertical: 8 },
});
