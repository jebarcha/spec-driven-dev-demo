## Why

Workshop participants need a concrete, end-to-end reference application to learn Spec-Driven Development (SDD) with OpenSpec. A minimal Bug Tracker provides a realistic domain (bug lifecycle, state transitions, validation rules) that is complex enough to demonstrate SDD value but small enough to complete in a short lab session.

## What Changes

- Scaffold a new full-stack TypeScript project (`bug-tracker-poc/`) under the demos directory.
- Implement a React + Vite + Tailwind CSS frontend with a single-page UI (create form + bug list).
- Implement a Node.js + Express + TypeScript REST API with in-memory storage.
- Enforce TDD (Red–Green–Refactor) throughout: Vitest for unit/component tests, Supertest for API integration tests.
- Provide a `LAB-README.md` with run and test instructions.
- No auth, no persistence, no edit/delete — minimal but complete.

## Capabilities

### New Capabilities

- `create-bug`: Accept and validate a new bug report (Title required ≤100 chars, optional Description and Severity, Status defaults to "New", CreatedAt auto-set).
- `list-bugs`: Return all bugs sorted newest-first; each entry exposes Title, Severity (or "Untriaged"), Status, CreatedAt.
- `triage-bug`: Set Severity (P1/P2/P3) on a bug and transition Status from "New" → "Triaged"; reject if already Triaged.

### Modified Capabilities

*(none — greenfield project)*

## Impact

- **New project directory**: `bug-tracker-poc/` with `frontend/`, `backend/`, and root-level scripts.
- **Dependencies added**: React 18, Vite, Tailwind CSS, Express, Vitest, Supertest, TypeScript (all scoped to the new project).
- **No changes** to any existing OpenSpec configuration or other demos in the workspace.
