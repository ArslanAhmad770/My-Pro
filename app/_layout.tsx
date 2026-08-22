import React, { useEffect, useState } from 'react';
import { Stack, useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import Ionicons from '@expo/vector-icons/Ionicons';
import { ThemeProvider, useTheme } from '../hooks/useTheme';
import { isOnboarded } from '../services/storage/settings';
import { updateStreak } from '../services/storage/user';
import { View, ActivityIndicator } from 'react-native';

function RootLayoutNav() {
  const { theme } = useTheme();
  const segments = useSegments();
  const isAuthScreen = segments[0] === 'onboarding';

  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: theme.background },
          animation: 'slide_from_right',
        }}
      >
        <Stack.Screen name="onboarding" options={{ animation: 'fade' }} />
        <Stack.Screen name="index" />
        <Stack.Screen name="solve" />
        <Stack.Screen name="camera" options={{ presentation: 'fullScreenModal' }} />
        <Stack.Screen name="voice" options={{ presentation: 'modal' }} />
        <Stack.Screen name="calculator" />
        <Stack.Screen name="tutor" />
        <Stack.Screen name="practice" />
        <Stack.Screen name="chats" />
        <Stack.Screen name="chat/[id]" />
        <Stack.Screen name="profile" />
        <Stack.Screen name="settings" />
        <Stack.Screen name="history" />
        <Stack.Screen name="about" />
        <Stack.Screen name="help" />
        <Stack.Screen name="privacy" />
        <Stack.Screen name="terms" />
        <Stack.Screen name="delete-account" />
      </Stack>
      <StatusBar style={theme.key === 'dark' ? 'light' : 'dark'} />
    </View>
  );
}

export default function RootLayout() {
  const [fontsLoaded] = useFonts({ ...Ionicons.font });
  const [ready, setReady] = useState(false);
  const router = useRouter();

  useEffect(() => {
    (async () => {
      await updateStreak();
      const onboarded = await isOnboarded();
      if (!onboarded) {
        router.replace('/onboarding');
      }
      setReady(true);
    })();
  }, [router]);

  if (!fontsLoaded || !ready) return <View style={{ flex: 1, backgroundColor: '#0B0B1E' }} />;

  return (
    <ThemeProvider>
      <RootLayoutNav />
    </ThemeProvider>
  );
}
