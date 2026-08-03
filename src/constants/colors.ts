// src/constants/colors.ts

export const lightTheme = {
  background: '#FFFFFF',
  text: '#000000',
  primary: '#6200EE',
  secondary: '#03DAC6',
  surface: '#F5F5F5',
  error: '#B00020',
  card: '#FFFFFF',
  border: '#E0E0E0',
  notification: '#FF4081',
};

export const darkTheme = {
  background: '#121212',
  text: '#FFFFFF',
  primary: '#BB86FC',
  secondary: '#03DAC6',
  surface: '#1E1E1E',
  error: '#CF6679',
  card: '#1E1E1E',
  border: '#333333',
  notification: '#FF4081',
};

export type ThemeColors = typeof lightTheme;