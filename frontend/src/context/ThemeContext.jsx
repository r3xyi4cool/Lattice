import { createContext, useContext, useEffect, useState } from 'react';

export const THEMES = {
  lime: {
    id: 'lime',
    label: 'Mighty Black & Lime',
    bg: '#0b0b0c',
    surface: '#131416',
    text: '#FFFFFF',
    accent: '#C6F432',
    accentHover: '#d5f762',
    accentContrast: '#0b0b0c',
    accentGlow: 'rgba(198, 244, 50, 0.5)',
  },
  coral: {
    id: 'coral',
    label: 'Navy, Cream & Coral',
    bg: '#14213D',
    surface: '#1B2C4F',
    text: '#F4EDE0',
    accent: '#FF6B5B',
    accentHover: '#ff8577',
    accentContrast: '#14213D',
    accentGlow: 'rgba(255, 107, 91, 0.5)',
  },
};

const ThemeContext = createContext({
  theme: 'lime',
  setTheme: () => {},
  colors: THEMES.lime,
});

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('lattice-theme');
      return saved === 'coral' ? 'coral' : 'lime';
    } catch {
      return 'lime';
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'coral') {
      root.setAttribute('data-theme', 'coral');
    } else {
      root.removeAttribute('data-theme');
    }
    try {
      localStorage.setItem('lattice-theme', theme);
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [theme]);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
        colors: THEMES[theme] || THEMES.lime,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
