import { useState, useEffect, useCallback } from 'react';
import { Chat, ChatMessage, Friend } from '../types';
import { getChats, getOrCreateChat, sendMessage, deleteMessage, addReaction, markChatRead } from '../services/chat/messages';
import { getFriends } from '../services/chat/friends';

export function useChat(friendId?: string) {
  const [chats, setChats] = useState<Chat[]>([]);
  const [currentChat, setCurrentChat] = useState<Chat | null>(null);
  const [friends, setFriends] = useState<Friend[]>([]);

  const refresh = useCallback(async () => {
    const [c, f] = await Promise.all([getChats(), getFriends()]);
    setChats(c);
    setFriends(f);
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const openChat = useCallback(async (id: string) => {
    const chat = await getOrCreateChat(id);
    await markChatRead(chat.id);
    setCurrentChat(chat);
    await refresh();
    return chat;
  }, [refresh]);

  const send = useCallback(async (text: string, type: ChatMessage['type'] = 'text', extra?: Partial<ChatMessage>) => {
    if (!currentChat) return null;
    const message = await sendMessage(currentChat.id, 'me', { type, text, ...extra });
    const chat = await getOrCreateChat(currentChat.friendId);
    setCurrentChat(chat);
    await refresh();
    return message;
  }, [currentChat, refresh]);

  const remove = useCallback(async (messageId: string) => {
    if (!currentChat) return;
    await deleteMessage(currentChat.id, messageId);
    const chat = await getOrCreateChat(currentChat.friendId);
    setCurrentChat(chat);
    await refresh();
  }, [currentChat, refresh]);

  const react = useCallback(async (messageId: string, emoji: string) => {
    if (!currentChat) return;
    await addReaction(currentChat.id, messageId, emoji, 'me');
    const chat = await getOrCreateChat(currentChat.friendId);
    setCurrentChat(chat);
    await refresh();
  }, [currentChat, refresh]);

  return { chats, friends, currentChat, openChat, send, remove, react, refresh };
}
