import AsyncStorage from '@react-native-async-storage/async-storage';
import { Friend } from '../../types';
import uuid from 'react-native-uuid';

const FRIENDS_KEY = '@mads:friends';

const sampleFriends: Friend[] = [
  { id: 'sample-1', username: 'alexmath', displayName: 'Alex Math', status: 'friend', online: true, bio: 'Loves algebra' },
  { id: 'sample-2', username: 'sammypi', displayName: 'Sammy Pi', status: 'friend', online: false, lastSeen: Date.now() - 3600000, bio: 'Calculus nerd' },
];

export async function getFriends(): Promise<Friend[]> {
  const raw = await AsyncStorage.getItem(FRIENDS_KEY);
  if (!raw) {
    await AsyncStorage.setItem(FRIENDS_KEY, JSON.stringify(sampleFriends));
    return sampleFriends;
  }
  try {
    return JSON.parse(raw);
  } catch {
    return sampleFriends;
  }
}

export async function addFriendByUsername(username: string): Promise<Friend | null> {
  const friends = await getFriends();
  const clean = username.replace(/^@/, '').toLowerCase().trim();
  if (!clean) return null;
  if (friends.some((f) => f.username.toLowerCase() === clean)) return null;
  const friend: Friend = {
    id: uuid.v4().toString(),
    username: clean,
    displayName: clean.charAt(0).toUpperCase() + clean.slice(1),
    status: 'friend',
    online: false,
    bio: '',
  };
  await AsyncStorage.setItem(FRIENDS_KEY, JSON.stringify([...friends, friend]));
  return friend;
}

export async function removeFriend(id: string): Promise<void> {
  const friends = await getFriends();
  await AsyncStorage.setItem(
    FRIENDS_KEY,
    JSON.stringify(friends.filter((f) => f.id !== id))
  );
}

export async function updateFriend(id: string, partial: Partial<Friend>): Promise<void> {
  const friends = await getFriends();
  const idx = friends.findIndex((f) => f.id === id);
  if (idx === -1) return;
  friends[idx] = { ...friends[idx], ...partial };
  await AsyncStorage.setItem(FRIENDS_KEY, JSON.stringify(friends));
}

export async function searchUsers(query: string): Promise<Friend[]> {
  const friends = await getFriends();
  const q = query.toLowerCase();
  return friends.filter(
    (f) => f.username.toLowerCase().includes(q) || f.displayName.toLowerCase().includes(q)
  );
}

export async function getFriendById(id: string): Promise<Friend | null> {
  const friends = await getFriends();
  return friends.find((f) => f.id === id) || null;
}
