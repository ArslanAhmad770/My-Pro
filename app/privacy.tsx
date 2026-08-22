import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { TSafeArea, TText } from '../components/Themed';
import { Header } from '../components/Header';
import { GlassCard } from '../components/GlassCard';

export default function PrivacyScreen() {
  const router = useRouter();
  return (
    <TSafeArea style={{ flex: 1 }}>
      <Header title="Privacy Policy" onBack={() => router.back()} />
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 80 }}>
        <GlassCard>
          <TText style={styles.text}>MADS MATHS respects your privacy. We do not collect personal data for advertising or sale.</TText>
          <TText style={styles.text}>Camera and microphone are only used when you choose those features. We request permission at the time of use, not on first launch.</TText>
          <TText style={styles.text}>History, chats, and settings are stored locally on your device. You can delete all data using Account Deletion in Settings.</TText>
          <TText style={styles.text}>We do not expose AI API keys in the app. Advanced cloud features are connected through a secure backend architecture.</TText>
        </GlassCard>
      </ScrollView>
    </TSafeArea>
  );
}

const styles = StyleSheet.create({
  text: { fontSize: 15, lineHeight: 22, marginBottom: 12 },
});
