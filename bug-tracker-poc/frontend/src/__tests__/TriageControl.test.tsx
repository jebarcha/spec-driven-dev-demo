import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import TriageControl from '../components/TriageControl'

vi.mock('../api/bugsApi', () => ({
  bugsApi: {
    triageBug: vi.fn(),
  },
}))

describe('TriageControl', () => {
  it('should show triage control for New bug', () => {
    const bug = {
      id: '1',
      title: 'Test bug',
      severity: undefined,
      status: 'New' as const,
      createdAt: new Date().toISOString(),
    }

    render(<TriageControl bug={bug} onSuccess={() => {}} />)

    expect(screen.getByRole('combobox')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /triage/i })).toBeInTheDocument()
  })

  it('should show read-only severity for Triaged bug', () => {
    const bug = {
      id: '1',
      title: 'Test bug',
      severity: 'P1' as const,
      status: 'Triaged' as const,
      createdAt: new Date().toISOString(),
    }

    render(<TriageControl bug={bug} onSuccess={() => {}} />)

    expect(screen.getByText('P1')).toBeInTheDocument()
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('should call triageBug API on triage button click', async () => {
    const { bugsApi } = await import('../api/bugsApi')
    vi.mocked(bugsApi.triageBug).mockResolvedValueOnce({
      id: '1',
      title: 'Test bug',
      severity: 'P1',
      status: 'Triaged',
      createdAt: new Date().toISOString(),
    })

    const onSuccess = vi.fn()
    const bug = {
      id: '1',
      title: 'Test bug',
      severity: undefined,
      status: 'New' as const,
      createdAt: new Date().toISOString(),
    }

    render(<TriageControl bug={bug} onSuccess={onSuccess} />)

    const triageButton = screen.getByRole('button', { name: /triage/i })
    fireEvent.click(triageButton)

    await waitFor(() => {
      expect(vi.mocked(bugsApi.triageBug)).toHaveBeenCalledWith('1', { severity: 'P1' })
      expect(onSuccess).toHaveBeenCalled()
    })
  })

  it('should display error message on API failure', async () => {
    const { bugsApi } = await import('../api/bugsApi')
    vi.mocked(bugsApi.triageBug).mockRejectedValueOnce(new Error('Already triaged'))

    const bug = {
      id: '1',
      title: 'Test bug',
      severity: undefined,
      status: 'New' as const,
      createdAt: new Date().toISOString(),
    }

    render(<TriageControl bug={bug} onSuccess={() => {}} />)

    const triageButton = screen.getByRole('button', { name: /triage/i })
    fireEvent.click(triageButton)

    await waitFor(() => {
      expect(screen.getByText(/already triaged/i)).toBeInTheDocument()
    })
  })
})
