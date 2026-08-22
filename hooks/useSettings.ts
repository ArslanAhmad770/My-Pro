import { useState, useEffect, useCallback } from 'react';
import { AppSettings } from '../types';
import { getSettings, updateSettings, markOnboarded, isOnboarded } from '../services/storage/settings';

export function useSettings() {
  const [settings, setSettings] = useState<AppSettings | null>(null);
  const [loaded, setLoaded] = useState(false);

  const refresh = useCallback(async () => {
    const s = await getSettings();
    setSettings(s);
    setLoaded(true);
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const update = useCallback(async (partial: Partial<AppSettings>) => {
    const s = await updateSettings(partial);
    setSettings(s);
    return s;
  }, []);

  const onboard = useCallback(async () => {
    await markOnboarded();
    await refresh();
  }, [refresh]);

  return { settings, loaded, update, onboard, isOnboarded };
}
