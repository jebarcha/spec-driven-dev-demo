import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import CreateBugForm from '../components/CreateBugForm'

vi.mock('../api/bugsApi', () => ({
  bugsApi: {
    createBug: vi.fn(),
  },
}))

describe('CreateBugForm', () => {
  it('should render form with required and optional fields', () => {
    render(<CreateBugForm onBugCreated={() => {}} />)

    expect(screen.getByLabelText(/title/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/description/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/severity/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /submit|create/i })).toBeInTheDocument()
  })

  it('should show validation error for empty title', async () => {
    render(<CreateBugForm onBugCreated={() => {}} />)

    const submitButton = screen.getByRole('button', { name: /submit|create/i })
    fireEvent.click(submitButton)

    await waitFor(() => {
      expect(screen.getByText(/title.*required/i)).toBeInTheDocument()
    })
  })

  it('should show validation error for title over 100 characters', async () => {
    render(<CreateBugForm onBugCreated={() => {}} />)

    const titleInput = screen.getByLabelText(/title/i) as HTMLInputElement
    fireEvent.change(titleInput, { target: { value: 'a'.repeat(101) } })

    const submitButton = screen.getByRole('button', { name: /submit|create/i })
    fireEvent.click(submitButton)

    await waitFor(() => {
      expect(screen.getByText(/must be 100 characters/i)).toBeInTheDocument()
    })
  })

  it('should clear form after successful submission', async () => {
    const { bugsApi } = await import('../api/bugsApi')
    vi.mocked(bugsApi.createBug).mockResolvedValueOnce({
      id: '1',
      title: 'Test bug',
      status: 'New',
      createdAt: new Date().toISOString(),
    })

    const onBugCreated = vi.fn()
    render(<CreateBugForm onBugCreated={onBugCreated} />)

    const titleInput = screen.getByLabelText(/title/i) as HTMLInputElement
    fireEvent.change(titleInput, { target: { value: 'Test bug' } })

    const submitButton = screen.getByRole('button', { name: /submit|create/i })
    fireEvent.click(submitButton)

    await waitFor(() => {
      expect(titleInput.value).toBe('')
      expect(onBugCreated).toHaveBeenCalled()
    })
  })
})
