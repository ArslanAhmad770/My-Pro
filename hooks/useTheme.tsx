import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { useColorScheme } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Theme, ThemeMode, dark, light, getTheme } from '../utils/colors';

const SETTINGS_KEY = '@mads:settings';

interface ThemeContextValue {
  theme: Theme;
  mode: ThemeMode;
  setMode: (mode: ThemeMode) => void;
  isDark: boolean;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: dark,
  mode: 'system',
  setMode: () => {},
  isDark: true,
});

export function ThemeProvider({ children }: { children: ReactNode }) {
  const system = useColorScheme();
  const [mode, setModeState] = useState<ThemeMode>('system');
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(SETTINGS_KEY).then((raw) => {
      if (raw) {
        try {
          const parsed = JSON.parse(raw);
          if (parsed.theme) setModeState(parsed.theme);
        } catch {}
      }
      setLoaded(true);
    });
  }, []);

  const setMode = (m: ThemeMode) => {
    setModeState(m);
    AsyncStorage.getItem(SETTINGS_KEY).then((raw) => {
      const parsed = raw ? JSON.parse(raw) : {};
      parsed.theme = m;
      AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(parsed));
    });
  };

  const theme = getTheme(mode, system);
  const isDark = theme.key === 'dark';

  if (!loaded) return null;

  return (
    <ThemeContext.Provider value={{ theme, mode, setMode, isDark }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
