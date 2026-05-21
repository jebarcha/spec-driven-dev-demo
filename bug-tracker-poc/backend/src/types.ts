export type BugStatus = 'New' | 'Triaged'
export type Severity = 'P1' | 'P2' | 'P3'

export interface Bug {
  id: string
  title: string
  description?: string
  severity?: Severity
  status: BugStatus
  createdAt: string
}
