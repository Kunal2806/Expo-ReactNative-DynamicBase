// src/contexts/TypographyContext.tsx

import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import { storage } from '../utils/storage';

type FontScale = 'small' | 'medium' | 'large' | 'xlarge';

interface TypographyContextType {
  fontScale: FontScale;
  setFontScale: (scale: FontScale) => void;
  getFontSize: (baseSize: number) => number;
}

const TypographyContext = createContext<TypographyContextType | undefined>(undefined);

const scaleMap = {
  small: 0.8,
  medium: 1,
  large: 1.2,
  xlarge: 1.4,
};

export function TypographyProvider({ children }: { children: ReactNode }) {
  const [fontScale, setFontScale] = useState<FontScale>('medium');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadFontScale = async () => {
      try {
        const savedScale = await storage.get('fontScale');
        if (savedScale) {
          setFontScale(savedScale);
        }
      } catch (error) {
        console.error('Error loading font scale:', error);
      } finally {
        setLoading(false);
      }
    };
    loadFontScale();
  }, []);

  const handleSetFontScale = async (scale: FontScale) => {
    setFontScale(scale);
    await storage.set('fontScale', scale);
  };

  const getFontSize = (baseSize: number) => {
    return baseSize * scaleMap[fontScale];
  };

  if (loading) {
    return null;
  }

  return (
    <TypographyContext.Provider
      value={{
        fontScale,
        setFontScale: handleSetFontScale,
        getFontSize,
      }}
    >
      {children}
    </TypographyContext.Provider>
  );
}

export function useTypography() {
  const context = useContext(TypographyContext);
  if (context === undefined) {
    throw new Error('useTypography must be used within a TypographyProvider');
  }
  return context;
}