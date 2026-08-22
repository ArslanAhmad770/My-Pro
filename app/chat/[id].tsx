import React, { useState, useEffect, useRef } from 'react';
import { View, FlatList, StyleSheet, TouchableOpacity, KeyboardAvoidingView, Platform, Image } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { TSafeArea, TText, TView } from '../../components/Themed';
import { Header } from '../../components/Header';
import { ChatBubble } from '../../components/ChatBubble';
import { MessageComposer } from '../../components/MessageComposer';
import { useTheme } from '../../hooks/useTheme';
import { useChat } from '../../hooks/useChat';
import { useFriends } from '../../hooks/useFriends';
import { useMathSolver } from '../../hooks/useMathSolver';
import * as ImagePicker from 'expo-image-picker';
import { impact, notification } from '../../utils/haptics';
import { ChatMessage, MathSolution } from '../../types';

export default function ChatDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { theme } = useTheme();
  const router = useRouter();
  const { friends } = useFriends();
  const { currentChat, openChat, send, remove, react, refresh } = useChat(id);
  const { solve, solution } = useMathSolver();
  const [replyTo, setReplyTo] = useState<string | null>(null);
  const listRef = useRef<FlatList>(null);

  useEffect(() => {
    if (id) openChat(id);
  }, [id, openChat]);

  const friend = friends.find((f) => f.id === id);

  const handleSend = async (text: string, type: 'text' | 'math') => {
    if (!currentChat) return;
    if (type === 'math' && /[\+\-\*\/\=\^]/.test(text)) {
      // solve math inline and send as solution
      const result = await solve(text);
      if (result) {
        await send(text, 'solution', { solution: result });
      } else {
        await send(text, type, { replyTo: replyTo || undefined });
      }
    } else {
      await send(text, type, { replyTo: replyTo || undefined });
    }
    setReplyTo(null);
    listRef.current?.scrollToEnd({ animated: true });
  };

  const handleImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: 'images', quality: 0.7 });
    if (!result.canceled && result.assets[0].uri) {
      await send('', 'image', { imageUri: result.assets[0].uri });
      listRef.current?.scrollToEnd({ animated: true });
    }
  };

  const handleCamera = async () => {
    const result = await ImagePicker.launchCameraAsync({ quality: 0.7 });
    if (!result.canceled && result.assets[0].uri) {
      await send('', 'image', { imageUri: result.assets[0].uri });
    }
  };

  const handleReply = (message: ChatMessage) => {
    setReplyTo(message.text || message.type);
  };

  const handleReact = async (messageId: string, emoji: string) => {
    await react(messageId, emoji);
  };

  const handleDelete = async (messageId: string) => {
    await remove(messageId);
  };

  if (!friend) return null;

  return (
    <TSafeArea style={{ flex: 1 }}>
      <Header
        title={friend.displayName}
        subtitle={friend.online ? 'Online' : 'Offline'}
        onBack={() => router.back()}
        showAvatar={false}
      />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <FlatList
          ref={listRef}
          data={currentChat?.messages || []}
          keyExtractor={(item) => item.id}
          onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: true })}
          renderItem={({ item }) => (
            <ChatBubble
              message={item}
              isMe={item.senderId === 'me'}
              onReply={() => handleReply(item)}
              onReact={(emoji) => handleReact(item.id, emoji)}
              onDelete={() => handleDelete(item.id)}
            />
          )}
          contentContainerStyle={{ padding: 12, paddingBottom: 20 }}
          ListEmptyComponent={
            <TText style={{ textAlign: 'center', color: theme.textMuted, marginTop: 40 }}>Send a message to start chatting</TText>
          }
        />
        <MessageComposer
          onSend={handleSend}
          onImage={handleImage}
          onCamera={handleCamera}
          replyTo={replyTo}
          onCancelReply={() => setReplyTo(null)}
        />
      </KeyboardAvoidingView>
    </TSafeArea>
  );
}

const styles = StyleSheet.create({
  avatar: { width: 40, height: 40, borderRadius: 20 },
});
