# Code Language Library

Start here: open `index.html` in your browser.

The interactive system map is the primary orientation interface. The historical atlas is a supplemental catalog view. The package is intentionally static and works after extraction through local `file://` browsing without a web server.

## Structure

- `index.html` — canonical front door
- `map/system-map.html` — active conceptual map
- `map/historical-atlas.html` — supplemental atlas
- `manifest.json` — authority registry
- `assets/library-manifest.js` — generated offline-safe mirror
- `guides/` — canonical public artifacts by dominant filesystem family
- `archive/` — maintainer-only trace layer
- `tools/` — validation and packaging utilities

## Release model

The public ZIP excludes `archive/` and `tools/`. The maintainer ZIP retains traceability artifacts and validation tooling.
