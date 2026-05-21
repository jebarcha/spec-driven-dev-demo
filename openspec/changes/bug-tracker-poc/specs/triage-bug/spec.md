## ADDED Requirements

### Requirement: Triage a bug by setting severity and transitioning status
The system SHALL allow a bug in "New" status to be triaged by providing a severity, transitioning its status to "Triaged".

#### Scenario: Successful triage of a New bug
- **WHEN** a PATCH request is sent to `/api/bugs/:id/triage` with a valid `severity` ("P1", "P2", or "P3") and the target bug has status "New"
- **THEN** the system SHALL respond with HTTP 200 and a JSON body containing the updated bug with `severity` set to the provided value and `status` set to "Triaged"

#### Scenario: Reject triage when bug is already Triaged
- **WHEN** a PATCH request is sent to `/api/bugs/:id/triage` and the target bug already has status "Triaged"
- **THEN** the system SHALL respond with HTTP 409 and a JSON error body with a clear message indicating the bug has already been triaged and severity cannot be changed

#### Scenario: Reject triage with missing severity
- **WHEN** a PATCH request is sent to `/api/bugs/:id/triage` with no `severity` field in the request body
- **THEN** the system SHALL respond with HTTP 400 and a JSON error body indicating severity is required for triage

#### Scenario: Reject triage with invalid severity value
- **WHEN** a PATCH request is sent to `/api/bugs/:id/triage` with a `severity` value that is not "P1", "P2", or "P3"
- **THEN** the system SHALL respond with HTTP 400 and a JSON error body indicating the valid severity options

#### Scenario: Reject triage for non-existent bug (edge case)
- **WHEN** a PATCH request is sent to `/api/bugs/:id/triage` where `:id` does not match any stored bug
- **THEN** the system SHALL respond with HTTP 404 and a JSON error body indicating the bug was not found

#### Scenario: Triage is idempotent in severity value but not in state (edge case)
- **WHEN** a bug has status "Triaged" with severity "P2" and a PATCH request is sent to `/api/bugs/:id/triage` with `severity` "P2" (same value)
- **THEN** the system SHALL still respond with HTTP 409 because the status is already "Triaged", regardless of whether the severity matches

### Requirement: Triage action in the UI
The frontend SHALL provide a mechanism for triaging a bug directly from the bug list.

#### Scenario: Triage control shown only for New bugs
- **WHEN** the bug list is rendered
- **THEN** each bug with status "New" SHALL display a triage control (severity selector + triage button), while bugs with status "Triaged" SHALL display their severity as read-only text with no triage control

#### Scenario: Successful triage updates the row
- **WHEN** the user selects a severity and clicks the triage button for a "New" bug
- **THEN** the UI SHALL call the API, and on success update the row to show the new severity and "Triaged" status, removing the triage control

#### Scenario: UI shows error when triage is rejected
- **WHEN** the triage API call returns an error (e.g., 409 or 400)
- **THEN** the UI SHALL display a clear error message near the affected bug row without navigating away or resetting the list
