# Product Compare

Make smarter purchase decisions with side-by-side product comparisons — pick up to three products and see exactly where they differ and which one wins each row.

**Live demo:** https://product-comparision-app.netlify.app/

![Comparison table with best-value highlights](docs/screenshot.png)

## Features

- Search the catalogue by product name or brand
- Select **2–3 products**; a sticky tray shows your picks from the first click and enables **View comparison** once you have two
- **Best-value highlighting** per row — lowest price and weight, highest battery and storage — with a "most wins" badge per product
- Rows that differ are tinted so differences stand out at a glance
- Selection and theme persist in `localStorage` (corrupt or stale saved data is ignored safely)
- Dark / light mode, defaulting to your system preference
- Accessible: real `<table>` semantics (caption, column and row headers), `aria-pressed` toggles, live-region notices instead of `alert()`, keyboard-operable controls

## Getting started

```bash
npm install
npm start       # dev server
npm test        # unit + component tests
npm run build   # production build
```

## Project structure

```
src/
  App.jsx                  state, search, selection limit, layout
  components/              ProductCard, CompareBar (sticky tray), CompareTable
  hooks/useLocalStorage.js safe persisted state
  utils/compare.js         number parsing + best-value rules (unit tested)
  data/products.js         product catalogue
```

Design notes live in [`DESIGN_SYSTEM.md`](DESIGN_SYSTEM.md) and [`UI_ENHANCEMENT_GUIDE.md`](UI_ENHANCEMENT_GUIDE.md).

## What changed from v1

- Removed a circular `import "."` in `App.jsx`
- "Lowest price highlighted" now actually highlights the lowest price (it used to tint the whole row whenever prices differed)
- Replaced the auto-scroll and `alert("Max 3 products")` with a sticky tray and an inline notice
- Guarded `JSON.parse` of saved state; saved ids are re-resolved against the catalogue
- Replaced the default CRA "learn react" test with real tests; deleted unused CRA boilerplate CSS

## Tech

React 19 · Tailwind CSS 3 · react-icons · Jest + Testing Library

## Author

[Neelima Akkiraju](https://github.com/neelimaakkiraju)
