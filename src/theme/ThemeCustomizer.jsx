import React from 'react';
import { useTheme } from './ThemeProvider';
import styles from './ThemeCustomizer.module.css';

export function ThemeCustomizer() {
  const {
    presets,
    activePreset,
    selectPreset,
    customColors,
    updateCustomColor,
    navbarStyle,
    setNavbarStyle,
  } = useTheme();

  return (
    <div className={styles.container}>
      {/* Navbar Visual Treatment */}
      <div className={styles.section}>
        <div className={styles.title}>Navbar Style</div>
        <div className={styles.styleToggleGroup}>
          {['hybrid', 'glass', 'neumorphic'].map((style) => (
            <button
              key={style}
              type="button"
              className={`${styles.styleButton} ${navbarStyle === style ? styles.styleActive : ''}`}
              onClick={() => setNavbarStyle(style)}
            >
              {style}
            </button>
          ))}
        </div>
      </div>

      {/* Preset Palettes */}
      <div className={styles.section}>
        <div className={styles.title}>Theme Presets</div>
        <div className={styles.presetsGrid}>
          {presets.map((preset) => (
            <button
              key={preset.id}
              type="button"
              className={`${styles.presetCard} ${activePreset === preset.id ? styles.presetActive : ''}`}
              onClick={() => selectPreset(preset.id)}
            >
              <span
                className={styles.colorPreview}
                style={{ backgroundColor: preset.accent }}
              />
              <span className={styles.presetName}>{preset.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Visitor Custom Colors */}
      <div className={styles.section}>
        <div className={styles.title}>Custom Palette</div>
        <div className={styles.customInputs}>
          <div className={styles.inputRow}>
            <span className={styles.label}>Accent Color</span>
            <input
              type="color"
              className={styles.colorPicker}
              value={customColors.accent}
              onChange={(e) => updateCustomColor('accent', e.target.value)}
              title="Pick accent color"
            />
          </div>
          <div className={styles.inputRow}>
            <span className={styles.label}>Surface Color</span>
            <input
              type="color"
              className={styles.colorPicker}
              value={customColors.surface}
              onChange={(e) => updateCustomColor('surface', e.target.value)}
              title="Pick surface color"
            />
          </div>
          <div className={styles.inputRow}>
            <span className={styles.label}>Background Color</span>
            <input
              type="color"
              className={styles.colorPicker}
              value={customColors.background}
              onChange={(e) => updateCustomColor('background', e.target.value)}
              title="Pick background color"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
