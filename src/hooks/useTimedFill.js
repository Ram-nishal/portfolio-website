import { useRef, useState, useCallback, useEffect } from 'react';

/**
 * Hook for click true color-swap interaction with a timed reset.
 * @param {number} duration - Time in milliseconds before state resets (default 2000ms).
 */
export function useTimedFill(duration = 2000) {
  const [filled, setFilled] = useState(false);
  const timeoutRef = useRef(null);

  const trigger = useCallback(() => {
    setFilled(true);
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      setFilled(false);
    }, duration);
  }, [duration]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return [filled, trigger];
}
