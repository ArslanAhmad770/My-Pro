import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { TSafeArea, TText } from '../components/Themed';
import { Header } from '../components/Header';
import { GlassCard } from '../components/GlassCard';

export default function TermsScreen() {
  const router = useRouter();
  return (
    <TSafeArea style={{ flex: 1 }}>
      <Header title="Terms of Service" onBack={() => router.back()} />
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 80 }}>
        <GlassCard>
          <TText style={styles.text}>By using MADS MATHS, you agree to use the app for lawful educational purposes only.</TText>
          <TText style={styles.text}>MADS MATHS is provided free of charge. We do not sell your data or require payment for any feature.</TText>
          <TText style={styles.text}>You are responsible for the content you share in chats. Harassment, hate speech, or illegal content is prohibited.</TText>
          <TText style={styles.text}>We may update these terms as the app evolves. Continued use means you accept the latest terms.</TText>
        </GlassCard>
      </ScrollView>
    </TSafeArea>
  );
}

const styles = StyleSheet.create({
  text: { fontSize: 15, lineHeight: 22, marginBottom: 12 },
});
