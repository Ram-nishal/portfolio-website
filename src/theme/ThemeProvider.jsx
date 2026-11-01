import React, { createContext, useContext, useEffect, useState, useMemo } from 'react';
import { THEME_PRESETS } from './presets';
import { deriveThemeVariables } from './colorUtils';

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [mode, setMode] = useState(() => {
    const saved = localStorage.getItem('portfolio-theme-mode');
    if (saved) return saved;
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  });

  const [navbarStyle, setNavbarStyle] = useState(() => {
    return localStorage.getItem('portfolio-navbar-style') || 'hybrid';
  });

  const [customColors, setCustomColors] = useState(() => {
    const saved = localStorage.getItem('portfolio-custom-colors');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        // Fallback
      }
    }
    return {
      accent: '#38bdf8',
      surface: '#111827',
      background: '#0b0f19',
    };
  });

  const [activePreset, setActivePreset] = useState(() => {
    return localStorage.getItem('portfolio-preset-id') || 'cyber-dark';
  });

  // Apply styles to documentElement
  useEffect(() => {
    localStorage.setItem('portfolio-theme-mode', mode);
    localStorage.setItem('portfolio-navbar-style', navbarStyle);
    localStorage.setItem('portfolio-preset-id', activePreset);

    const root = document.documentElement;
    root.setAttribute('data-theme', mode === 'light' ? 'light' : 'dark');
    root.setAttribute('data-navbar-style', navbarStyle);

    // If custom mode or preset
    if (mode === 'custom') {
      const vars = deriveThemeVariables(
        customColors.accent,
        customColors.surface,
        customColors.background
      );
      Object.entries(vars).forEach(([prop, val]) => {
        root.style.setProperty(prop, val);
      });
    } else {
      // Clear inline overrides so CSS tokens take effect
      const defaultVars = deriveThemeVariables('#38bdf8', '#111827', '#0b0f19');
      Object.keys(defaultVars).forEach((prop) => {
        root.style.removeProperty(prop);
      });
    }
  }, [mode, navbarStyle, customColors, activePreset]);

  const selectPreset = (presetId) => {
    const preset = THEME_PRESETS.find((p) => p.id === presetId);
    if (preset) {
      setActivePreset(preset.id);
      setCustomColors({
        accent: preset.accent,
        surface: preset.surface,
        background: preset.background,
      });
      setMode(preset.mode);
    }
  };

  const updateCustomColor = (key, value) => {
    setCustomColors((prev) => {
      const updated = { ...prev, [key]: value };
      localStorage.setItem('portfolio-custom-colors', JSON.stringify(updated));
      return updated;
    });
    setMode('custom');
  };

  const value = useMemo(
    () => ({
      mode,
      setMode,
      navbarStyle,
      setNavbarStyle,
      customColors,
      updateCustomColor,
      activePreset,
      selectPreset,
      presets: THEME_PRESETS,
    }),
    [mode, navbarStyle, customColors, activePreset]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
