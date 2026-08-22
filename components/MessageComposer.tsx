import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { TView, TText } from './Themed';
import { useTheme } from '../hooks/useTheme';
import { impact } from '../utils/haptics';

interface MessageComposerProps {
  onSend: (text: string, type: 'text' | 'math') => void;
  onImage?: () => void;
  onCamera?: () => void;
  replyTo?: string | null;
  onCancelReply?: () => void;
}

export function MessageComposer({ onSend, onImage, onCamera, replyTo, onCancelReply }: MessageComposerProps) {
  const { theme } = useTheme();
  const [text, setText] = useState('');

  const send = () => {
    if (!text.trim()) return;
    impact('light');
    const type = /[\+\-\*\/\^\=x\d]/.test(text) ? 'math' : 'text';
    onSend(text.trim(), type);
    setText('');
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <TView style={[styles.container, { borderTopColor: theme.divider }]}>
        {replyTo ? (
          <View style={[styles.replyBar, { backgroundColor: theme.surface2, borderLeftColor: theme.accent }]}>
            <TText style={[styles.replyText, { color: theme.textSecondary }]} numberOfLines={1}>Replying to {replyTo}</TText>
            <TouchableOpacity onPress={onCancelReply}>
              <Ionicons name="close" size={18} color={theme.textMuted} />
            </TouchableOpacity>
          </View>
        ) : null}
        <View style={styles.row}>
          <TouchableOpacity onPress={onCamera} style={styles.iconBtn}>
            <Ionicons name="camera-outline" size={24} color={theme.accent} />
          </TouchableOpacity>
          <TouchableOpacity onPress={onImage} style={styles.iconBtn}>
            <Ionicons name="image-outline" size={24} color={theme.accent} />
          </TouchableOpacity>
          <TextInput
            value={text}
            onChangeText={setText}
            placeholder="Type a message..."
            placeholderTextColor={theme.textMuted}
            style={[styles.input, { color: theme.text, backgroundColor: theme.surface, borderColor: theme.border }]}
            multiline
            maxLength={1000}
          />
          <TouchableOpacity
            onPress={send}
            disabled={!text.trim()}
            style={[styles.send, { backgroundColor: text.trim() ? theme.accent : theme.surface3 }]}
          >
            <Ionicons name="send" size={20} color="#fff" />
          </TouchableOpacity>
        </View>
      </TView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    borderTopWidth: 1,
    paddingBottom: Platform.OS === 'ios' ? 24 : 12,
    paddingTop: 10,
    paddingHorizontal: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBtn: {
    padding: 8,
  },
  input: {
    flex: 1,
    borderRadius: 20,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 10,
    maxHeight: 100,
    fontSize: 15,
  },
  send: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  replyBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 8,
    borderLeftWidth: 4,
    borderRadius: 8,
    marginBottom: 8,
  },
  replyText: {
    fontSize: 13,
    flex: 1,
  },
});
