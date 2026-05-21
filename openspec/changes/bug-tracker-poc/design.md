## Context

This is a greenfield demo project for a workshop teaching Spec-Driven Development (SDD) with OpenSpec. Participants will follow a TDD (Red–Green–Refactor) cycle to build a minimal Bug Tracker from scratch. The application has no existing codebase, no external dependencies beyond npm packages, and no production deployment requirements. All storage is in-memory for simplicity.

**Tech Stack (fixed by workshop requirements):**
- Frontend: React 18 + TypeScript + Vite + Tailwind CSS
- Backend: Node.js + Express + TypeScript
- Tests: Vitest (unit/component) + Supertest (API integration)
- Monorepo layout: `frontend/` + `backend/` with a root `package.json` orchestrating both via `npm run dev`

## Goals / Non-Goals

**Goals:**
- Demonstrate a complete SDD → TDD workflow in a single, focused lab.
- Provide a working full-stack app runnable with a single `npm run dev`.
- Cover three distinct capabilities (create, list, triage) each with clear acceptance criteria and test-first tasks.
- Keep code and structure simple enough for a 2–3 hour workshop.

**Non-Goals:**
- No authentication or user roles.
- No persistent storage (no database, no file system).
- No edit or delete operations on bugs.
- No pagination, filtering, or search.
- No deployment pipeline or Docker configuration.
- No accessibility (a11y) compliance beyond semantic HTML.

## Decisions

### Decision 1: Monorepo with root orchestration script

**Choice**: Single repo with `frontend/` and `backend/` sub-packages, a root `package.json` running `concurrently` to start both dev servers.

**Rationale**: Participants use one `npm install` and one `npm run dev`. Reduces environment setup friction in a workshop context.

**Alternatives considered**:
- Separate repos: Too much context-switching for a short lab.
- Docker Compose: Adds Docker as a prerequisite; overkill for in-memory demo.

---

### Decision 2: In-memory storage with a plain TypeScript array

**Choice**: Backend stores bugs in a module-level `Bug[]` array, reset between test runs via a `reset()` helper.

**Rationale**: Zero configuration, instant start, easy to reason about in a lab. The `reset()` helper makes tests hermetic without mocks.

**Alternatives considered**:
- SQLite: Persistent but adds file I/O and migration concerns.
- Redis: Requires external process.

---

### Decision 3: REST API with four endpoints

| Method | Path | Purpose |
|--------|------|---------|
| `POST` | `/api/bugs` | Create bug |
| `GET` | `/api/bugs` | List bugs (newest-first) |
| `PATCH` | `/api/bugs/:id/triage` | Triage bug |
| `GET` | `/api/health` | Health check (used by tests) |

**Rationale**: Simple, discoverable, maps 1:1 to the three capabilities. `PATCH` for triage signals partial update semantics clearly.

**Alternatives considered**:
- `PUT /api/bugs/:id`: More general but hides the triage state-machine intent.
- GraphQL: Too much overhead for a 3-endpoint POC.

---

### Decision 4: Bug data model

```typescript
interface Bug {
  id: string;           // UUID v4
  title: string;        // 1–100 chars
  description?: string; // optional free text
  severity?: 'P1' | 'P2' | 'P3'; // undefined = untriaged
  status: 'New' | 'Triaged';
  createdAt: string;    // ISO 8601 UTC
}
```

**Rationale**: Flat, minimal model. `severity` being `undefined` (not a sentinel string) keeps triage logic clean — the API returns `"Untriaged"` only in the list view presentation layer.

---

### Decision 5: TDD task sequencing

Tasks are ordered strictly: write failing tests → implement → refactor, per capability. Each capability is a self-contained lab step so participants can check off progress incrementally.

## Risks / Trade-offs

- **In-memory state between hot-reloads**: Nodemon/tsx watch will reset state on file save. Acceptable for a demo; document in LAB-README.
  → *Mitigation*: Note in LAB-README that state resets on backend restart.

- **CORS in dev**: Frontend (`:5173`) calls backend (`:3001`). Must enable CORS on the Express server for dev.
  → *Mitigation*: Add `cors` middleware in `backend/src/index.ts`; document the ports in LAB-README.

- **Test isolation**: Vitest runs API tests against the live in-memory store; tests must call the `reset()` endpoint or import the store directly with `beforeEach`.
  → *Mitigation*: Expose `DELETE /api/bugs/__reset` (test-only) or use direct module import in Supertest tests with `beforeEach` reset.

- **Title truncation is presentation-only**: The 50-char truncation with "…" is a UI concern only; the API always returns full titles.
  → *No mitigation needed* — just document clearly in specs.
