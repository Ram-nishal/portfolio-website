import React, { useState } from 'react';
import styles from './PhotoCard.module.css';

export function PhotoCard({
  src,
  alt = '',
  shape = 'rectangle',
  fallbackText = '',
  className = '',
}) {
  const [hasError, setHasError] = useState(false);

  const shapeClass = styles[shape] || styles.rectangle;

  const showFallback = !src || hasError;

  return (
    <div className={`${styles.wrapper} ${shapeClass} ${className}`}>
      {showFallback ? (
        <div className={styles.fallback}>
          <span>{fallbackText || alt || 'Photo'}</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          className={styles.image}
          onError={() => setHasError(true)}
          loading="lazy"
        />
      )}
    </div>
  );
}
