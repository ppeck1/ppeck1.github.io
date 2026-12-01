# Code Language Library Validation Record

## Consolidation pass

Date: 2026-06-02

## Verified structure

- 86 canonical guide artifacts
- 138 semantic graph nodes
- 183 typed graph edges
- 6 dominant public filesystem families
- 5 rejected or duplicate variants retained only in the maintainer archive
- One canonical front door: `index.html`
- Primary active relationship view: `map/system-map.html`
- Supplemental catalog view: `map/historical-atlas.html`

## Validation checks passed

- `manifest.json` IDs and canonical paths are unique.
- Every canonical guide path exists.
- Every canonical guide contains the shared navigation hook.
- Every curated related-guide reference resolves.
- Every previous and next traversal reference resolves.
- Every typed graph-edge endpoint resolves.
- Every learning-route step resolves.
- Public local HTML, CSS, and JavaScript links resolve statically.
- Generated `assets/library-manifest.js` parses successfully.
- Generated `assets/library-nav.js` parses successfully.
- Homepage, system-map, and historical-atlas inline scripts parse successfully.
- The manifest mirror evaluates successfully in a Node runtime.
- Shared guide navigation injects successfully in a minimal DOM runtime.
- The deterministic full-graph layout model reports **0 node overlaps**.
- The public release excludes `archive/` and `tools/`.

## Environment limitation

A full Chromium navigation run could not be completed inside the artifact container because its administrator policy blocks both `file://` and localhost page navigation. The package remains designed for local `file://` browsing: it uses relative paths and a script-loaded offline manifest mirror rather than runtime `fetch()` calls.

## Recommended manual smoke check after extraction

Open `index.html`, enter the System Map, select several guide nodes, and verify that the shared header returns to Library Home, System Map, Family View, Related Guides, Previous, and Next.
