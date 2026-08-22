import React, { useState } from 'react';
import { View, StyleSheet, FlatList, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { TSafeArea, TText, TView } from '../components/Themed';
import { AnimatedButton } from '../components/AnimatedButton';
import { useTheme } from '../hooks/useTheme';
import { useSettings } from '../hooks/useSettings';
import { impact, notification } from '../utils/haptics';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const slides = [
  { icon: 'create', title: 'Solve with text', desc: 'Type any math problem and get step-by-step solutions.' },
  { icon: 'camera', title: 'Solve with camera', desc: 'Point your camera at a printed or handwritten question.' },
  { icon: 'mic', title: 'Talk with your voice', desc: 'Ask math questions naturally using your microphone.' },
  { icon: 'school', title: 'Learn with AI', desc: 'Get personalized tutoring from beginner to advanced.' },
  { icon: 'chatbubbles', title: 'Share with friends', desc: 'Send problems and solutions to friends inside the app.' },
];

export default function OnboardingScreen() {
  const { theme } = useTheme();
  const router = useRouter();
  const { onboard } = useSettings();
  const [page, setPage] = useState(0);

  const start = async () => {
    impact('medium');
    notification('success');
    await onboard();
    router.replace('/');
  };

  return (
    <TSafeArea style={{ flex: 1 }}>
      <TView style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32 }}>
        <TText style={[styles.logo, { color: theme.accent }]}>MADS MATHS</TText>
        <TText style={[styles.tagline, { color: theme.textSecondary }]}>Solve. Learn. Chat.</TText>

        <FlatList
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          data={slides}
          keyExtractor={(item) => item.title}
          onScroll={(e) => setPage(Math.round(e.nativeEvent.contentOffset.x / width))}
          renderItem={({ item }) => (
            <View style={[styles.slide, { width }]}>
              <TView style={[styles.iconCircle, { backgroundColor: theme.accent + '20' }]}>
                <Ionicons name={item.icon as any} size={48} color={theme.accent} />
              </TView>
              <TText style={styles.slideTitle}>{item.title}</TText>
              <TText style={[styles.slideDesc, { color: theme.textSecondary }]}>{item.desc}</TText>
            </View>
          )}
        />

        <View style={styles.dots}>
          {slides.map((_, i) => (
            <TView
              key={i}
              style={[
                styles.dot,
                { backgroundColor: i === page ? theme.accent : theme.surface3 },
                i === page && { width: 24 },
              ]}
            />
          ))}
        </View>

        <AnimatedButton
          title={page === slides.length - 1 ? 'Start Learning' : 'Next'}
          onPress={() => (page === slides.length - 1 ? start() : {})}
          variant="primary"
          style={{ width: '80%', marginTop: 24 }}
        />
      </TView>
    </TSafeArea>
  );
}

const styles = StyleSheet.create({
  logo: { fontSize: 36, fontWeight: '900', letterSpacing: 1 },
  tagline: { fontSize: 18, marginTop: 8, marginBottom: 40 },
  slide: { alignItems: 'center', justifyContent: 'center', padding: 24 },
  iconCircle: { width: 110, height: 110, borderRadius: 55, alignItems: 'center', justifyContent: 'center', marginBottom: 24 },
  slideTitle: { fontSize: 24, fontWeight: '800', marginBottom: 12 },
  slideDesc: { fontSize: 16, textAlign: 'center', lineHeight: 24 },
  dots: { flexDirection: 'row', marginTop: 24 },
  dot: { width: 8, height: 8, borderRadius: 4, marginHorizontal: 4 },
});
