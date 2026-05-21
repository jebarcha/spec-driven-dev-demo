# Bug Tracker POC — Spec-Driven Development & Test-Driven Development Demo

This is a **demonstration project** for a workshop on **Spec-Driven Development (SDD)** and **Test-Driven Development (TDD)** using [OpenSpec](https://openspec.dev).

## What This Project Shows

This Bug Tracker is a minimal, full-stack application that demonstrates:

### 1. **Spec-Driven Development (SDD)**
- Clear, executable specifications for each feature
- Acceptance criteria with Given/When/Then scenarios
- Design decisions documented upfront
- Specifications guide implementation, not the other way around

### 2. **Test-Driven Development (TDD)**
- **Red–Green–Refactor** cycle applied to every feature
- Tests written *before* implementation
- All tests passing before code is considered complete
- Refactoring with confidence (tests catch regressions)

### 3. **Full-Stack TypeScript**
- **Backend**: Node.js + Express + TypeScript
- **Frontend**: React 18 + Vite + TypeScript + Tailwind CSS
- **Testing**: Vitest + Supertest (backend), React Testing Library (frontend)
- **State**: In-memory storage (no database)

## Quick Start

See [LAB-README.md](./LAB-README.md) for detailed instructions on:
- Prerequisites
- Installation
- Running the app
- Running tests
- API reference

## Project Structure

```
bug-tracker-poc/
├── backend/                    # Node.js + Express API
│   ├── src/
│   │   ├── index.ts           # Server entry point
│   │   ├── types.ts           # TypeScript interfaces
│   │   ├── store.ts           # In-memory storage
│   │   ├── validation.ts      # Input validation
│   │   ├── routes/bugs.ts     # REST API routes
│   │   └── __tests__/         # API tests (17 tests)
│   ├── package.json
│   ├── tsconfig.json
│   └── vitest.config.ts
├── frontend/                   # React + Vite app
│   ├── src/
│   │   ├── main.tsx           # React entry
│   │   ├── App.tsx            # Main component
│   │   ├── api/bugsApi.ts     # API client
│   │   ├── components/        # React components
│   │   │   ├── CreateBugForm.tsx
│   │   │   ├── BugList.tsx
│   │   │   └── TriageControl.tsx
│   │   └── __tests__/         # Component tests (12 tests)
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   └── vitest.config.ts
├── openspec/
│   └── changes/bug-tracker-poc/
│       ├── proposal.md        # Why, what, impact
│       ├── design.md          # Technical decisions
│       └── specs/             # Feature specifications
│           ├── create-bug/
│           ├── list-bugs/
│           └── triage-bug/
├── package.json               # Root orchestration
├── LAB-README.md              # Workshop lab guide
└── README.md                  # This file
```

## Features

### 1. Create Bug
Users report bugs with:
- **Title** (required, max 100 chars)
- **Description** (optional)
- **Severity** (optional: P1, P2, P3)

Form validates client-side before submission.

### 2. List Bugs
Displays all bugs in a table:
- Sorted by creation date (newest first)
- Title truncated to 50 chars
- Color-coded status badges (New = blue, Triaged = green)
- Color-coded severity badges (P1 = red, P2 = yellow, P3 = gray)

### 3. Triage Bug
Set severity and transition bug from "New" to "Triaged":
- Inline severity selector for new bugs
- Read-only display for triaged bugs
- Severity cannot be changed once triaged (409 Conflict)

## Test Coverage

**Backend (17 tests):**
- 7 tests for bug creation (validation, edge cases)
- 4 tests for bug listing (sorting, empty state)
- 6 tests for bug triage (state machine, immutability)

**Frontend (12 tests):**
- 4 tests for CreateBugForm (validation, submission)
- 4 tests for BugList (rendering, truncation)
- 4 tests for TriageControl (new/triaged states, API calls)

All tests follow the **Red–Green–Refactor** discipline:
1. **Red**: Write failing tests
2. **Green**: Implement minimal code to pass tests
3. **Refactor**: Clean up code while keeping tests green

## API Endpoints

| Method | Endpoint | Purpose |
|--------|----------|---------|
| POST | `/api/bugs` | Create a new bug |
| GET | `/api/bugs` | List all bugs (newest first) |
| PATCH | `/api/bugs/:id/triage` | Set severity and transition to Triaged |
| DELETE | `/api/bugs/__reset` | Clear all bugs (test only) |

## Running the Application

```bash
# Install dependencies
npm install --prefix backend
npm install --prefix frontend

# Start both servers
npm run dev

# Run all tests
npm test

# Run backend tests only
npm test --prefix backend

# Run frontend tests only
npm test --prefix frontend
```

## Workshop Learning Objectives

By studying this project, participants will learn:

1. **How to write specifications** that are clear, testable, and executable
2. **How to apply TDD** with the Red–Green–Refactor cycle
3. **How to structure a full-stack TypeScript application** with clear separation of concerns
4. **How to write integration tests** (Supertest) and component tests (React Testing Library)
5. **How to validate requirements** through tests before implementation
6. **How to refactor safely** with a comprehensive test suite

## Key Principles

- **Specifications first**: Features are defined in specs before any code is written
- **Tests first**: Tests are written before implementation (Red phase)
- **Minimal implementation**: Code is written to pass tests, no more
- **Refactor with confidence**: Tests ensure refactoring doesn't break functionality
- **Clear separation**: Backend API and frontend UI are independent and testable

## Further Reading

- [OpenSpec](https://openspec.dev) — Specification-driven development framework
- [Vitest](https://vitest.dev) — Unit testing framework
- [React Testing Library](https://testing-library.com/react) — Component testing best practices
- [Supertest](https://github.com/visionmedia/supertest) — HTTP assertion library
- [Test-Driven Development](https://en.wikipedia.org/wiki/Test-driven_development) — TDD methodology

## License

This is a demo project for educational purposes.
