## ADDED Requirements

### Requirement: Return all bugs sorted newest-first
The system SHALL return all stored bugs via a GET endpoint, ordered by `createdAt` descending (newest first).

#### Scenario: Empty list returns empty array
- **WHEN** a GET request is sent to `/api/bugs` and no bugs have been created
- **THEN** the system SHALL respond with HTTP 200 and a JSON body of `[]`

#### Scenario: Multiple bugs returned newest-first
- **WHEN** several bugs have been created at different times and a GET request is sent to `/api/bugs`
- **THEN** the system SHALL respond with HTTP 200 and a JSON array where the bug with the most recent `createdAt` appears first

#### Scenario: Each bug entry includes required fields
- **WHEN** a GET request is sent to `/api/bugs` and at least one bug exists
- **THEN** each item in the response array SHALL include `id`, `title`, `severity` (or the value indicating untriaged), `status`, and `createdAt`

#### Scenario: Bug without severity is represented as untriaged (edge case)
- **WHEN** a bug was created without a `severity` value and a GET request is sent to `/api/bugs`
- **THEN** the corresponding entry's `severity` field SHALL be `null` or absent, so the frontend can render "Untriaged"

#### Scenario: List reflects bugs in insertion order when timestamps are equal (edge case)
- **WHEN** two bugs are created with identical `createdAt` timestamps
- **THEN** the system SHALL return them in a consistent, deterministic order (e.g., insertion order as a stable tiebreaker)

### Requirement: Display bug list in the UI
The frontend SHALL render the list of bugs returned by the API in a table or structured list, refreshing after each successful creation.

#### Scenario: List renders all bug rows with correct columns
- **WHEN** the API returns one or more bugs
- **THEN** the UI SHALL display each bug in a row showing: truncated Title (≤50 chars with "…" appended if longer), Severity (or "Untriaged" if absent), Status, and CreatedAt (human-readable format)

#### Scenario: Title truncation at 50 characters
- **WHEN** a bug's title is longer than 50 characters
- **THEN** the UI SHALL display only the first 50 characters followed by "…" in the list view, while the full title remains stored and accessible

#### Scenario: Empty state message when no bugs exist
- **WHEN** the bug list is empty
- **THEN** the UI SHALL display a descriptive empty-state message (e.g., "No bugs reported yet.") instead of an empty table

#### Scenario: List updates after new bug is created
- **WHEN** the user successfully submits the create-bug form
- **THEN** the UI SHALL re-fetch or update the list to show the new bug at the top of the list
