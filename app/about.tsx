import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { TSafeArea, TText } from '../components/Themed';
import { Header } from '../components/Header';
import { GlassCard } from '../components/GlassCard';

export default function AboutScreen() {
  const router = useRouter();
  return (
    <TSafeArea style={{ flex: 1 }}>
      <Header title="About MADS MATHS" onBack={() => router.back()} />
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 80 }}>
        <GlassCard>
          <TText style={styles.title}>MADS MATHS</TText>
          <TText style={styles.text}>Solve. Learn. Chat.</TText>
          <TText style={styles.text}>
            MADS MATHS is a completely free all-in-one mathematics super app. No subscriptions, no paywalls, no credits, no locked features.
          </TText>
          <TText style={styles.text}>
            Built for learners, students, teachers, and anyone who loves math. Use the AI solver, real camera, voice input, premium calculator, AI tutor, practice engine, and in-app friend chat.
          </TText>
          <TText style={styles.text}>Version 1.0.0</TText>
          <TText style={styles.text}>Package: com.madsmaths.app</TText>
        </GlassCard>
      </ScrollView>
    </TSafeArea>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 22, fontWeight: '800', marginBottom: 12 },
  text: { fontSize: 15, lineHeight: 22, marginBottom: 12 },
});
