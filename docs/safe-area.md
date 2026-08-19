# Safe area

The app is wrapped in `SafeAreaProvider` from `react-native-safe-area-context`, so `useSafeAreaInsets()` is available anywhere in the tree.

## Helpers

`src/utils/safeArea.ts` exports two helpers that take the insets object:

```tsx
const insets = useSafeAreaInsets();

safeAreaPadding(insets);
// { paddingTop, paddingBottom, paddingLeft, paddingRight }

getSafeAreaStyles(insets);
// { top, bottom, left, right, statusBarHeight }
```

Both fall back to `StatusBar.currentHeight` for the top inset when the reported inset is 0, which covers Android devices where the inset is not provided. `getSafeAreaStyles` additionally reports `statusBarHeight`, using `StatusBar.currentHeight` on Android and the top inset on iOS.

Both take `insets: any`; type them as `EdgeInsets` from `react-native-safe-area-context` if you want the checks.

## Usage pattern

`HomeScreen` applies vertical insets to the outer container and merges horizontal insets with content padding:

```tsx
<View style={{ paddingTop: safeArea.paddingTop, paddingBottom: safeArea.paddingBottom }}>
  <ScrollView contentContainerStyle={{
    paddingLeft: Math.max(space.lg, safeArea.paddingLeft),
    paddingRight: Math.max(space.lg, safeArea.paddingRight),
  }}>
```

Keeping insets on the outer `View` and padding on the scroll content means the scrollbar and background still extend to the screen edges while content stays clear of notches and the home indicator.

## Platform notes

- `app.json` sets `android.edgeToEdgeEnabled: true`, so Android content draws behind the system bars and the insets must be honoured.
- `newArchEnabled: true` — the app runs on the React Native New Architecture.
- Landscape orientation is not enabled (`orientation: "portrait"`), but the left/right insets are still handled, so rotating support later needs no layout rework.
- Prefer these helpers over the `SafeAreaView` component when a background color or scroll surface must extend past the safe area.
