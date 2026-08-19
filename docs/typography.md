# Typography

## Base styles

`src/constants/typography.ts` defines unscaled text styles:

| Style | fontSize | fontWeight | lineHeight |
| --- | --- | --- | --- |
| `heading1` | 32 | 700 | 40 |
| `heading2` | 24 | 600 | 32 |
| `heading3` | 20 | 600 | 28 |
| `body1` | 16 | 400 | 24 |
| `body2` | 14 | 400 | 20 |
| `caption` | 12 | 400 | 16 |
| `button` | 16 | 600 | 24 |

Weights are asserted as string literals (`'700' as '700'`) so they satisfy React Native's `TextStyle` union rather than widening to `string`.

## Font scale

`TypographyContext` stores one of four scales and exposes `getFontSize`:

| Scale | Multiplier |
| --- | --- |
| `small` | 0.8 |
| `medium` (default) | 1.0 |
| `large` | 1.2 |
| `xlarge` | 1.4 |

```tsx
const { fontScale, setFontScale, getFontSize } = useTypography();

<Text style={{ fontSize: getFontSize(16) }}>Scaled body text</Text>
```

The choice is persisted under `fontScale`.

## Scaled style objects

`getDynamicTypography(getFontSize)` returns the whole table with `fontSize` and `lineHeight` multiplied and weights preserved:

```tsx
const type = getDynamicTypography(getFontSize);

<Text style={{ color: theme.text, ...type.heading1 }}>Title</Text>
```

Scaling `lineHeight` by the same factor keeps line spacing proportional at every scale.

## Notes and limits

- The scale is app-controlled only; the OS accessibility font-size setting is applied on top of it by React Native unless you set `allowFontScaling={false}` on `Text`. Combined with `xlarge` this can produce very large text — cap it with `maxFontSizeMultiplier` if needed.
- `getDynamicTypography` produces a new object per call; memoize on `fontScale` inside frequently re-rendered components.
- Adding a style: add it to `typography.ts` **and** to the object returned by `getDynamicTypography`, otherwise it will not be available in scaled form.
- No custom fonts are loaded; the platform default is used. To add one, load it with `expo-font` in `App.tsx` and add `fontFamily` to the base styles.
