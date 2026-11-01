import React from 'react';
import { Icon } from '../../../../assets/icons/Icon';

export function ThemeIcon({ mode = 'dark', size = 18 }) {
  if (mode === 'light') {
    // Sun partially behind cloud
    return (
      <span style={{ position: 'relative', display: 'inline-flex', width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
        <span style={{ position: 'absolute', top: -2, right: -2, color: '#f59e0b' }}>
          <Icon name="sun" size={size * 0.85} />
        </span>
        <span style={{ position: 'absolute', bottom: -2, left: -2, color: 'var(--text-muted)' }}>
          <Icon name="cloud" size={size * 0.85} />
        </span>
      </span>
    );
  }

  if (mode === 'dark') {
    // Moon partially behind cloud
    return (
      <span style={{ position: 'relative', display: 'inline-flex', width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
        <span style={{ position: 'absolute', top: -2, right: -2, color: '#38bdf8' }}>
          <Icon name="moon" size={size * 0.85} />
        </span>
        <span style={{ position: 'absolute', bottom: -2, left: -2, color: 'var(--text-muted)' }}>
          <Icon name="cloud" size={size * 0.85} />
        </span>
      </span>
    );
  }

  // Custom: palette with paintbrush
  return (
    <span style={{ position: 'relative', display: 'inline-flex', width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <span style={{ position: 'absolute', left: 0, top: 0, color: 'var(--text-accent)' }}>
        <Icon name="palette" size={size * 0.85} />
      </span>
      <span style={{ position: 'absolute', right: -2, bottom: -2, color: '#f43f5e' }}>
        <Icon name="brush" size={size * 0.75} />
      </span>
    </span>
  );
}
