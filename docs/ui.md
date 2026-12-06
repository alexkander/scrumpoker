# UI design: mobile first

The app is used mostly from phones during the meeting, but also from desktop browsers (e.g. by
whoever is sharing their screen). It is designed **mobile first**, and the web version must look
well proportioned: neither a stretched phone layout nor a narrow column lost in the screen.

## Mobile first

- Base styles are the phone styles (reference width: 360 px). Larger screens are added with
  `@media (min-width: ...)`, never the other way around (`max-width`).
- A single vertical reading axis on phones; no horizontal scrolling.
- Touch targets of at least 44 × 44 px; main actions within thumb reach (bottom of the screen).
- Typography and spacing in `rem`; `clamp()` for sizes that should scale with the viewport.
- Respect safe areas (`env(safe-area-inset-*)`) and use `dvh` instead of `vh` for full-screen
  heights.

## Proportions on the web

- Reference breakpoints: `600px` (tablet) and `1024px` (desktop).
- Cap the content width (centered `max-width`) so text lines, forms and lists do not stretch edge
  to edge. Use the extra space to show more at once (e.g. cards and results side by side), not to
  make elements bigger.
- Cards keep their proportions (`aspect-ratio`) and grow moderately: on desktop the grid gains
  columns, not giant cards.
- Pointer interactions as well as touch: `:hover` and `:focus-visible` states, keyboard
  navigation.

## Verification

Check every screen at least at: 360 × 640, 390 × 844 (phone), 768 × 1024 (tablet), 1280 × 800
and 1920 × 1080 (desktop).
