## 1. Project Scaffolding

- [x] 1.1 Create root `package.json` with `workspaces`, `dev` script using `concurrently`, and `test` script
- [x] 1.2 Scaffold `backend/` with `package.json`, `tsconfig.json`, and `src/index.ts` entry point (Express + CORS + JSON middleware)
- [x] 1.3 Scaffold `frontend/` with Vite + React + TypeScript template (`npm create vite`) and configure Tailwind CSS
- [x] 1.4 Add `frontend/src/api/bugsApi.ts` stub with typed fetch helpers for all three API endpoints
- [x] 1.5 Verify `npm run dev` from root starts both servers (backend on `:3001`, frontend on `:5173`)
- [x] 1.6 Create `LAB-README.md` in the project root with prerequisites, run instructions, and test instructions

## 2. Backend — In-Memory Store & Model

- [x] 2.1 Define `Bug` TypeScript interface and `BugStatus` / `Severity` union types in `backend/src/types.ts`
- [x] 2.2 Implement `backend/src/store.ts` with a module-level `Bug[]` array and `reset()` function for test isolation
- [x] 2.3 Add `DELETE /api/bugs/__reset` endpoint (test-only) that calls `store.reset()` and returns HTTP 204

## 3. Feature: Create Bug — Tests First (Red)

- [x] 3.1 Write Supertest tests in `backend/src/__tests__/createBug.test.ts` covering:
  - POST with all fields → 201 + full bug shape
  - POST with title only → 201 + no severity + status "New"
  - POST with missing/empty title → 400
  - POST with title of exactly 100 chars → 201
  - POST with title of 101 chars → 400
  - POST with invalid severity → 400
- [x] 3.2 Run tests and confirm all fail (Red)

## 4. Feature: Create Bug — Implementation (Green)

- [x] 4.1 Implement `POST /api/bugs` route in `backend/src/routes/bugs.ts` with validation and store insert
- [x] 4.2 Run tests and confirm all pass (Green)

## 5. Feature: Create Bug — Refactor

- [x] 5.1 Extract validation logic into `backend/src/validation.ts` and update the route to use it
- [x] 5.2 Re-run tests to confirm still Green after refactor

## 6. Feature: List Bugs — Tests First (Red)

- [x] 6.1 Write Supertest tests in `backend/src/__tests__/listBugs.test.ts` covering:
  - GET with no bugs → 200 + `[]`
  - GET with multiple bugs → 200 + newest-first order
  - Each item includes `id`, `title`, `severity` (null if absent), `status`, `createdAt`
  - Bug without severity → `severity` is `null` or absent
- [x] 6.2 Run tests and confirm all fail (Red)

## 7. Feature: List Bugs — Implementation (Green)

- [x] 7.1 Implement `GET /api/bugs` route that reads the store and sorts by `createdAt` descending
- [x] 7.2 Run tests and confirm all pass (Green)

## 8. Feature: List Bugs — Refactor

- [x] 8.1 Extract sort helper into `backend/src/utils.ts`; re-run tests (Green)

## 9. Feature: Triage Bug — Tests First (Red)

- [x] 9.1 Write Supertest tests in `backend/src/__tests__/triageBug.test.ts` covering:
  - PATCH `/api/bugs/:id/triage` with valid severity on New bug → 200 + severity set + status "Triaged"
  - PATCH on already-Triaged bug → 409 with clear error message
  - PATCH with missing severity → 400
  - PATCH with invalid severity → 400
  - PATCH with non-existent id → 404
  - PATCH on Triaged bug with same severity value → 409 (state check takes precedence)
- [x] 9.2 Run tests and confirm all fail (Red)

## 10. Feature: Triage Bug — Implementation (Green)

- [x] 10.1 Implement `PATCH /api/bugs/:id/triage` route with state-machine guard (reject if already Triaged)
- [x] 10.2 Run tests and confirm all pass (Green)

## 11. Feature: Triage Bug — Refactor

- [x] 11.1 Extract state-transition logic into a `triageBug(id, severity)` function in `backend/src/store.ts`; re-run tests (Green)

## 12. Frontend — Create Bug Form (Tests First)

- [x] 12.1 Write Vitest + React Testing Library tests in `frontend/src/__tests__/CreateBugForm.test.tsx` covering:
  - Form renders Title input, Description textarea, Severity select, Submit button
  - Submit with empty title shows inline validation error; no API call made
  - Submit with title > 100 chars shows inline validation error; no API call made
  - Submit with valid title calls `bugsApi.createBug` and clears the form on success
- [x] 12.2 Run tests and confirm all fail (Red)
- [x] 12.3 Implement `frontend/src/components/CreateBugForm.tsx` with controlled inputs and client-side validation
- [x] 12.4 Run tests and confirm all pass (Green)

## 13. Frontend — Bug List (Tests First)

- [x] 13.1 Write Vitest tests in `frontend/src/__tests__/BugList.test.tsx` covering:
  - Empty list renders empty-state message "No bugs reported yet."
  - List renders one row per bug with correct columns
  - Title longer than 50 chars is truncated with "…" in the rendered output
  - Bug with no severity shows "Untriaged" in the Severity column
- [x] 13.2 Run tests and confirm all fail (Red)
- [x] 13.3 Implement `frontend/src/components/BugList.tsx` with table layout and truncation logic
- [x] 13.4 Run tests and confirm all pass (Green)

## 14. Frontend — Triage Control (Tests First)

- [x] 14.1 Write Vitest tests in `frontend/src/__tests__/TriageControl.test.tsx` covering:
  - "New" bug row shows severity selector and Triage button
  - "Triaged" bug row shows read-only severity; no triage control rendered
  - Clicking Triage with a selected severity calls `bugsApi.triageBug` and updates the row on success
  - API error response displays an error message near the row
- [x] 14.2 Run tests and confirm all fail (Red)
- [x] 14.3 Implement `frontend/src/components/TriageControl.tsx` and integrate into `BugList`
- [x] 14.4 Run tests and confirm all pass (Green)

## 15. Integration & Polish

- [x] 15.1 Wire up `CreateBugForm` and `BugList` in `frontend/src/App.tsx`; confirm end-to-end flow works in the browser
- [x] 15.2 Apply Tailwind CSS styling: clean card layout, status badges with color coding (New = blue, Triaged = green), severity badges (P1 = red, P2 = yellow, P3 = gray)
- [x] 15.3 Run the full test suite (`npm test`) from root and confirm all tests pass
- [x] 15.4 Verify `LAB-README.md` instructions are accurate against the final implementation
