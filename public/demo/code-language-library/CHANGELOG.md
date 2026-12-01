# Changelog

## 2026-06-02 — Library Consolidation Pass

### Added
- Canonical root entry point: `index.html`
- Shared navigation shell for every canonical guide
- Manifest-governed guide registry
- Offline-safe generated JavaScript manifest mirror
- Family-based guide organization
- Historical Atlas labeling
- Validation workflow
- Public and maintainer package distinction

### Changed
- Moved the active system map to `map/system-map.html`
- Moved the substrate atlas to `map/historical-atlas.html`
- Reorganized canonical guides into domain folders
- Updated map guide resolution to use manifest-governed canonical paths
- Widened map-plane spacing and lane spacing to remove full-graph node collisions
- Replaced stale “missing bridge” language with planned connective-node status language

### Removed from public surface
- Exact duplicate JavaScript export
- Superseded TypeScript original
- Rejected Haskell original after review
- Rejected Prolog alternate after review
- Rejected Zig original after review

### Preserved
- Archived variants retained in maintainer bundle for traceability
- Compatibility redirects retained for the former map and atlas root paths
