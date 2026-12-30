# Responsiveness and functional verification

Checked with headless Chromium 143.0.7499.0, a local static HTTP server, and Playwright at 900px viewport height. All tests used the local fallback fonts (external Google Fonts were blocked for reproducibility). The page was also visually inspected using full-page screenshots at 320, 768 and 1440px. Images were forced to load before the image check.

| Viewport | Document scroll width | Horizontal overflow | Image failures | Navigation |
|---:|---:|---:|---:|---|
| 320px | 320px | 0px | 0 | Mobile menu pass |
| 360px | 360px | 0px | 0 | Mobile menu pass |
| 375px | 375px | 0px | 0 | Mobile menu pass |
| 390px | 390px | 0px | 0 | Mobile menu pass |
| 425px | 425px | 0px | 0 | Mobile menu pass |
| 576px | 576px | 0px | 0 | Mobile menu pass |
| 768px | 768px | 0px | 0 | Mobile menu pass |
| 850px | 850px | 0px | 0 | Mobile menu pass |
| 851px | 851px | 0px | 0 | Desktop pass |
| 1024px | 1024px | 0px | 0 | Desktop pass |
| 1280px | 1280px | 0px | 0 | Desktop pass |
| 1440px | 1440px | 0px | 0 | Desktop pass |
| 1920px | 1920px | 0px | 0 | Desktop pass |


- Search, contact form, newsletter form and article preview tested at 320, 768 and 1440px.
- No uncaught JavaScript errors or failed local HTTP responses.
- HTML parsed without errors, all image paths and internal anchor destinations exist, and all images have alternative text attributes.
- `node --check script.js` passed.
- External font loading, other browser engines, and physical devices have not been tested. A final smoke test on the intended device and after GitHub Pages deployment is recommended.

## Original issues and changes

Line numbers below refer to the supplied, **original** files.

| Original location | Problem | Correction |
|---|---|---|
| `survive.html` 59–113; `style.css` 91 | Seven placeholder navigation links and fixed spacing | Real section links and responsive mobile menu |
| `survive.html` 115–118, 138–139, 225–231 | Unbalanced HTML and nested paragraphs | Corrected markup |
| `style.css` 179–180, 249–320 | Fixed image/card dimensions and negative margin | Flexible about section and cards |
| `style.css` 479–503 | Fixed benefit card and excessive health section gap | Fluid sizing and grids |
| `style.css` 599–600, 663, 883, 901 | Fixed testimonial/contact layouts and off-screen decorative illustrations | Fluid layout; illustrations restricted to wide screens |
| `style.css` 941–949, 1561–1577 | Absolute blog text, 10px text and global narrow input width | Responsive blog layout and form fields |
| `survive.html` 291–306, 625–637, 668–678 | Contact typo, unimplemented forms and broken telephone markup | Valid forms with truthful demo feedback and corrected markup |
| `script.js` (empty) | No interaction handlers | Implemented mobile menu, search, validation and demo feedback |

The home page has been renamed to `index.html` for static hosting. Contact details and template copy are examples; no real submissions, checkout or article pages are included.
