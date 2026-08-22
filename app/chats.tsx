import React, { useState, useEffect } from 'react';
import { View, FlatList, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { TSafeArea, TText, TView } from '../components/Themed';
import { Header } from '../components/Header';
import { BottomNav } from '../components/BottomNav';
import { GlassCard } from '../components/GlassCard';
import { AnimatedButton } from '../components/AnimatedButton';
import { FriendCard } from '../components/FriendCard';
import { EmptyState } from '../components/EmptyState';
import { useTheme } from '../hooks/useTheme';
import { useFriends } from '../hooks/useFriends';
import { useChat } from '../hooks/useChat';
import { impact } from '../utils/haptics';
import { Friend } from '../types';

export default function ChatsScreen() {
  const { theme } = useTheme();
  const router = useRouter();
  const params = useLocalSearchParams();
  const { friends, add, remove, block, loading } = useFriends();
  const { chats } = useChat();
  const [tab, setTab] = useState<'chats' | 'friends'>('chats');
  const [search, setSearch] = useState('');
  const [newFriend, setNewFriend] = useState('');

  useEffect(() => {
    if (params.shareSolution && friends.length) {
      setTab('chats');
    }
  }, [params, friends]);

  const handleAdd = async () => {
    if (!newFriend.trim()) return;
    impact('light');
    await add(newFriend);
    setNewFriend('');
  };

  const filtered = friends.filter((f) =>
    f.displayName.toLowerCase().includes(search.toLowerCase()) ||
    f.username.toLowerCase().includes(search.toLowerCase())
  );

  const chatList = filtered.map((friend) => {
    const chat = chats.find((c) => c.friendId === friend.id);
    return { friend, chat, unread: chat?.unread || 0, lastMessage: chat?.messages?.[chat.messages.length - 1] };
  }).sort((a, b) => (b.chat?.updatedAt || 0) - (a.chat?.updatedAt || 0));

  return (
    <TSafeArea style={{ flex: 1 }}>
      <Header title="Chats" subtitle="Learn with friends" onBack={() => router.back()} />
      <View style={styles.tabBar}>
        <TouchableOpacity onPress={() => setTab('chats')} style={[styles.tab, tab === 'chats' && { borderBottomColor: theme.accent, borderBottomWidth: 2 }]}>
          <TText style={{ color: tab === 'chats' ? theme.accent : theme.textMuted, fontWeight: '700' }}>Chats</TText>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setTab('friends')} style={[styles.tab, tab === 'friends' && { borderBottomColor: theme.accent, borderBottomWidth: 2 }]}>
          <TText style={{ color: tab === 'friends' ? theme.accent : theme.textMuted, fontWeight: '700' }}>Friends</TText>
        </TouchableOpacity>
      </View>

      {tab === 'chats' ? (
        chatList.length === 0 ? (
          <EmptyState
            icon="chatbubble-ellipses-outline"
            title="Start Learning Together"
            subtitle="Add a friend and share your first math problem."
            actionTitle="Find Friends"
            onAction={() => setTab('friends')}
          />
        ) : (
          <FlatList
            data={chatList}
            keyExtractor={(item) => item.friend.id}
            renderItem={({ item }) => (
              <TouchableOpacity onPress={() => router.push({ pathname: `/chat/${item.friend.id}` })}>
                <GlassCard style={styles.chatCard}>
                  <View style={styles.row}>
                    <View style={[styles.avatar, { backgroundColor: theme.accent }]}>
                      <TText style={{ color: '#fff', fontWeight: '700' }}>{item.friend.displayName.charAt(0).toUpperCase()}</TText>
                    </View>
                    <View style={styles.info}>
                      <TText style={styles.name}>{item.friend.displayName}</TText>
                      <TText style={[styles.lastMsg, { color: theme.textMuted }]} numberOfLines={1}>
                        {item.lastMessage?.deleted ? 'Message deleted' : item.lastMessage?.text || 'Start chatting'}
                      </TText>
                    </View>
                    {item.unread > 0 && (
                      <TView style={[styles.badge, { backgroundColor: theme.accent }]}>
                        <TText style={{ color: '#fff', fontWeight: '700', fontSize: 12 }}>{item.unread}</TText>
                      </TView>
                    )}
                  </View>
                </GlassCard>
              </TouchableOpacity>
            )}
          />
        )
      ) : (
        <View style={{ flex: 1 }}>
          <GlassCard style={styles.addCard}>
            <TextInput
              value={newFriend}
              onChangeText={setNewFriend}
              placeholder="Search username or @username"
              placeholderTextColor={theme.textMuted}
              style={[styles.addInput, { color: theme.text, backgroundColor: theme.surface, borderColor: theme.border }]}
              autoCapitalize="none"
            />
            <AnimatedButton title="Add Friend" onPress={handleAdd} variant="primary" style={{ marginLeft: 8 }} />
          </GlassCard>
          <FlatList
            data={filtered}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <FriendCard
                friend={item}
                onPress={() => router.push({ pathname: `/chat/${item.id}` })}
                onRemove={() => remove(item.id)}
                onBlock={() => block(item.id)}
              />
            )}
            ListEmptyComponent={
              <EmptyState icon="people-outline" title="No friends yet" subtitle="Add a friend to start chatting." />
            }
            contentContainerStyle={{ paddingBottom: 140 }}
          />
        </View>
      )}
      <BottomNav />
    </TSafeArea>
  );
}

const styles = StyleSheet.create({
  tabBar: { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.08)' },
  tab: { flex: 1, alignItems: 'center', paddingVertical: 14 },
  chatCard: { marginHorizontal: 16, marginVertical: 6, padding: 14 },
  row: { flexDirection: 'row', alignItems: 'center' },
  avatar: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  info: { flex: 1, marginLeft: 12 },
  name: { fontSize: 16, fontWeight: '700' },
  lastMsg: { fontSize: 13, marginTop: 4 },
  badge: { minWidth: 22, height: 22, borderRadius: 11, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 6 },
  addCard: { marginHorizontal: 16, marginVertical: 12, flexDirection: 'row', alignItems: 'center' },
  addInput: { flex: 1, borderRadius: 12, borderWidth: 1, paddingHorizontal: 12, paddingVertical: 10, fontSize: 14 },
});
