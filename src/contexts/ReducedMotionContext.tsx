'use client';

import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

interface ReducedMotionContextValue {
  reducedMotion: boolean;
  setReducedMotion: (value: boolean) => void;
}

const ReducedMotionContext = createContext<ReducedMotionContextValue>({
  reducedMotion: false,
  setReducedMotion: () => {},
});

export function ReducedMotionProvider({ children }: { children: ReactNode }) {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);

    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  return (
    <ReducedMotionContext.Provider value={{ reducedMotion, setReducedMotion }}>
      {children}
    </ReducedMotionContext.Provider>
  );
}

export function useReducedMotion() {
  return useContext(ReducedMotionContext);
}
