export interface Bug {
  id: string
  title: string
  description?: string
  severity?: 'P1' | 'P2' | 'P3'
  status: 'New' | 'Triaged'
  createdAt: string
}

interface CreateBugRequest {
  title: string
  description?: string
  severity?: 'P1' | 'P2' | 'P3'
}

interface TriageBugRequest {
  severity: 'P1' | 'P2' | 'P3'
}

const API_BASE = 'http://localhost:3001/api'

export const bugsApi = {
  async createBug(data: CreateBugRequest): Promise<Bug> {
    const response = await fetch(`${API_BASE}/bugs`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.error || 'Failed to create bug')
    }
    return response.json()
  },

  async listBugs(): Promise<Bug[]> {
    const response = await fetch(`${API_BASE}/bugs`)
    if (!response.ok) {
      throw new Error('Failed to fetch bugs')
    }
    return response.json()
  },

  async triageBug(id: string, data: TriageBugRequest): Promise<Bug> {
    const response = await fetch(`${API_BASE}/bugs/${id}/triage`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.error || 'Failed to triage bug')
    }
    return response.json()
  },
}
