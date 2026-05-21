import { v4 as uuidv4 } from 'uuid'
import { Bug, Severity } from './types.js'

let bugs: Bug[] = []

export function createBug(title: string, description?: string, severity?: Severity): Bug {
  const bug: Bug = {
    id: uuidv4(),
    title,
    description,
    severity,
    status: 'New',
    createdAt: new Date().toISOString(),
  }
  bugs.push(bug)
  return bug
}

export function listBugs(): Bug[] {
  return [...bugs].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
}

export function getBugById(id: string): Bug | undefined {
  return bugs.find(b => b.id === id)
}

export function triageBug(id: string, severity: Severity): Bug {
  const bug = getBugById(id)
  if (!bug) {
    throw new Error('Bug not found')
  }
  if (bug.status === 'Triaged') {
    throw new Error('Bug already triaged')
  }
  bug.severity = severity
  bug.status = 'Triaged'
  return bug
}

export function reset(): void {
  bugs = []
}
