// src/contexts/SpacingContext.tsx

import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import { storage } from '../utils/storage';

type SpacingScale = 'compact' | 'comfortable' | 'spacious' | 'generous';

interface SpacingContextType {
  spacingScale: SpacingScale;
  setSpacingScale: (scale: SpacingScale) => void;
  getSpacing: (baseSize: number) => number;
}

const SpacingContext = createContext<SpacingContextType | undefined>(undefined);

const scaleMap = {
  compact: 0.7,
  comfortable: 1,
  spacious: 1.3,
  generous: 1.6,
};

export function SpacingProvider({ children }: { children: ReactNode }) {
  const [spacingScale, setSpacingScale] = useState<SpacingScale>('comfortable');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadSpacingScale = async () => {
      try {
        const savedScale = await storage.get('spacingScale');
        if (savedScale) {
          setSpacingScale(savedScale);
        }
      } catch (error) {
        console.error('Error loading spacing scale:', error);
      } finally {
        setLoading(false);
      }
    };
    loadSpacingScale();
  }, []);

  const handleSetSpacingScale = async (scale: SpacingScale) => {
    setSpacingScale(scale);
    await storage.set('spacingScale', scale);
  };

  const getSpacing = (baseSize: number) => {
    return baseSize * scaleMap[spacingScale];
  };

  if (loading) {
    return null;
  }

  return (
    <SpacingContext.Provider
      value={{
        spacingScale,
        setSpacingScale: handleSetSpacingScale,
        getSpacing,
      }}
    >
      {children}
    </SpacingContext.Provider>
  );
}

export function useSpacing() {
  const context = useContext(SpacingContext);
  if (context === undefined) {
    throw new Error('useSpacing must be used within a SpacingProvider');
  }
  return context;
}