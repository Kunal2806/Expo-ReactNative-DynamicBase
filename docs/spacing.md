# Spacing

## Base scale

`src/constants/spacing.ts`:

| Token | Value (px) |
| --- | --- |
| `xs` | 4 |
| `sm` | 8 |
| `md` | 16 |
| `lg` | 24 |
| `xl` | 32 |
| `xxl` | 48 |
| `xxxl` | 64 |

## Density scale

`SpacingContext` multiplies every base value by the selected density:

| Scale | Multiplier |
| --- | --- |
| `compact` | 0.7 |
| `comfortable` (default) | 1.0 |
| `spacious` | 1.3 |
| `generous` | 1.6 |

```tsx
const { spacingScale, setSpacingScale, getSpacing } = useSpacing();

<View style={{ padding: getSpacing(16) }} />
```

The choice is persisted under `spacingScale`.

## Scaled tokens

`getDynamicSpacing(getSpacing)` returns the whole token set already multiplied:

```tsx
const space = getDynamicSpacing(getSpacing);

<View style={{ padding: space.md, gap: space.sm, borderRadius: space.xs }} />
```

Use these for padding, margin, `gap`, and border radii so density changes stay consistent across the UI.

## Guidelines

- Prefer `gap` on a container over margins on children — `HomeScreen` uses this throughout and it keeps spacing driven by a single value.
- Don't scale things that should stay fixed: hairline border widths, icon sizes, and minimum touch targets (keep those at 44px or more even in `compact`).
- Combine with safe-area insets using `Math.max`, as `HomeScreen` does for horizontal padding, so `compact` never lets content slide under a notch.
- Adding a token: add it to `spacing.ts` **and** to the object returned by `getDynamicSpacing`.
