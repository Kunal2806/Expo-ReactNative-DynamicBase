// src/utils/spacing.ts

import { spacing as baseSpacing } from '../constants/spacing';

export const getDynamicSpacing = (getSpacing: (size: number) => number) => {
  return {
    xs: getSpacing(baseSpacing.xs),
    sm: getSpacing(baseSpacing.sm),
    md: getSpacing(baseSpacing.md),
    lg: getSpacing(baseSpacing.lg),
    xl: getSpacing(baseSpacing.xl),
    xxl: getSpacing(baseSpacing.xxl),
    xxxl: getSpacing(baseSpacing.xxxl),
  };
};