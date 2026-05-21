import { useState, useEffect } from 'react'
import { bugsApi, Bug } from './api/bugsApi'
import CreateBugForm from './components/CreateBugForm'
import BugList from './components/BugList'

export default function App() {
  const [bugs, setBugs] = useState<Bug[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchBugs()
  }, [])

  const fetchBugs = async () => {
    try {
      setLoading(true)
      const data = await bugsApi.listBugs()
      setBugs(data)
    } catch (error) {
      console.error('Failed to fetch bugs:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleBugCreated = () => {
    fetchBugs()
  }

  const handleTriageSuccess = () => {
    fetchBugs()
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Bug Tracker</h1>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <CreateBugForm onBugCreated={handleBugCreated} />
          </div>
          <div className="lg:col-span-2">
            {loading ? (
              <div className="bg-white rounded-lg shadow p-8 text-center">
                <p className="text-gray-500">Loading bugs...</p>
              </div>
            ) : (
              <BugList bugs={bugs} onTriageSuccess={handleTriageSuccess} />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
