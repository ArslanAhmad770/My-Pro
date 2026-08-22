import AsyncStorage from '@react-native-async-storage/async-storage';
import { UserProfile } from '../../types';
import uuid from 'react-native-uuid';

const USER_KEY = '@mads:user';

export async function getUserProfile(): Promise<UserProfile> {
  const raw = await AsyncStorage.getItem(USER_KEY);
  if (raw) {
    try {
      return JSON.parse(raw);
    } catch {}
  }
  const profile: UserProfile = {
    id: uuid.v4().toString(),
    name: 'Learner',
    username: `@learner${Math.floor(Math.random() * 9000 + 1000)}`,
    problemsSolved: 0,
    accuracy: 0,
    streak: 0,
    practiceScore: 0,
    createdAt: Date.now(),
  };
  await AsyncStorage.setItem(USER_KEY, JSON.stringify(profile));
  return profile;
}

export async function updateUserProfile(partial: Partial<UserProfile>): Promise<UserProfile> {
  const current = await getUserProfile();
  const next = { ...current, ...partial };
  await AsyncStorage.setItem(USER_KEY, JSON.stringify(next));
  return next;
}

export async function incrementProblemsSolved(correct: boolean): Promise<UserProfile> {
  const user = await getUserProfile();
  const total = user.problemsSolved + 1;
  const accuracy = Math.round((user.accuracy * (total - 1) + (correct ? 1 : 0)) / total);
  return updateUserProfile({ problemsSolved: total, accuracy });
}

export async function updatePracticeScore(score: number): Promise<UserProfile> {
  const user = await getUserProfile();
  return updateUserProfile({ practiceScore: Math.max(user.practiceScore, score) });
}

export async function updateStreak(): Promise<UserProfile> {
  const user = await getUserProfile();
  const today = new Date().toDateString();
  const last = await AsyncStorage.getItem('@mads:lastActive');
  if (last === today) return user;
  const yesterday = new Date(Date.now() - 86400000).toDateString();
  const streak = last === yesterday ? user.streak + 1 : 1;
  await AsyncStorage.setItem('@mads:lastActive', today);
  return updateUserProfile({ streak });
}

export async function resetUserProfile(): Promise<void> {
  await AsyncStorage.removeItem(USER_KEY);
  await AsyncStorage.removeItem('@mads:lastActive');
}

export async function deleteAccount(): Promise<void> {
  const keys = await AsyncStorage.getAllKeys();
  await AsyncStorage.multiRemove(keys);
}
