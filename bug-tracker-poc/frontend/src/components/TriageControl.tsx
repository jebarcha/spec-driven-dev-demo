import { useState } from 'react'
import { Bug, bugsApi } from '../api/bugsApi'

interface TriageControlProps {
  bug: Bug
  onSuccess: () => void
}

export default function TriageControl({ bug, onSuccess }: TriageControlProps) {
  const [severity, setSeverity] = useState<'P1' | 'P2' | 'P3'>('P1')
  const [error, setError] = useState<string>('')
  const [loading, setLoading] = useState(false)

  if (bug.status === 'Triaged') {
    return (
      <div className="text-sm text-gray-600">
        {bug.severity || 'Untriaged'}
      </div>
    )
  }

  const handleTriage = async () => {
    setError('')
    setLoading(true)
    try {
      await bugsApi.triageBug(bug.id, { severity })
      onSuccess()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to triage bug')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col gap-2">
      {error && (
        <div className="text-xs text-red-600 bg-red-50 p-2 rounded">
          {error}
        </div>
      )}
      <div className="flex gap-2">
        <select
          value={severity}
          onChange={(e) => setSeverity(e.target.value as 'P1' | 'P2' | 'P3')}
          disabled={loading}
          className="text-sm px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="P1">P1</option>
          <option value="P2">P2</option>
          <option value="P3">P3</option>
        </select>
        <button
          onClick={handleTriage}
          disabled={loading}
          className="text-sm px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:bg-gray-400"
        >
          {loading ? 'Triaging...' : 'Triage'}
        </button>
      </div>
    </div>
  )
}
