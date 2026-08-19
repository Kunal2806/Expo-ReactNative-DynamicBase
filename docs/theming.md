# Theming

## Palettes

`src/constants/colors.ts` exports `lightTheme` and `darkTheme` with identical keys, and the `ThemeColors` type derived from `lightTheme`.

| Token | Light | Dark | Typical use |
| --- | --- | --- | --- |
| `background` | `#FFFFFF` | `#121212` | screen background |
| `text` | `#000000` | `#FFFFFF` | body text |
| `primary` | `#6200EE` | `#BB86FC` | accents, selected states |
| `secondary` | `#03DAC6` | `#03DAC6` | secondary accents |
| `surface` | `#F5F5F5` | `#1E1E1E` | cards, panels |
| `error` | `#B00020` | `#CF6679` | error states |
| `card` | `#FFFFFF` | `#1E1E1E` | card background |
| `border` | `#E0E0E0` | `#333333` | borders, inactive chips |
| `notification` | `#FF4081` | `#FF4081` | badges |

## Using the theme

```tsx
const { theme, mode, isDark, toggleTheme } = useTheme();

<View style={{ backgroundColor: theme.surface, borderColor: theme.border }}>
  <Text style={{ color: theme.text }}>Hello</Text>
</View>
```

- `theme` — the active palette object.
- `mode` — `'light' | 'dark'`.
- `isDark` — convenience boolean.
- `toggleTheme()` — flips the mode and persists it under `themeMode`.

`useTheme()` throws if called outside `ThemeProvider`.

## Adding a color token

Add the key to **both** `lightTheme` and `darkTheme`. `ThemeColors` is `typeof lightTheme`, so a key added only to the light palette makes `darkTheme` structurally incompatible wherever the type is used explicitly.

## Adding a third theme

1. Export another palette from `colors.ts` with the same keys.
2. Widen `ThemeMode` in `ThemeContext.tsx` (e.g. `'light' | 'dark' | 'sepia'`).
3. Replace `toggleTheme` with a `setMode(mode)` setter, or keep `toggleTheme` for the two main modes and add `setMode` alongside it.
4. Replace the `mode === 'light' ? lightTheme : darkTheme` ternary with a lookup map.

## Following the OS setting

The base always starts in light mode and ignores the system appearance. To follow it, seed state from `useColorScheme()` from `react-native` when no saved value exists:

```tsx
const systemScheme = useColorScheme();
...
const savedMode = await storage.get('themeMode');
setMode(savedMode ?? (systemScheme === 'dark' ? 'dark' : 'light'));
```

Also set `userInterfaceStyle` in `app.json` to `automatic` so native surfaces match.

## Status bar

`App.tsx` renders `<StatusBar style="auto" />` from `expo-status-bar`, which picks the bar style from the background it sits on.
