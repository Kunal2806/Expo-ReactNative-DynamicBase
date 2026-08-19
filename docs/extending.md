# Extending the base

## Add a screen

1. Create `src/screens/MyScreen.tsx`.
2. Pull in what you need: `useTheme()`, `useTypography()`, `useSpacing()`, `useSafeAreaInsets()`.
3. Keep static rules in `StyleSheet.create` and apply theme/scale/inset values inline.

```tsx
export default function MyScreen() {
  const insets = useSafeAreaInsets();
  const { theme } = useTheme();
  const { getFontSize } = useTypography();
  const { getSpacing } = useSpacing();
  const space = getDynamicSpacing(getSpacing);
  const safeArea = safeAreaPadding(insets);

  return (
    <View style={[styles.container, {
      backgroundColor: theme.background,
      paddingTop: safeArea.paddingTop,
      padding: space.lg,
    }]}>
      <Text style={{ color: theme.text, fontSize: getFontSize(16) }}>Content</Text>
    </View>
  );
}
```

## Add navigation

No navigation library is installed. To add one:

```bash
npx expo install @react-navigation/native @react-navigation/native-stack react-native-screens
```

Place `NavigationContainer` inside `SpacingProvider` in `App.tsx` so screens can read all contexts, and feed `theme` into React Navigation's `theme` prop so navigator chrome follows the app palette.

## Add another preference context

Mirror the existing contexts — they all follow the same shape:

1. Define the value union and a `scaleMap`/lookup if it is numeric.
2. `useState` for the value plus `loading`.
3. `useEffect` reading `storage.get('<key>')` on mount, clearing `loading` in `finally`.
4. A setter that updates state and calls `storage.set('<key>', value)`.
5. `return null` while `loading`.
6. A `useX()` hook that throws when the context is `undefined`.
7. Nest the provider in `App.tsx`.

Keep the new key distinct from `themeMode`, `fontScale`, and `spacingScale`.

## Reset stored preferences

There is no reset UI. To clear during development:

```tsx
import AsyncStorage from '@react-native-async-storage/async-storage';
await AsyncStorage.multiRemove(['themeMode', 'fontScale', 'spacingScale']);
```

Reloading the app afterwards restores the defaults (light / medium / comfortable).

## Tooling not yet set up

The repo has no linter, formatter, test runner, or CI configuration, and `tsconfig.json` only extends `expo/tsconfig.base` with empty `compilerOptions`. Reasonable next steps:

- `npx tsc --noEmit` for type checking (add it as an `npm run typecheck` script).
- ESLint via `npx expo lint`.
- Jest with `jest-expo` for unit tests of the utils and contexts.
