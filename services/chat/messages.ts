import AsyncStorage from '@react-native-async-storage/async-storage';
import { Chat, ChatMessage, MathSolution } from '../../types';
import uuid from 'react-native-uuid';

const CHATS_KEY = '@mads:chats';

export async function getChats(): Promise<Chat[]> {
  const raw = await AsyncStorage.getItem(CHATS_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export async function getOrCreateChat(friendId: string): Promise<Chat> {
  const chats = await getChats();
  const existing = chats.find((c) => c.friendId === friendId);
  if (existing) return existing;
  const chat: Chat = { id: uuid.v4().toString(), friendId, messages: [], unread: 0, updatedAt: Date.now() };
  await AsyncStorage.setItem(CHATS_KEY, JSON.stringify([chat, ...chats]));
  return chat;
}

export async function sendMessage(chatId: string, senderId: string, payload: Partial<ChatMessage>): Promise<ChatMessage> {
  const chats = await getChats();
  const chat = chats.find((c) => c.id === chatId);
  if (!chat) throw new Error('Chat not found');
  const message: ChatMessage = {
    id: uuid.v4().toString(),
    chatId,
    senderId,
    type: payload.type || 'text',
    text: payload.text,
    imageUri: payload.imageUri,
    solution: payload.solution,
    replyTo: payload.replyTo,
    reactions: {},
    timestamp: Date.now(),
  };
  chat.messages.push(message);
  chat.updatedAt = Date.now();
  chat.unread += senderId === 'me' ? 0 : 1;
  await AsyncStorage.setItem(CHATS_KEY, JSON.stringify(chats));
  return message;
}

export async function sendMathSolution(chatId: string, friendId: string, solution: MathSolution): Promise<ChatMessage> {
  return sendMessage(chatId, 'me', { type: 'solution', solution });
}

export async function deleteMessage(chatId: string, messageId: string): Promise<void> {
  const chats = await getChats();
  const chat = chats.find((c) => c.id === chatId);
  if (!chat) return;
  chat.messages = chat.messages.map((m) => (m.id === messageId ? { ...m, deleted: true, text: undefined } : m));
  await AsyncStorage.setItem(CHATS_KEY, JSON.stringify(chats));
}

export async function addReaction(chatId: string, messageId: string, emoji: string, userId: string): Promise<void> {
  const chats = await getChats();
  const chat = chats.find((c) => c.id === chatId);
  if (!chat) return;
  const message = chat.messages.find((m) => m.id === messageId);
  if (!message) return;
  message.reactions = message.reactions || {};
  const users = message.reactions[emoji] || [];
  if (users.includes(userId)) {
    message.reactions[emoji] = users.filter((u) => u !== userId);
  } else {
    message.reactions[emoji] = [...users, userId];
  }
  await AsyncStorage.setItem(CHATS_KEY, JSON.stringify(chats));
}

export async function markChatRead(chatId: string): Promise<void> {
  const chats = await getChats();
  const chat = chats.find((c) => c.id === chatId);
  if (chat) chat.unread = 0;
  await AsyncStorage.setItem(CHATS_KEY, JSON.stringify(chats));
}

export async function clearChats(): Promise<void> {
  await AsyncStorage.removeItem(CHATS_KEY);
}
