import React, { createContext, useContext, useEffect, useState, useMemo } from 'react';
import { THEME_PRESETS } from './presets';
import { deriveThemeVariables, hexToRgb, getLuminance } from './colorUtils';

const ThemeContext = createContext(null);

/**
 * Determine whether a hex color string represents a dark surface.
 */
function isDarkHex(hex) {
  try {
    const rgb = hexToRgb(hex);
    return getLuminance(rgb) < 0.45;
  } catch {
    return true; // default to dark
  }
}

/**
 * All presets and custom colors are applied via inline CSS custom properties
 * so that they always override the CSS-file token values. mode is only kept as
 * 'light' | 'dark' when the user explicitly picks a base light/dark mode
 * (no custom colors). For any preset or custom palette, mode becomes 'custom'
 * and data-theme is derived from the surface brightness so fallback selectors
 * still work correctly while the specific color vars win via inline styles.
 */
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
        // Fallback to defaults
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

  // Apply styles to documentElement whenever theme state changes
  useEffect(() => {
    localStorage.setItem('portfolio-theme-mode', mode);
    localStorage.setItem('portfolio-navbar-style', navbarStyle);
    localStorage.setItem('portfolio-preset-id', activePreset);

    const root = document.documentElement;
    root.setAttribute('data-navbar-style', navbarStyle);

    if (mode === 'custom') {
      // Derive all CSS custom properties from the chosen palette.
      const vars = deriveThemeVariables(
        customColors.accent,
        customColors.surface,
        customColors.background
      );

      // Set data-theme based on surface brightness so any CSS selector that
      // checks [data-theme='light'] or [data-theme='dark'] picks the right
      // fallback, but the inline vars below always win specificity.
      const darkSurface = isDarkHex(customColors.surface);
      root.setAttribute('data-theme', darkSurface ? 'dark' : 'light');

      // Apply inline overrides AFTER setting data-theme so inline style
      // always takes precedence over the CSS token selectors.
      Object.entries(vars).forEach(([prop, val]) => {
        root.style.setProperty(prop, val);
      });
    } else {
      // Pure light/dark mode — remove all inline overrides so CSS token
      // selectors [data-theme='light'] / [data-theme='dark'] take effect.
      root.setAttribute('data-theme', mode === 'light' ? 'light' : 'dark');
      const keysToRemove = Object.keys(
        deriveThemeVariables('#38bdf8', '#111827', '#0b0f19')
      );
      keysToRemove.forEach((prop) => {
        root.style.removeProperty(prop);
      });
    }
  }, [mode, navbarStyle, customColors, activePreset]);

  /**
   * Selecting a preset always switches to 'custom' mode so the preset's
   * specific colors are applied via inline vars, overriding the CSS tokens.
   * The preset's own 'mode' field (light/dark) is no longer used to set
   * data-theme directly — isDarkHex() determines that from the surface color.
   */
  const selectPreset = (presetId) => {
    const preset = THEME_PRESETS.find((p) => p.id === presetId);
    if (preset) {
      const newColors = {
        accent: preset.accent,
        surface: preset.surface,
        background: preset.background,
      };
      localStorage.setItem('portfolio-custom-colors', JSON.stringify(newColors));
      setActivePreset(preset.id);
      setCustomColors(newColors);
      setMode('custom'); // Always use custom so inline vars override CSS tokens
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
