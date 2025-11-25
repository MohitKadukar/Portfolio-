
import React from 'react';

export interface ThemeContextType {
  theme: 'day' | 'night';
  toggleTheme: () => void;
  isAutoMode: boolean;
  setIsAutoMode: (value: boolean) => void;
}

export interface SoundContextType {
  soundEnabled: boolean;
  toggleSound: () => void;
  playSound: (type: 'click' | 'hover' | 'success' | 'theme' | 'type') => void;
}

export const ThemeContext = React.createContext<ThemeContextType>({
  theme: 'night',
  toggleTheme: () => {},
  isAutoMode: true,
  setIsAutoMode: () => {}
});

export const SoundContext = React.createContext<SoundContextType>({
  soundEnabled: false,
  toggleSound: () => {},
  playSound: () => {}
});
