// src/screens/HomeScreen.tsx

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Switch,
  ScrollView,
  Platform
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../contexts/ThemeContext';
import { useTypography } from '../contexts/TypographyContext';
import { useSpacing } from '../contexts/SpacingContext';
import { getDynamicTypography } from '../utils/typography';
import { getDynamicSpacing } from '../utils/spacing';
import { safeAreaPadding } from '../utils/safeArea';

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const { theme, isDark, toggleTheme } = useTheme();
  const { fontScale, setFontScale, getFontSize } = useTypography();
  const { spacingScale, setSpacingScale, getSpacing } = useSpacing();

  const dynamicTypography = getDynamicTypography(getFontSize);
  const dynamicSpacing = getDynamicSpacing(getSpacing);
  const safeArea = safeAreaPadding(insets);

  const fontScaleOptions = [
    { label: 'S', value: 'small' },
    { label: 'M', value: 'medium' },
    { label: 'L', value: 'large' },
    { label: 'XL', value: 'xlarge' },
  ];

  const spacingScaleOptions = [
    { label: 'Compact', value: 'compact' },
    { label: 'Comfortable', value: 'comfortable' },
    { label: 'Spacious', value: 'spacious' },
    { label: 'Generous', value: 'generous' },
  ];

  return (
    <View style={[
      styles.container,
      {
        backgroundColor: theme.background,
        paddingTop: safeArea.paddingTop,
        paddingBottom: safeArea.paddingBottom,
      }
    ]}>
      <ScrollView
        contentContainerStyle={[
          styles.content,
          {
            padding: dynamicSpacing.lg,
            gap: dynamicSpacing.md,
            paddingLeft: Math.max(dynamicSpacing.lg, safeArea.paddingLeft),
            paddingRight: Math.max(dynamicSpacing.lg, safeArea.paddingRight),
          }
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Status Bar Info */}
        <View style={[styles.statusBar, {
          backgroundColor: theme.surface,
          padding: dynamicSpacing.sm,
          borderRadius: dynamicSpacing.xs,
          borderWidth: 1,
          borderColor: theme.border,
        }]}>
          <Text style={[styles.statusText, {
            color: theme.text,
            fontSize: getFontSize(12),
          }]}>
            📱 SafeArea: Top {Math.round(safeArea.paddingTop)}px | Bottom {Math.round(safeArea.paddingBottom)}px
          </Text>
          <Text style={[styles.statusText, {
            color: theme.text,
            fontSize: getFontSize(12),
          }]}>
            Platform: {Platform.OS} | Status Bar: {Platform.OS === 'android' ? '✅' : '✅'}
          </Text>
        </View>

        {/* Header */}
        <View style={[styles.header, { gap: dynamicSpacing.sm }]}>
          <Text style={[styles.heading, {
            color: theme.primary,
            fontSize: getFontSize(28)
          }]}>
            ✅ Dynamic App
          </Text>
          <View style={[styles.themeToggle, { gap: dynamicSpacing.sm }]}>
            <Text style={{ color: theme.text, fontSize: getFontSize(16) }}>
              {isDark ? '🌙' : '☀️'}
            </Text>
            <Switch
              value={isDark}
              onValueChange={toggleTheme}
              trackColor={{ false: '#767577', true: theme.primary }}
              thumbColor={isDark ? theme.secondary : '#f4f3f4'}
            />
          </View>
        </View>

        <Text style={[styles.subheading, {
          color: theme.text,
          fontSize: getFontSize(16),
          marginBottom: dynamicSpacing.md
        }]}>
          Theme, Typography, Spacing & SafeArea
        </Text>

        {/* Font Scale Controls */}
        <View style={[styles.card, {
          backgroundColor: theme.surface,
          borderColor: theme.border,
          padding: dynamicSpacing.md,
          borderRadius: dynamicSpacing.sm,
          gap: dynamicSpacing.sm
        }]}>
          <Text style={[styles.cardTitle, {
            color: theme.text,
            fontSize: getFontSize(16)
          }]}>
            Font Scale: {fontScale.toUpperCase()}
          </Text>
          <View style={[styles.optionRow, { gap: dynamicSpacing.sm }]}>
            {fontScaleOptions.map((option) => (
              <TouchableOpacity
                key={option.value}
                style={[
                  styles.optionButton,
                  {
                    backgroundColor: fontScale === option.value ? theme.primary : theme.border,
                    borderColor: theme.border,
                    padding: dynamicSpacing.sm,
                    borderRadius: dynamicSpacing.xs,
                  }
                ]}
                onPress={() => setFontScale(option.value as any)}
              >
                <Text style={[
                  styles.optionText,
                  {
                    color: fontScale === option.value ? '#fff' : theme.text,
                    fontSize: getFontSize(14),
                  }
                ]}>
                  {option.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Spacing Scale Controls */}
        <View style={[styles.card, {
          backgroundColor: theme.surface,
          borderColor: theme.border,
          padding: dynamicSpacing.md,
          borderRadius: dynamicSpacing.sm,
          gap: dynamicSpacing.sm
        }]}>
          <Text style={[styles.cardTitle, {
            color: theme.text,
            fontSize: getFontSize(16)
          }]}>
            Spacing: {spacingScale.toUpperCase()}
          </Text>
          <View style={[styles.optionRow, { gap: dynamicSpacing.sm }]}>
            {spacingScaleOptions.map((option) => (
              <TouchableOpacity
                key={option.value}
                style={[
                  styles.optionButton,
                  {
                    backgroundColor: spacingScale === option.value ? theme.primary : theme.border,
                    borderColor: theme.border,
                    padding: dynamicSpacing.sm,
                    borderRadius: dynamicSpacing.xs,
                  }
                ]}
                onPress={() => setSpacingScale(option.value as any)}
              >
                <Text style={[
                  styles.optionText,
                  {
                    color: spacingScale === option.value ? '#fff' : theme.text,
                    fontSize: getFontSize(12),
                  }
                ]}>
                  {option.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Spacing Preview */}
        <View style={[styles.card, {
          backgroundColor: theme.surface,
          borderColor: theme.border,
          padding: dynamicSpacing.md,
          borderRadius: dynamicSpacing.sm,
          gap: dynamicSpacing.sm
        }]}>
          <Text style={[styles.cardTitle, {
            color: theme.text,
            fontSize: getFontSize(16)
          }]}>
            Spacing Preview
          </Text>
          <View style={[styles.spacingPreview, { gap: dynamicSpacing.sm }]}>
            <View style={[styles.spacingRow, { gap: dynamicSpacing.xs }]}>
              <View style={[styles.spacingBox, {
                padding: dynamicSpacing.xs,
                backgroundColor: theme.primary
              }]}>
                <Text style={[styles.spacingText, { fontSize: getFontSize(10) }]}>xs</Text>
              </View>
              <View style={[styles.spacingBox, {
                padding: dynamicSpacing.sm,
                backgroundColor: theme.secondary
              }]}>
                <Text style={[styles.spacingText, { fontSize: getFontSize(10) }]}>sm</Text>
              </View>
              <View style={[styles.spacingBox, {
                padding: dynamicSpacing.md,
                backgroundColor: theme.primary
              }]}>
                <Text style={[styles.spacingText, { fontSize: getFontSize(10) }]}>md</Text>
              </View>
            </View>
            <View style={[styles.spacingRow, { gap: dynamicSpacing.sm }]}>
              <View style={[styles.spacingBox, {
                padding: dynamicSpacing.lg,
                backgroundColor: theme.secondary
              }]}>
                <Text style={[styles.spacingText, { fontSize: getFontSize(10) }]}>lg</Text>
              </View>
              <View style={[styles.spacingBox, {
                padding: dynamicSpacing.xl,
                backgroundColor: theme.primary
              }]}>
                <Text style={[styles.spacingText, { fontSize: getFontSize(10) }]}>xl</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Typography Preview */}
        <View style={[styles.card, {
          backgroundColor: theme.surface,
          borderColor: theme.border,
          padding: dynamicSpacing.md,
          borderRadius: dynamicSpacing.sm,
          gap: dynamicSpacing.sm
        }]}>
          <Text style={[styles.cardTitle, {
            color: theme.text,
            fontSize: getFontSize(16)
          }]}>
            Typography Preview
          </Text>
          <Text style={[styles.heading1, {
            color: theme.text,
            ...dynamicTypography.heading1
          }]}>
            Heading 1
          </Text>
          <Text style={[styles.heading2, {
            color: theme.text,
            ...dynamicTypography.heading2
          }]}>
            Heading 2
          </Text>
          <Text style={[styles.body1, {
            color: theme.text,
            ...dynamicTypography.body1
          }]}>
            Body 1 - Regular text with dynamic font size
          </Text>
          <Text style={[styles.body2, {
            color: theme.text,
            ...dynamicTypography.body2
          }]}>
            Body 2 - Small text with dynamic font size
          </Text>
        </View>

        {/* SafeArea Info */}
        <View style={[styles.card, {
          backgroundColor: theme.surface,
          borderColor: theme.border,
          padding: dynamicSpacing.md,
          borderRadius: dynamicSpacing.sm,
          gap: dynamicSpacing.sm
        }]}>
          <Text style={[styles.cardTitle, {
            color: theme.text,
            fontSize: getFontSize(16)
          }]}>
            SafeArea Info
          </Text>
          <Text style={[styles.body1, {
            color: theme.text,
            ...dynamicTypography.body1
          }]}>
            Top: {Math.round(safeArea.paddingTop)}px
          </Text>
          <Text style={[styles.body1, {
            color: theme.text,
            ...dynamicTypography.body1
          }]}>
            Bottom: {Math.round(safeArea.paddingBottom)}px
          </Text>
          <Text style={[styles.body1, {
            color: theme.text,
            ...dynamicTypography.body1
          }]}>
            Left: {Math.round(safeArea.paddingLeft)}px
          </Text>
          <Text style={[styles.body1, {
            color: theme.text,
            ...dynamicTypography.body1
          }]}>
            Right: {Math.round(safeArea.paddingRight)}px
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
  },
  statusBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  statusText: {
    fontWeight: '500',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  heading: {
    fontWeight: 'bold',
    flex: 1,
  },
  themeToggle: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  subheading: {
    opacity: 0.7,
  },
  card: {
    borderWidth: 1,
  },
  cardTitle: {
    fontWeight: '600',
  },
  heading1: {
    fontWeight: '700',
  },
  heading2: {
    fontWeight: '600',
  },
  body1: {
    fontWeight: '400',
  },
  body2: {
    fontWeight: '400',
  },
  optionRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  optionButton: {
    flex: 1,
    minWidth: 40,
    alignItems: 'center',
    borderWidth: 1,
  },
  optionText: {
    fontWeight: '600',
  },
  spacingPreview: {
    alignItems: 'flex-start',
  },
  spacingRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
  },
  spacingBox: {
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  spacingText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});