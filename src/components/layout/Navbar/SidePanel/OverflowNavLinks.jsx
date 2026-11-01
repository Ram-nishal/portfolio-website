import React from 'react';

export function OverflowNavLinks({ items = [], activeSection = '', onItemClick }) {
  if (!items.length) {
    return (
      <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', textAlign: 'center', padding: '20px 0' }}>
        All navigation links fit in the top bar.
      </div>
    );
  }

  const handleClick = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      element.scrollIntoView({
        behavior: prefersReduced ? 'auto' : 'smooth',
      });
      window.history.pushState(null, '', `#${id}`);
    }
    if (onItemClick) onItemClick(id);
  };

  return (
    <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
      {items.map((item) => {
        const isActive = activeSection === item.id;
        return (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              onClick={(e) => handleClick(e, item.id)}
              style={{
                display: 'block',
                padding: '10px 14px',
                borderRadius: 'var(--radius-sm)',
                color: isActive ? 'var(--text-accent)' : 'var(--text-primary)',
                background: isActive ? 'var(--surface-2)' : 'transparent',
                fontWeight: isActive ? 600 : 500,
                fontSize: '0.95rem',
                transition: 'background var(--transition-fast), color var(--transition-fast)',
              }}
            >
              {item.label}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
