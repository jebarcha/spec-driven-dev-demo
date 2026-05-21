import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import BugList from '../components/BugList'

describe('BugList', () => {
  it('should render empty state message when no bugs exist', () => {
    render(<BugList bugs={[]} onTriageSuccess={() => {}} />)

    expect(screen.getByText(/no bugs reported yet/i)).toBeInTheDocument()
  })

  it('should render one row per bug with correct columns', () => {
    const bugs = [
      {
        id: '1',
        title: 'Login button broken',
        severity: 'P1' as const,
        status: 'New' as const,
        createdAt: new Date().toISOString(),
      },
      {
        id: '2',
        title: 'Missing feature',
        severity: undefined,
        status: 'New' as const,
        createdAt: new Date().toISOString(),
      },
    ]

    render(<BugList bugs={bugs} onTriageSuccess={() => {}} />)

    expect(screen.getByText(/login button broken/i)).toBeInTheDocument()
    expect(screen.getByText(/missing feature/i)).toBeInTheDocument()
    expect(screen.getAllByText(/p1/i).length).toBeGreaterThan(0)
    expect(screen.getByText(/untriaged/i)).toBeInTheDocument()
  })

  it('should truncate title at 50 characters with ellipsis', () => {
    const longTitle = 'a'.repeat(60)
    const bugs = [
      {
        id: '1',
        title: longTitle,
        severity: 'P1' as const,
        status: 'New' as const,
        createdAt: new Date().toISOString(),
      },
    ]

    render(<BugList bugs={bugs} onTriageSuccess={() => {}} />)

    const titleElement = screen.getByText(/^a{50}…$/)
    expect(titleElement).toBeInTheDocument()
  })

  it('should show Untriaged for bug without severity', () => {
    const bugs = [
      {
        id: '1',
        title: 'Test bug',
        severity: undefined,
        status: 'New' as const,
        createdAt: new Date().toISOString(),
      },
    ]

    render(<BugList bugs={bugs} onTriageSuccess={() => {}} />)

    expect(screen.getByText(/untriaged/i)).toBeInTheDocument()
  })
})
