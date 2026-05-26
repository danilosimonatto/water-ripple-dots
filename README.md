# water-ripple-dots

An interactive dot-grid background that reacts to your mouse and spawns water ripple animations on click. No build tools, no dependencies — just open `index.html` in a browser.

## Demo

- **Hover** — dots near the cursor grow larger.
- **Click** — an expanding ripple ring radiates from the click point, distorting dots as it passes.
- Multiple ripples stack and decay independently.

## Files

```
index.html   — page shell
styles.css   — background color + canvas positioning
dots.js      — canvas rendering loop and Tweakpane control panel
```

## Controls

A live control panel (powered by [Tweakpane](https://tweakpane.github.io/docs/)) is available in the top-right corner.

| Group | Control | Description |
|-------|---------|-------------|
| Dots | spacing | Distance between dots |
| Dots | base radius | Resting dot size (px) |
| Dots | max radius | Dot size at cursor center |
| Dots | effect radius | Mouse influence distance (px) |
| Dots | color | Dot color |
| Ripple | speed | Wave expansion speed (px/s) |
| Ripple | ring width | Thickness of the ripple band (px) |
| Ripple | boost | Max extra dot size at the wave front |
| Ripple | duration (ms) | How long a ripple lasts before fading |

## Usage

No install required. Open `index.html` directly in any modern browser, or serve it with any static file server:

```bash
npx serve .
# or
python3 -m http.server
```

> **Note:** `dots.js` uses ES module syntax (`import`), so it must be served over HTTP — double-clicking the file will not work in some browsers due to CORS restrictions on `file://` origins.

## License

MIT
