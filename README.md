# DynamicApp

An Expo / React Native starter base with runtime-adjustable **theme (light/dark)**, **typography scale**, **spacing scale**, and **safe-area handling**. All user choices are persisted with AsyncStorage and restored on the next launch.

## Requirements

- Node.js 18+
- npm
- Expo Go on a device, or an Android emulator / iOS simulator

## Getting started

```bash
npm install
npm start        # Expo dev server (press a / i / w)
npm run android
npm run ios
npm run web
```

## Project structure

```
App.tsx                       Provider composition + HomeScreen
index.js                      Expo root registration
src/
  constants/
    colors.ts                 lightTheme / darkTheme palettes
    typography.ts             base text styles (heading1..caption, button)
    spacing.ts                base spacing scale (xs..xxxl)
  contexts/
    ThemeContext.tsx          light/dark mode + persistence
    TypographyContext.tsx     font scale (small..xlarge) + persistence
    SpacingContext.tsx        spacing scale (compact..generous) + persistence
  utils/
    storage.ts                JSON-serialising AsyncStorage wrapper
    typography.ts             base typography -> scaled typography
    spacing.ts                base spacing -> scaled spacing
    safeArea.ts               safe-area inset helpers
  screens/
    HomeScreen.tsx            demo screen exercising every feature
```

## Core concepts

Providers are nested in `App.tsx` as `SafeAreaProvider > ThemeProvider > TypographyProvider > SpacingProvider`. Each provider renders `null` while it loads its persisted value, so the UI never flashes a default value before the saved one arrives.

| Hook | Returns | Persisted key |
| --- | --- | --- |
| `useTheme()` | `theme`, `mode`, `isDark`, `toggleTheme()` | `themeMode` |
| `useTypography()` | `fontScale`, `setFontScale()`, `getFontSize(base)` | `fontScale` |
| `useSpacing()` | `spacingScale`, `setSpacingScale()`, `getSpacing(base)` | `spacingScale` |

Each hook throws if used outside its provider.

## Usage example

```tsx
import { useTheme } from '../contexts/ThemeContext';
import { useTypography } from '../contexts/TypographyContext';
import { useSpacing } from '../contexts/SpacingContext';
import { getDynamicTypography } from '../utils/typography';
import { getDynamicSpacing } from '../utils/spacing';

function Card() {
  const { theme } = useTheme();
  const { getFontSize } = useTypography();
  const { getSpacing } = useSpacing();

  const type = getDynamicTypography(getFontSize);
  const space = getDynamicSpacing(getSpacing);

  return (
    <View style={{ backgroundColor: theme.surface, padding: space.md, gap: space.sm }}>
      <Text style={{ color: theme.text, ...type.heading2 }}>Title</Text>
      <Text style={{ color: theme.text, fontSize: getFontSize(14) }}>Body</Text>
    </View>
  );
}
```

## Documentation

- [Architecture](docs/architecture.md) — provider tree, data flow, persistence
- [Theming](docs/theming.md) — palettes, adding colors and themes
- [Typography](docs/typography.md) — text styles and font scaling
- [Spacing](docs/spacing.md) — spacing tokens and density scaling
- [Safe area](docs/safe-area.md) — inset helpers and platform notes
- [Extending the base](docs/extending.md) — adding screens, contexts and tokens

## License

0BSD
