# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project aims to follow [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- Public editorial website: hero, intro, services, featured weddings, approach,
  about, journal and final CTA sections, with scroll reveals and responsive layout.
- Single-source-of-truth content layer under `src/content/`: default content,
  a React context provider, and a swappable `localStorage` persistence adapter.
- `/admin` CMS dashboard with a prototype login and editors for General, About,
  Services, Featured Weddings, Approach, Journal, Final CTA, Media and Settings.
- Reusable media picker (bundled library, browser uploads, paste-a-URL) plus a
  media library, and export/import JSON backup with reset-to-defaults.
- Minimal History-API router (`src/router/usePath.js`) serving the public site
  and `/admin`.
- Scheduled Journal publishing: each post can be a draft, published immediately,
  or scheduled for a future time. A shared helper (`src/content/scheduling.js`)
  resolves visibility, and a minute ticker (`src/hooks/useNow.js`) flips a post
  live without a reload. Scheduled instants are stored UTC-normalized.

### Fixed
- Journal publish/unpublish threw `ReferenceError: updateItem is not defined`
  and silently did nothing.
- About editor discarded unsaved text edits when a studio value was deleted.
- Posts without a cover image rendered an empty `<img src="">`.
- Browser tab title stayed as the admin title after returning to the public site.
- Repaired `×` characters that had been corrupted to `Ã—` in five admin files.

### Changed
- Removed the no-op reordering controls from the Journal editor; posts are
  ordered by publication date (newest first).

## Notes
- Authentication is a **prototype-only** client-side gate (credentials live in
  the client bundle, session flag in `sessionStorage`). It is not production
  security; see `README.md` for what a real deployment would require.
