import { useState, useEffect, useCallback } from 'react';
import { UserProfile } from '../types';
import { getUserProfile, updateUserProfile, updateStreak, resetUserProfile } from '../services/storage/user';

export function useUser() {
  const [user, setUser] = useState<UserProfile | null>(null);

  const refresh = useCallback(async () => {
    const u = await getUserProfile();
    await updateStreak();
    setUser(u);
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const update = useCallback(async (partial: Partial<UserProfile>) => {
    const u = await updateUserProfile(partial);
    setUser(u);
    return u;
  }, []);

  const reset = useCallback(async () => {
    await resetUserProfile();
    await refresh();
  }, [refresh]);

  return { user, refresh, update, reset };
}
