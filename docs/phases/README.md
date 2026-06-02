# Phase-based Build Guide

This folder contains the step-by-step implementation plan for Backbone. The phases are ordered to support a clean, incremental build from setup through deployment.

## How to use

1. Start with `phase-0-setup.md` to prepare your environment.
2. Follow each phase in order to build the app in layers:
   - foundation first, then UI, then feature behavior, then API integration, then polish.
3. Refer back to the phase docs as implementation checkpoints and to verify the current scope.

## Phase docs
- `phase-0-setup.md` — Setup and environment prep
- `phase-1-scaffold.md` — Project scaffolding and file structure
- `phase-2-static-layout.md` — ChatGPT-faithful UI shell
- `phase-3-static-backbone.md` — Static Backbone component implementation
- `phase-4-grok-api.md` — Grok backend integration
- `phase-5-sequential-reveal.md` — Sequential reveal animation
- `phase-6-polish.md` — Polish, accessibility, and edge cases
- `phase-7-deploy.md` — Deployment and README preparation

## Why this structure

The phased guide keeps the build focused and reviewable. It also preserves the project's intended product narrative by separating:

- visual design from component logic,
- prototype behavior from API wiring,
- and polish from the first working implementation.

Use this directory as the primary reference for how the Backbone prototype is intended to evolve.