// App.tsx

import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ThemeProvider } from './src/contexts/ThemeContext';
import { TypographyProvider } from './src/contexts/TypographyContext';
import { SpacingProvider } from './src/contexts/SpacingContext';
import HomeScreen from './src/screens/HomeScreen';

export default function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <TypographyProvider>
          <SpacingProvider>
            <StatusBar style="auto" />
            <HomeScreen />
          </SpacingProvider>
        </TypographyProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}