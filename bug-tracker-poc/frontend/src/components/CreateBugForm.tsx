import { useState } from 'react'
import { bugsApi } from '../api/bugsApi'

interface CreateBugFormProps {
  onBugCreated: () => void
}

export default function CreateBugForm({ onBugCreated }: CreateBugFormProps) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [severity, setSeverity] = useState<'P1' | 'P2' | 'P3' | ''>('')
  const [error, setError] = useState<string>('')
  const [loading, setLoading] = useState(false)

  const validateForm = (): boolean => {
    if (!title.trim()) {
      setError('Title is required')
      return false
    }
    if (title.length > 100) {
      setError('Title must be 100 characters or less')
      return false
    }
    return true
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!validateForm()) {
      return
    }

    setLoading(true)
    try {
      await bugsApi.createBug({
        title,
        description: description || undefined,
        severity: severity || undefined,
      })
      setTitle('')
      setDescription('')
      setSeverity('')
      onBugCreated()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create bug')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-6">
      <h2 className="text-xl font-bold mb-4">Report a Bug</h2>

      {error && (
        <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
          {error}
        </div>
      )}

      <div className="mb-4">
        <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
          Title *
        </label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Brief description of the bug"
          maxLength={100}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <div className="text-xs text-gray-500 mt-1">
          {title.length}/100 characters
        </div>
      </div>

      <div className="mb-4">
        <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
          Description
        </label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Additional details (optional)"
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="mb-6">
        <label htmlFor="severity" className="block text-sm font-medium text-gray-700 mb-1">
          Severity
        </label>
        <select
          id="severity"
          value={severity}
          onChange={(e) => setSeverity(e.target.value as 'P1' | 'P2' | 'P3' | '')}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">Untriaged</option>
          <option value="P1">P1 - Critical</option>
          <option value="P2">P2 - High</option>
          <option value="P3">P3 - Medium</option>
        </select>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:bg-gray-400 font-medium"
      >
        {loading ? 'Creating...' : 'Create Bug'}
      </button>
    </form>
  )
}
