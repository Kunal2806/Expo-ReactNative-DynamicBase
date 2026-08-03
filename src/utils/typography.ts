// src/utils/typography.ts

import { typography } from '../constants/typography';

export const getDynamicTypography = (getFontSize: (size: number) => number) => {
  return {
    heading1: {
      fontSize: getFontSize(typography.heading1.fontSize),
      fontWeight: typography.heading1.fontWeight,
      lineHeight: getFontSize(typography.heading1.lineHeight),
    },
    heading2: {
      fontSize: getFontSize(typography.heading2.fontSize),
      fontWeight: typography.heading2.fontWeight,
      lineHeight: getFontSize(typography.heading2.lineHeight),
    },
    heading3: {
      fontSize: getFontSize(typography.heading3.fontSize),
      fontWeight: typography.heading3.fontWeight,
      lineHeight: getFontSize(typography.heading3.lineHeight),
    },
    body1: {
      fontSize: getFontSize(typography.body1.fontSize),
      fontWeight: typography.body1.fontWeight,
      lineHeight: getFontSize(typography.body1.lineHeight),
    },
    body2: {
      fontSize: getFontSize(typography.body2.fontSize),
      fontWeight: typography.body2.fontWeight,
      lineHeight: getFontSize(typography.body2.lineHeight),
    },
    caption: {
      fontSize: getFontSize(typography.caption.fontSize),
      fontWeight: typography.caption.fontWeight,
      lineHeight: getFontSize(typography.caption.lineHeight),
    },
    button: {
      fontSize: getFontSize(typography.button.fontSize),
      fontWeight: typography.button.fontWeight,
      lineHeight: getFontSize(typography.button.lineHeight),
    },
  };
};