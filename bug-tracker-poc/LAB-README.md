# Bug Tracker POC — SDD Workshop Lab

A minimal full-stack Bug Tracker application demonstrating Spec-Driven Development (SDD) with Test-Driven Development (TDD).

## Prerequisites

- **Node.js** 18+ and **npm** 9+
- A terminal/command prompt

## Quick Start

### 1. Install Dependencies

From the project root:

```bash
npm install --prefix backend
npm install --prefix frontend
```

### 2. Run the Application

From the project root:

```bash
npm run dev
```

This starts both servers concurrently:
- **Backend**: http://localhost:3001
- **Frontend**: http://localhost:5173

Open http://localhost:5173 in your browser to use the app.

### 3. Run Tests

From the project root:

```bash
npm test
```

Or run tests for a specific package:

```bash
npm test --prefix backend
npm test --prefix frontend
```

## Project Structure

```
bug-tracker-poc/
├── backend/
│   ├── src/
│   │   ├── index.ts              # Express server entry point
│   │   ├── types.ts              # TypeScript interfaces (Bug, Severity, BugStatus)
│   │   ├── store.ts              # In-memory bug storage
│   │   ├── validation.ts         # Input validation helpers
│   │   ├── routes/
│   │   │   └── bugs.ts           # REST API routes (POST, GET, PATCH)
│   │   └── __tests__/
│   │       ├── createBug.test.ts # Tests for bug creation
│   │       ├── listBugs.test.ts  # Tests for bug listing
│   │       └── triageBug.test.ts # Tests for bug triage
│   ├── package.json
│   ├── tsconfig.json
│   └── vitest.config.ts
├── frontend/
│   ├── src/
│   │   ├── main.tsx              # React entry point
│   │   ├── App.tsx               # Main app component
│   │   ├── index.css             # Global styles (Tailwind)
│   │   ├── api/
│   │   │   └── bugsApi.ts        # API client with typed fetch helpers
│   │   ├── components/
│   │   │   ├── CreateBugForm.tsx # Bug creation form
│   │   │   ├── BugList.tsx       # Bug list table
│   │   │   └── TriageControl.tsx # Inline triage controls
│   │   └── __tests__/
│   │       ├── CreateBugForm.test.tsx
│   │       ├── BugList.test.tsx
│   │       ├── TriageControl.test.tsx
│   │       └── setup.ts          # Test setup (jest-dom matchers)
│   ├── index.html
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   ├── vitest.config.ts
│   ├── tailwind.config.js
│   └── postcss.config.js
├── package.json                  # Root orchestration
└── LAB-README.md                 # This file
```

## API Endpoints

### Health Check

```
GET /api/health
```

Returns `{ "status": "ok" }`.

### Create Bug

```
POST /api/bugs
Content-Type: application/json

{
  "title": "Login button broken",
  "description": "The login button does not respond to clicks",
  "severity": "P1"
}
```

**Response (201 Created):**

```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "title": "Login button broken",
  "description": "The login button does not respond to clicks",
  "severity": "P1",
  "status": "New",
  "createdAt": "2026-05-21T11:47:34.123Z"
}
```

**Validation Errors (400 Bad Request):**
- Missing or empty `title`
- `title` longer than 100 characters
- Invalid `severity` (must be "P1", "P2", or "P3")

### List Bugs

```
GET /api/bugs
```

**Response (200 OK):**

```json
[
  {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "title": "Login button broken",
    "severity": "P1",
    "status": "New",
    "createdAt": "2026-05-21T11:47:34.123Z"
  },
  {
    "id": "660e8400-e29b-41d4-a716-446655440001",
    "title": "Missing feature",
    "severity": null,
    "status": "New",
    "createdAt": "2026-05-21T11:46:00.000Z"
  }
]
```

Bugs are sorted by `createdAt` descending (newest first).

### Triage Bug

```
PATCH /api/bugs/:id/triage
Content-Type: application/json

{
  "severity": "P2"
}
```

**Response (200 OK):**

```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "title": "Login button broken",
  "severity": "P2",
  "status": "Triaged",
  "createdAt": "2026-05-21T11:47:34.123Z"
}
```

**Error Responses:**
- **400 Bad Request**: Missing or invalid `severity`
- **404 Not Found**: Bug ID does not exist
- **409 Conflict**: Bug is already triaged (severity cannot be changed)

### Reset (Test Only)

```
DELETE /api/bugs/__reset
```

Clears all bugs from in-memory storage. Used by tests for isolation.

**Response (204 No Content)**

## Features

### 1. Create Bug

Users can report a new bug with:
- **Title** (required, max 100 characters)
- **Description** (optional)
- **Severity** (optional: P1, P2, P3)

The form validates input client-side before submission. On success, the form clears and the new bug appears in the list.

### 2. List Bugs

Displays all bugs in a table sorted by creation date (newest first). Each row shows:
- **Title** (truncated to 50 characters with "…" if longer)
- **Severity** ("Untriaged" if not set)
- **Status** ("New" or "Triaged")
- **Created** (formatted date and time)

### 3. Triage Bug

For bugs with status "New", users can set the severity and transition to "Triaged" status. Once triaged, severity is read-only and cannot be changed. Triaged bugs display their severity as read-only text.

## Development Notes

### State Management

The backend uses a module-level `Bug[]` array for in-memory storage. State persists across requests but resets when the server restarts (or when tests call the `DELETE /api/bugs/__reset` endpoint).

### CORS

The backend enables CORS to allow the frontend (running on port 5173) to call the API (running on port 3001).

### Testing Strategy

- **Backend**: Supertest + Vitest for API integration tests
- **Frontend**: React Testing Library + Vitest for component tests
- All tests follow **Red–Green–Refactor** discipline

### Hot Reload

Both servers support hot reload during development:
- **Backend**: `tsx watch` restarts on file changes
- **Frontend**: Vite HMR (Hot Module Replacement) updates in the browser

## Troubleshooting

### Port Already in Use

If port 3001 or 5173 is already in use:
1. Kill the process using that port, or
2. Modify `backend/src/index.ts` and `frontend/vite.config.ts` to use different ports

### Dependencies Not Installed

Run `npm install --prefix backend && npm install --prefix frontend` from the project root.

### Tests Failing

Ensure both `npm install` commands completed successfully. If tests still fail, try:

```bash
rm -rf backend/node_modules frontend/node_modules
npm install --prefix backend
npm install --prefix frontend
```

## Further Reading

- [OpenSpec](https://openspec.dev) — Specification-driven development framework
- [Vitest](https://vitest.dev) — Unit testing framework
- [React Testing Library](https://testing-library.com/react) — Component testing utilities
- [Supertest](https://github.com/visionmedia/supertest) — HTTP assertion library
- [Tailwind CSS](https://tailwindcss.com) — Utility-first CSS framework
