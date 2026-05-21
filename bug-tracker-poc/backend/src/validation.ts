import { Severity } from './types.js'

export function validateTitle(title: string): { valid: boolean; error?: string } {
  if (!title || title.trim().length === 0) {
    return { valid: false, error: 'Title is required' }
  }
  if (title.length > 100) {
    return { valid: false, error: 'Title must be 100 characters or less' }
  }
  return { valid: true }
}

export function validateSeverity(severity: string): { valid: boolean; error?: string } {
  const validSeverities: Severity[] = ['P1', 'P2', 'P3']
  if (!validSeverities.includes(severity as Severity)) {
    return { valid: false, error: 'Severity must be P1, P2, or P3' }
  }
  return { valid: true }
}
