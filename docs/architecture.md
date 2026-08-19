# Architecture

## Provider tree

`App.tsx` composes four providers around the screen:

```
SafeAreaProvider          (react-native-safe-area-context)
└── ThemeProvider         light/dark palette
    └── TypographyProvider  font scale
        └── SpacingProvider   spacing scale
            └── HomeScreen
```

The order matters only in that `SafeAreaProvider` must be outermost for `useSafeAreaInsets()` to work. The three app providers are independent of each other.

## Layers

1. **Constants** (`src/constants`) — static design tokens: palettes, base text styles, base spacing steps. No React, no state.
2. **Contexts** (`src/contexts`) — hold the current user preference, persist it, and expose a scaling function.
3. **Utils** (`src/utils`) — pure functions that turn a scaling function plus base tokens into ready-to-use style objects, plus the storage wrapper and safe-area helpers.
4. **Screens** (`src/screens`) — consume hooks and utils, and apply the values inline on top of static `StyleSheet` rules.

Static layout rules (flex direction, alignment, font weight) live in `StyleSheet.create`; anything that depends on theme, font scale, spacing scale or insets is applied as an inline style object after it.

## Data flow

```
user taps control
   -> context setter (e.g. setFontScale('large'))
        -> setState  ......... re-renders consumers
        -> storage.set(key)  . writes JSON to AsyncStorage
```

On mount, each provider reads its key with `storage.get(key)` inside a `useEffect`, sets state if a value exists, and clears its `loading` flag. While `loading` is true the provider returns `null`, so nothing renders with default values that would then jump to the saved value.

Because every provider returns `null` while loading, the app shows a blank screen until all three hydrate. Replace those `return null` branches with a splash/loading component if you want a visible loading state.

## Persistence

`src/utils/storage.ts` wraps AsyncStorage with `JSON.stringify` / `JSON.parse` and swallows errors (logging them, returning `null` on read failure). Keys used by the base:

| Key | Values |
| --- | --- |
| `themeMode` | `light`, `dark` |
| `fontScale` | `small`, `medium`, `large`, `xlarge` |
| `spacingScale` | `compact`, `comfortable`, `spacious`, `generous` |

`storage.get` is untyped (returns whatever was stored), so a corrupted or stale value is written straight into state. Validate against the allowed values if that matters for your app.

## Rendering cost

`getDynamicTypography` and `getDynamicSpacing` build new objects on every render. They are tiny, but for large lists memoize them with `useMemo` keyed on `fontScale` / `spacingScale`.
