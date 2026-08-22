import { useState, useEffect, useCallback } from 'react';
import { MathSolution, MathCategory } from '../types';
import { getHistory, deleteHistory, toggleSaved, filterHistory, searchHistory } from '../services/storage/history';

export function useHistory() {
  const [items, setItems] = useState<MathSolution[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    setLoading(true);
    const data = await getHistory();
    setItems(data);
    setLoading(false);
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const remove = useCallback(async (id: string) => {
    await deleteHistory(id);
    await refresh();
  }, [refresh]);

  const toggleSave = useCallback(async (id: string) => {
    await toggleSaved(id);
    await refresh();
  }, [refresh]);

  const filter = useCallback(async (category: MathCategory | 'all') => {
    setLoading(true);
    const data = await filterHistory(category);
    setItems(data);
    setLoading(false);
  }, []);

  const search = useCallback(async (query: string) => {
    setLoading(true);
    const data = await searchHistory(query);
    setItems(data);
    setLoading(false);
  }, []);

  return { items, loading, refresh, remove, toggleSave, filter, search };
}
