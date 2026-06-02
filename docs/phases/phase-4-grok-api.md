# Phase 4 — Grok API integration (3-4 hours)

## Goal
Replace hardcoded data with live Grok API calls via a backend route.

## Build steps
- Implement `/api/backbone.ts` as a serverless route.
- Use `GROK_API_KEY` from `process.env` only.
- Add a generation pass with `grok-4-latest` and an evaluation pass with `grok-4-fast`.
- Stream structured response data back to the frontend.
- Update `src/hooks/useBackboneStream.ts` to parse streaming response state.
- Wire preset clicks to call the API.

## Verify
- Preset clicks trigger the API
- The app renders live Backbone responses
- API key is not exposed in the client bundle
