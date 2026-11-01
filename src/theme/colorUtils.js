/**
 * Utility functions for parsing hex colors and calculating luminance,
 * shades, and neumorphic shadow derivations.
 */

export function hexToRgb(hex) {
  let c = hex.replace('#', '').trim();
  if (c.length === 3) {
    c = c.split('').map(x => x + x).join('');
  }
  const num = parseInt(c, 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
}

export function rgbToHex(r, g, b) {
  const clamp = v => Math.min(255, Math.max(0, Math.round(v)));
  return '#' + [clamp(r), clamp(g), clamp(b)].map(x => x.toString(16).padStart(2, '0')).join('');
}

export function getLuminance({ r, g, b }) {
  const a = [r, g, b].map(v => {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
}

export function adjustBrightness(hex, percent) {
  const { r, g, b } = hexToRgb(hex);
  return rgbToHex(
    r + (percent / 100) * 255,
    g + (percent / 100) * 255,
    b + (percent / 100) * 255
  );
}

/**
 * Computes custom properties object based on accent, surface, and background.
 */
export function deriveThemeVariables(accent, surface, background) {
  const surfRgb = hexToRgb(surface);
  const isDark = getLuminance(surfRgb) < 0.45;

  const neuDark = isDark
    ? 'rgba(0, 0, 0, 0.45)'
    : 'rgba(0, 0, 0, 0.12)';
  const neuLight = isDark
    ? 'rgba(255, 255, 255, 0.06)'
    : 'rgba(255, 255, 255, 0.9)';

  const surface2 = adjustBrightness(surface, isDark ? 8 : -4);
  const surface3 = adjustBrightness(surface, isDark ? 16 : -8);
  const textPrimary = isDark ? '#f8fafc' : '#0f172a';
  const textSecondary = isDark ? '#94a3b8' : '#475569';
  const textMuted = isDark ? '#64748b' : '#64748b';
  const border = isDark ? 'rgba(148, 163, 184, 0.14)' : 'rgba(0, 0, 0, 0.09)';
  const borderAccent = `${accent}66`;

  return {
    '--bg-primary': background,
    '--surface-1': surface,
    '--surface-2': surface2,
    '--surface-3': surface3,
    '--text-primary': textPrimary,
    '--text-secondary': textSecondary,
    '--text-muted': textMuted,
    '--text-accent': accent,
    '--border': border,
    '--border-accent': borderAccent,
    '--neu-surface': surface2,
    '--neu-shadow-dark': neuDark,
    '--neu-shadow-light': neuLight,
    '--accent-glow': `${accent}33`,
  };
}
