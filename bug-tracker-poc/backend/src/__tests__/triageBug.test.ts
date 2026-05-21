import { describe, it, expect, beforeEach } from 'vitest'
import request from 'supertest'
import express from 'express'
import cors from 'cors'
import bugsRouter from '../routes/bugs.js'
import * as store from '../store.js'

const app = express()
app.use(cors())
app.use(express.json())
app.use('/api/bugs', bugsRouter)
app.delete('/api/bugs/__reset', (req, res) => {
  store.reset()
  res.status(204).send()
})

describe('Triage Bug', () => {
  beforeEach(async () => {
    await request(app).delete('/api/bugs/__reset')
  })

  it('should successfully triage a New bug', async () => {
    const createRes = await request(app)
      .post('/api/bugs')
      .send({ title: 'Test bug' })

    const bugId = createRes.body.id

    const triageRes = await request(app)
      .patch(`/api/bugs/${bugId}/triage`)
      .send({ severity: 'P1' })

    expect(triageRes.status).toBe(200)
    expect(triageRes.body.severity).toBe('P1')
    expect(triageRes.body.status).toBe('Triaged')
  })

  it('should reject triage when bug is already Triaged', async () => {
    const createRes = await request(app)
      .post('/api/bugs')
      .send({ title: 'Test bug' })

    const bugId = createRes.body.id

    await request(app)
      .patch(`/api/bugs/${bugId}/triage`)
      .send({ severity: 'P1' })

    const secondTriageRes = await request(app)
      .patch(`/api/bugs/${bugId}/triage`)
      .send({ severity: 'P2' })

    expect(secondTriageRes.status).toBe(409)
    expect(secondTriageRes.body).toHaveProperty('error')
    expect(secondTriageRes.body.error).toContain('already been triaged')
  })

  it('should reject triage with missing severity', async () => {
    const createRes = await request(app)
      .post('/api/bugs')
      .send({ title: 'Test bug' })

    const bugId = createRes.body.id

    const triageRes = await request(app)
      .patch(`/api/bugs/${bugId}/triage`)
      .send({})

    expect(triageRes.status).toBe(400)
    expect(triageRes.body).toHaveProperty('error')
    expect(triageRes.body.error).toContain('required')
  })

  it('should reject triage with invalid severity', async () => {
    const createRes = await request(app)
      .post('/api/bugs')
      .send({ title: 'Test bug' })

    const bugId = createRes.body.id

    const triageRes = await request(app)
      .patch(`/api/bugs/${bugId}/triage`)
      .send({ severity: 'P4' })

    expect(triageRes.status).toBe(400)
    expect(triageRes.body).toHaveProperty('error')
  })

  it('should reject triage for non-existent bug', async () => {
    const triageRes = await request(app)
      .patch('/api/bugs/nonexistent-id/triage')
      .send({ severity: 'P1' })

    expect(triageRes.status).toBe(404)
    expect(triageRes.body).toHaveProperty('error')
    expect(triageRes.body.error).toContain('not found')
  })

  it('should reject triage when already Triaged even with same severity', async () => {
    const createRes = await request(app)
      .post('/api/bugs')
      .send({ title: 'Test bug' })

    const bugId = createRes.body.id

    await request(app)
      .patch(`/api/bugs/${bugId}/triage`)
      .send({ severity: 'P2' })

    const secondTriageRes = await request(app)
      .patch(`/api/bugs/${bugId}/triage`)
      .send({ severity: 'P2' })

    expect(secondTriageRes.status).toBe(409)
  })
})
