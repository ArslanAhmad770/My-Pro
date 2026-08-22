import React, { useState, useEffect, useRef } from 'react';
import { View, StyleSheet, Animated as RNAnimated, Easing } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { TText, TView } from './Themed';
import { useTheme } from '../hooks/useTheme';
import { AnimatedButton } from './AnimatedButton';
import { startVoiceRecognition, stopVoiceRecognition, isVoiceSupported } from '../services/voice/recognition';
import { impact, notification } from '../utils/haptics';

interface VoiceAssistantProps {
  onResult: (text: string) => void;
  onCancel: () => void;
  examples?: string[];
}

export function VoiceAssistant({ onResult, onCancel, examples }: VoiceAssistantProps) {
  const { theme } = useTheme();
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [error, setError] = useState<string | null>(null);
  const pulseAnim = useRef(new RNAnimated.Value(1)).current;

  useEffect(() => {
    if (listening) {
      RNAnimated.loop(
        RNAnimated.sequence([
          RNAnimated.timing(pulseAnim, { toValue: 1.4, duration: 1000, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
          RNAnimated.timing(pulseAnim, { toValue: 1, duration: 1000, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
        ])
      ).start();
    } else {
      pulseAnim.setValue(1);
    }
  }, [listening, pulseAnim]);

  useEffect(() => {
    return () => {
      stopVoiceRecognition();
    };
  }, []);

  const start = async () => {
    if (!isVoiceSupported()) {
      setError('Voice recognition is not supported on this device.');
      return;
    }
    setError(null);
    setListening(true);
    impact('medium');
    try {
      await startVoiceRecognition('en-US', (result) => {
        setTranscript(result.text);
        if (result.isFinal) {
          setListening(false);
          if (result.success) {
            notification('success');
          } else {
            setError(result.error || 'Could not understand');
          }
        }
      });
    } catch (err) {
      setListening(false);
      setError('Microphone permission was denied or not available.');
    }
  };

  const stop = async () => {
    setListening(false);
    await stopVoiceRecognition();
  };

  return (
    <TView style={styles.container}>
      <TText style={styles.title}>Talk to MADS</TText>
      <TText style={[styles.subtitle, { color: theme.textSecondary }]}>
        Allow microphone access so you can ask mathematics questions using your voice.
      </TText>

      <View style={styles.micArea}>
        <RNAnimated.View
          style={[
            styles.pulse,
            {
              backgroundColor: theme.accent + '30',
              transform: [{ scale: pulseAnim }],
              opacity: listening ? 1 : 0,
            },
          ]}
        />
        <TView style={[styles.micButton, { backgroundColor: listening ? theme.error : theme.accent }]}>
          <Ionicons name={listening ? 'mic' : 'mic-outline'} size={48} color="#fff" />
        </TView>
      </View>

      <TText style={[styles.status, { color: listening ? theme.accent : theme.textMuted }]}>
        {listening ? "I'm listening..." : transcript ? 'I heard:' : 'Tap the microphone to speak'}
      </TText>

      {transcript ? (
        <TView style={[styles.transcriptCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
          <TText style={styles.transcript}>{transcript}</TText>
        </TView>
      ) : null}

      {error ? <TText style={[styles.error, { color: theme.error }]}>{error}</TText> : null}

      <View style={styles.actions}>
        {!listening ? (
          <AnimatedButton title="Speak" onPress={start} variant="primary" style={styles.btn} />
        ) : (
          <AnimatedButton title="Stop" onPress={stop} variant="secondary" style={styles.btn} />
        )}
        {transcript && !listening && (
          <>
            <AnimatedButton title="Correct" onPress={() => onResult(transcript)} variant="primary" style={styles.btn} />
            <AnimatedButton title="Edit" onPress={() => onResult(transcript)} variant="ghost" style={styles.btn} />
          </>
        )}
        <AnimatedButton title="Cancel" onPress={onCancel} variant="ghost" style={styles.btn} />
      </View>

      {examples && !transcript && (
        <View style={styles.examples}>
          <TText style={[styles.examplesTitle, { color: theme.textMuted }]}>Try saying:</TText>
          {examples.map((e) => (
            <TText key={e} style={[styles.example, { color: theme.textSecondary }]}>• "{e}"</TText>
          ))}
        </View>
      )}
    </TView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32 },
  title: { fontSize: 26, fontWeight: '800' },
  subtitle: { textAlign: 'center', marginTop: 12, fontSize: 14, paddingHorizontal: 20 },
  micArea: { marginTop: 40, alignItems: 'center', justifyContent: 'center', width: 140, height: 140 },
  pulse: { position: 'absolute', width: 120, height: 120, borderRadius: 60 },
  micButton: { width: 90, height: 90, borderRadius: 45, alignItems: 'center', justifyContent: 'center', zIndex: 2 },
  status: { marginTop: 24, fontSize: 16, fontWeight: '600' },
  transcriptCard: { marginTop: 20, padding: 16, borderRadius: 16, borderWidth: 1, width: '100%' },
  transcript: { fontSize: 18, fontWeight: '600', textAlign: 'center' },
  error: { marginTop: 16, textAlign: 'center' },
  actions: { marginTop: 28, width: '100%', alignItems: 'center' },
  btn: { marginVertical: 6, width: '80%' },
  examples: { marginTop: 32, alignItems: 'center' },
  examplesTitle: { fontSize: 13, fontWeight: '600' },
  example: { fontSize: 14, marginTop: 6, fontStyle: 'italic' },
});
