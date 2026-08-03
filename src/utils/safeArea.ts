// src/utils/safeArea.ts

import { Platform, StatusBar } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export const getSafeAreaStyles = (insets: any) => {
  return {
    top: insets.top || StatusBar.currentHeight || 0,
    bottom: insets.bottom || 0,
    left: insets.left || 0,
    right: insets.right || 0,
    statusBarHeight: Platform.OS === 'android' ? StatusBar.currentHeight || 0 : insets.top || 0,
  };
};

export const safeAreaPadding = (insets: any) => ({
  paddingTop: insets.top || StatusBar.currentHeight || 0,
  paddingBottom: insets.bottom || 0,
  paddingLeft: insets.left || 0,
  paddingRight: insets.right || 0,
});