import { Bug } from '../api/bugsApi'
import TriageControl from './TriageControl'

interface BugListProps {
  bugs: Bug[]
  onTriageSuccess: () => void
}

function truncateTitle(title: string, maxLength: number = 50): string {
  if (title.length > maxLength) {
    return title.substring(0, maxLength) + '…'
  }
  return title
}

function formatDate(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

function getSeverityBadgeColor(severity?: string): string {
  switch (severity) {
    case 'P1':
      return 'bg-red-100 text-red-800'
    case 'P2':
      return 'bg-yellow-100 text-yellow-800'
    case 'P3':
      return 'bg-gray-100 text-gray-800'
    default:
      return 'bg-gray-100 text-gray-600'
  }
}

function getStatusBadgeColor(status: string): string {
  switch (status) {
    case 'New':
      return 'bg-blue-100 text-blue-800'
    case 'Triaged':
      return 'bg-green-100 text-green-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

export default function BugList({ bugs, onTriageSuccess }: BugListProps) {
  if (bugs.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow p-8 text-center">
        <p className="text-gray-500 text-lg">No bugs reported yet.</p>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      <table className="w-full">
        <thead className="bg-gray-50 border-b">
          <tr>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Title</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Severity</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Status</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Created</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Action</th>
          </tr>
        </thead>
        <tbody>
          {bugs.map((bug) => (
            <tr key={bug.id} className="border-b hover:bg-gray-50">
              <td className="px-6 py-4 text-sm text-gray-900">{truncateTitle(bug.title)}</td>
              <td className="px-6 py-4 text-sm">
                <span className={`inline-block px-2 py-1 rounded text-xs font-medium ${getSeverityBadgeColor(bug.severity)}`}>
                  {bug.severity || 'Untriaged'}
                </span>
              </td>
              <td className="px-6 py-4 text-sm">
                <span className={`inline-block px-2 py-1 rounded text-xs font-medium ${getStatusBadgeColor(bug.status)}`}>
                  {bug.status}
                </span>
              </td>
              <td className="px-6 py-4 text-sm text-gray-600">{formatDate(bug.createdAt)}</td>
              <td className="px-6 py-4 text-sm">
                <TriageControl bug={bug} onSuccess={onTriageSuccess} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
