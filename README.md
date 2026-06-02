# Backbone Prototype

Backbone is a prototype for a trust-calibrated AI interface that blends ChatGPT-style presentation with explicit reasoning, confidence signals, assumptions, and self-critique.

## Repository structure

- `src/` — main React + Vite application source
- `src/components/layout/` — UI shell components like sidebar, header, prompt cards, and input bar
- `src/components/backbone/` — Backbone response components such as reasoning trace, confidence pills, assumptions, and critique cards
- `src/hooks/` — custom hooks for streaming, reveal sequencing, and motion preferences
- `src/lib/` — shared utilities like inline claim matching
- `src/types/` — TypeScript models for Backbone response data
- `api/` — backend serverless endpoint(s) for Grok API integration
- `docs/` — product documentation and build-phase guides

## Phase-based development

This project is intentionally organized into phased implementation docs. The phase files in `docs/phases/` document the intended workflow step by step and help keep the build aligned with the prototype goals.

### Phase docs

- `docs/phases/phase-0-setup.md` — environment and setup
- `docs/phases/phase-1-scaffold.md` — initial scaffold and file structure
- `docs/phases/phase-2-static-layout.md` — ChatGPT-faithful UI shell
- `docs/phases/phase-3-static-backbone.md` — Backbone feature components with sample data
- `docs/phases/phase-4-grok-api.md` — Grok API backend integration
- `docs/phases/phase-5-sequential-reveal.md` — staged response reveal and animation
- `docs/phases/phase-6-polish.md` — polish, edge cases, and accessibility
- `docs/phases/phase-7-deploy.md` — deploy and README preparation

## Quick start

```bash
npm install
npm run dev
```

Then open `http://localhost:5173`.

## Build

```bash
npm run build
```

## Notes

- `docs/phases/README.md` provides a quick reference to the phase guide.
- Keep local secrets in `.env.local`; that file is excluded from version control.
- The build is oriented around incremental progress: UI first, then Backbone behavior, then real API integration.
