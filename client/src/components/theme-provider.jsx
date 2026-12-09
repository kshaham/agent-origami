import { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

// Safe localStorage access for SSR compatibility
const getStoredTheme = () => {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage.getItem('theme');
  } catch {
    return null;
  }
};

const setStoredTheme = (theme) => {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem('theme', theme);
  } catch {
    // Ignore storage errors
  }
};

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    // Check localStorage first, then system preference, default to dark
    const stored = getStoredTheme();
    if (stored) return stored;

    if (
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-color-scheme: light)').matches
    ) {
      return 'light';
    }
    return 'light';
  });

  useEffect(() => {
    // Update localStorage and document class when theme changes
    setStoredTheme(theme);
    document.documentElement.classList.remove('light', 'dark');
    document.documentElement.classList.add(theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
