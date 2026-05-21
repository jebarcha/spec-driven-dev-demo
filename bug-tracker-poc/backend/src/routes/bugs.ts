import { Router, Request, Response } from 'express'
import * as store from '../store.js'
import { validateTitle, validateSeverity } from '../validation.js'
import { Severity } from '../types.js'

const router = Router()

router.post('/', (req: Request, res: Response) => {
  const { title, description, severity } = req.body

  const titleValidation = validateTitle(title)
  if (!titleValidation.valid) {
    return res.status(400).json({ error: titleValidation.error })
  }

  if (severity) {
    const severityValidation = validateSeverity(severity)
    if (!severityValidation.valid) {
      return res.status(400).json({ error: severityValidation.error })
    }
  }

  const bug = store.createBug(title, description, severity as Severity | undefined)
  res.status(201).json(bug)
})

router.get('/', (req: Request, res: Response) => {
  const bugs = store.listBugs()
  res.json(bugs)
})

router.patch('/:id/triage', (req: Request, res: Response) => {
  const { id } = req.params
  const { severity } = req.body

  if (!severity) {
    return res.status(400).json({ error: 'Severity is required for triage' })
  }

  const severityValidation = validateSeverity(severity)
  if (!severityValidation.valid) {
    return res.status(400).json({ error: severityValidation.error })
  }

  const bug = store.getBugById(id)
  if (!bug) {
    return res.status(404).json({ error: 'Bug not found' })
  }

  if (bug.status === 'Triaged') {
    return res.status(409).json({ error: 'Bug has already been triaged and severity cannot be changed' })
  }

  try {
    const triaged = store.triageBug(id, severity as Severity)
    res.json(triaged)
  } catch (error) {
    res.status(500).json({ error: 'Failed to triage bug' })
  }
})

export default router
