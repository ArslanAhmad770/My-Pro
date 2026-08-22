import React from 'react';
import { ScrollView, StyleSheet, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { TSafeArea, TText } from '../components/Themed';
import { Header } from '../components/Header';
import { GlassCard } from '../components/GlassCard';
import { AnimatedButton } from '../components/AnimatedButton';
import { deleteAccount } from '../services/storage/user';
import { useSettings } from '../hooks/useSettings';

export default function DeleteAccountScreen() {
  const router = useRouter();
  const { onboard } = useSettings();

  const confirm = () => {
    Alert.alert(
      'Delete Account?',
      'All local data will be permanently erased. This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            await deleteAccount();
            await onboard();
            router.replace('/onboarding');
          },
        },
      ]
    );
  };

  return (
    <TSafeArea style={{ flex: 1 }}>
      <Header title="Account Deletion" onBack={() => router.back()} />
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 80 }}>
        <GlassCard>
          <TText style={styles.title}>Delete your account</TText>
          <TText style={styles.text}>Deleting your account will remove all locally stored data including:</TText>
          <TText style={styles.bullet}>• Profile and statistics</TText>
          <TText style={styles.bullet}>• Saved history and solutions</TText>
          <TText style={styles.bullet}>• Friends and chat messages</TText>
          <TText style={styles.bullet}>• Settings and preferences</TText>
          <TText style={styles.text}>This action is permanent and cannot be undone.</TText>
          <AnimatedButton title="Delete Account" onPress={confirm} variant="primary" style={{ marginTop: 24, backgroundColor: '#E11D48' }} />
        </GlassCard>
      </ScrollView>
    </TSafeArea>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 20, fontWeight: '800', marginBottom: 12 },
  text: { fontSize: 15, lineHeight: 22, marginBottom: 12 },
  bullet: { fontSize: 15, lineHeight: 22, marginLeft: 8, marginBottom: 6 },
});
