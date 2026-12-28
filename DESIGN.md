# Tourism Explorer design

Style reference: [Airbnb on Refero](https://styles.refero.design/style/c2325884-4391-4688-85cd-e143f5107517). We borrow its colours and rules, not its logo, fonts or pictures.

**Idea:** a quiet white or dark frame, so the place photos stand out, with one red for actions.

**Where the colours live:** `src/frontend/TourismExplorer.jsx` (the component) and `demo/style.css` (the demo page)

| Use | Colour |
|---|---|
| Page (light / dark) | `#f7f7f7 / #121212` |
| Cards (light / dark) | `#ffffff / #222222` |
| Main text (light / dark) | `#222222 / #f7f7f7` |
| Quiet text (light / dark) | `#6a6a6a / #a8a8a8` |
| Buttons and pins | `#e00b41` |
| Red text on dark | `#ff7a90` |

## Rules

- Red is for actions: search, directions and map pins.
- The chosen filter or tab is black on light screens and white on dark ones.
- The search box and button are fully round.

## What we changed from the reference

Airbnb's brighter red (`#ff385c`) is too light behind white text, so we use its darker red. Airbnb is light only; we also support dark mode.
