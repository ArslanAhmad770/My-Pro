import AsyncStorage from '@react-native-async-storage/async-storage';
import { MathSolution, MathCategory } from '../../types';

const HISTORY_KEY = '@mads:history';

export async function getHistory(): Promise<MathSolution[]> {
  const raw = await AsyncStorage.getItem(HISTORY_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export async function addHistory(solution: MathSolution): Promise<void> {
  const items = await getHistory();
  const next = [solution, ...items].slice(0, 200);
  await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(next));
}

export async function deleteHistory(id: string): Promise<void> {
  const items = await getHistory();
  await AsyncStorage.setItem(
    HISTORY_KEY,
    JSON.stringify(items.filter((i) => i.id !== id))
  );
}

export async function toggleSaved(id: string): Promise<MathSolution | null> {
  const items = await getHistory();
  const idx = items.findIndex((i) => i.id === id);
  if (idx === -1) return null;
  items[idx] = { ...items[idx], saved: !items[idx].saved };
  await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(items));
  return items[idx];
}

export async function getSaved(): Promise<MathSolution[]> {
  const items = await getHistory();
  return items.filter((i) => i.saved);
}

export async function filterHistory(category: MathCategory | 'all' = 'all'): Promise<MathSolution[]> {
  const items = await getHistory();
  if (category === 'all') return items;
  return items.filter((i) => i.category === category);
}

export async function searchHistory(query: string): Promise<MathSolution[]> {
  const items = await getHistory();
  const q = query.toLowerCase();
  return items.filter(
    (i) =>
      i.problem.toLowerCase().includes(q) ||
      i.answer.toLowerCase().includes(q) ||
      i.category.toLowerCase().includes(q)
  );
}

export async function clearHistory(): Promise<void> {
  await AsyncStorage.removeItem(HISTORY_KEY);
}
