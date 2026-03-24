import { useCallback } from 'react';

export const useHapticFeedback = () => {
  const triggerHaptic = useCallback((pattern: number | number[] = 50) => {
    if (typeof window !== 'undefined' && navigator.vibrate) {
      // Catch exceptions just in case of weird browser policies
      try {
        navigator.vibrate(pattern);
      } catch (e) {
        // Silently fail if vibrate is blocked
      }
    }
  }, []);

  const triggerImpact = useCallback(() => {
    triggerHaptic([50, 50, 50]);
  }, [triggerHaptic]);

  const triggerLight = useCallback(() => {
    triggerHaptic(20);
  }, [triggerHaptic]);

  return { triggerHaptic, triggerImpact, triggerLight };
};
