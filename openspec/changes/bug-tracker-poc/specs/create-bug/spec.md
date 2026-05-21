## ADDED Requirements

### Requirement: Create a new bug report
The system SHALL accept a bug creation request and persist it in-memory, returning the created bug with a generated ID and timestamp.

#### Scenario: Successful creation with all fields
- **WHEN** a POST request is sent to `/api/bugs` with `title`, `description`, `severity` ("P1", "P2", or "P3")
- **THEN** the system SHALL respond with HTTP 201 and a JSON body containing `id` (UUID), `title`, `description`, `severity`, `status` ("New"), and `createdAt` (ISO 8601 UTC string)

#### Scenario: Successful creation with title only
- **WHEN** a POST request is sent to `/api/bugs` with only `title` (no `description`, no `severity`)
- **THEN** the system SHALL respond with HTTP 201 and a JSON body where `severity` is absent (or `null`) and `status` is "New"

#### Scenario: Reject missing title
- **WHEN** a POST request is sent to `/api/bugs` with no `title` field (or an empty string)
- **THEN** the system SHALL respond with HTTP 400 and a JSON error body containing a human-readable `error` message referencing the title requirement

#### Scenario: Reject title exceeding 100 characters
- **WHEN** a POST request is sent to `/api/bugs` with a `title` whose length is 101 or more characters
- **THEN** the system SHALL respond with HTTP 400 and a JSON error body indicating the title length constraint

#### Scenario: Reject invalid severity value (edge case)
- **WHEN** a POST request is sent to `/api/bugs` with a `severity` value that is not "P1", "P2", or "P3" (e.g., "P4", "low", "critical")
- **THEN** the system SHALL respond with HTTP 400 and a JSON error body indicating the valid severity options

#### Scenario: Title exactly 100 characters is accepted (edge case)
- **WHEN** a POST request is sent to `/api/bugs` with a `title` that is exactly 100 characters long
- **THEN** the system SHALL respond with HTTP 201 and persist the bug successfully

### Requirement: Display bug creation form
The frontend SHALL provide a form that allows users to enter bug details and submit them to create a new bug.

#### Scenario: Form renders with required and optional fields
- **WHEN** the user loads the application
- **THEN** the UI SHALL display an input for Title, a textarea for Description, a selector for Severity (with options P1, P2, P3, and a blank/none option), and a Submit button

#### Scenario: Frontend shows validation error for empty title
- **WHEN** the user submits the form with an empty Title field
- **THEN** the UI SHALL display an inline error message and SHALL NOT submit the request to the API

#### Scenario: Frontend shows validation error for title over 100 chars
- **WHEN** the user types a Title longer than 100 characters and submits the form
- **THEN** the UI SHALL display an inline error message indicating the 100-character limit and SHALL NOT submit the request to the API

#### Scenario: Successful submission clears the form
- **WHEN** the user submits a valid bug creation form
- **THEN** the UI SHALL call the API, clear the form fields on success, and add the new bug to the displayed list
