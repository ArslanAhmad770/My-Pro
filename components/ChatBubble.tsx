import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { TText } from './Themed';
import { useTheme } from '../hooks/useTheme';
import { ChatMessage, MathSolution } from '../types';
import { timeLabel } from '../utils/format';
import { MathCard } from './MathCard';
import { SolutionCard } from './SolutionCard';

interface ChatBubbleProps {
  message: ChatMessage;
  isMe: boolean;
  onReply?: () => void;
  onReact?: (emoji: string) => void;
  onDelete?: () => void;
}

export function ChatBubble({ message, isMe, onReply, onReact, onDelete }: ChatBubbleProps) {
  const { theme } = useTheme();
  if (message.deleted) {
    return (
      <View style={[styles.container, isMe ? styles.right : styles.left]}>
        <View style={[styles.bubble, { backgroundColor: theme.surface2, opacity: 0.6 }]}>
          <TText style={[styles.text, { color: theme.textMuted, fontStyle: 'italic' }]}>Message deleted</TText>
        </View>
      </View>
    );
  }

  const bubbleColor = isMe ? theme.accent : theme.surface2;
  const textColor = isMe ? '#FFFFFF' : theme.text;

  return (
    <View style={[styles.container, isMe ? styles.right : styles.left]}>
      <View style={[styles.bubble, { backgroundColor: bubbleColor, borderBottomRightRadius: isMe ? 4 : 20, borderBottomLeftRadius: isMe ? 20 : 4 }]}>
        {message.type === 'math' && message.text ? (
          <MathCard problem={message.text} compact onSolve={onReply} />
        ) : message.type === 'solution' && message.solution ? (
          <MiniSolution solution={message.solution} theme={theme} />
        ) : message.type === 'image' ? (
          <TText style={{ color: textColor }}>📷 Image</TText>
        ) : (
          <TText style={[styles.text, { color: textColor }]}>{message.text}</TText>
        )}

        <View style={styles.footer}>
          <TText style={[styles.time, { color: isMe ? 'rgba(255,255,255,0.7)' : theme.textMuted }]}>
            {timeLabel(message.timestamp)}
          </TText>
          <View style={styles.reactions}>
            {Object.entries(message.reactions || {}).map(([emoji, users]) =>
              users.length ? (
                <TouchableOpacity key={emoji} onPress={() => onReact?.(emoji)}>
                  <TText style={styles.reaction}>{emoji}</TText>
                </TouchableOpacity>
              ) : null
            )}
          </View>
        </View>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity onPress={onReply} style={styles.action}>
          <Ionicons name="return-up-back" size={18} color={theme.textMuted} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => onReact?.('👍')} style={styles.action}>
          <TText style={{ fontSize: 14 }}>👍</TText>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => onReact?.('❤️')} style={styles.action}>
          <TText style={{ fontSize: 14 }}>❤️</TText>
        </TouchableOpacity>
        {isMe && (
          <TouchableOpacity onPress={onDelete} style={styles.action}>
            <Ionicons name="trash-outline" size={18} color={theme.error} />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

function MiniSolution({ solution, theme }: { solution: MathSolution; theme: any }) {
  return (
    <View style={[styles.miniCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
      <TText style={[styles.miniCategory, { color: theme.accent }]}>{solution.category.toUpperCase()}</TText>
      <TText style={{ color: theme.text, fontWeight: '600' }}>{solution.problem}</TText>
      <TText style={[styles.miniAnswer, { color: theme.success }]}>Answer: {solution.answer}</TText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 6,
    maxWidth: '82%',
  },
  left: {
    alignSelf: 'flex-start',
  },
  right: {
    alignSelf: 'flex-end',
  },
  bubble: {
    borderRadius: 20,
    padding: 14,
    minWidth: 80,
  },
  text: {
    fontSize: 15,
    lineHeight: 20,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 6,
  },
  time: {
    fontSize: 10,
  },
  reactions: {
    flexDirection: 'row',
    marginLeft: 8,
  },
  reaction: {
    fontSize: 12,
    marginLeft: 4,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    marginHorizontal: 4,
  },
  action: {
    padding: 4,
    marginRight: 8,
  },
  miniCard: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 10,
    marginTop: 4,
  },
  miniCategory: {
    fontSize: 10,
    fontWeight: '800',
    marginBottom: 4,
  },
  miniAnswer: {
    fontSize: 13,
    fontWeight: '700',
    marginTop: 6,
  },
});
