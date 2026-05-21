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

describe('List Bugs', () => {
  beforeEach(async () => {
    await request(app).delete('/api/bugs/__reset')
  })

  it('should return empty array when no bugs exist', async () => {
    const response = await request(app).get('/api/bugs')

    expect(response.status).toBe(200)
    expect(response.body).toEqual([])
  })

  it('should return bugs sorted newest-first', async () => {
    const bug1 = await request(app)
      .post('/api/bugs')
      .send({ title: 'First bug' })
    
    await new Promise(resolve => setTimeout(resolve, 10))
    
    const bug2 = await request(app)
      .post('/api/bugs')
      .send({ title: 'Second bug' })

    const response = await request(app).get('/api/bugs')

    expect(response.status).toBe(200)
    expect(response.body).toHaveLength(2)
    expect(response.body[0].id).toBe(bug2.body.id)
    expect(response.body[1].id).toBe(bug1.body.id)
  })

  it('should include required fields in each bug', async () => {
    await request(app)
      .post('/api/bugs')
      .send({
        title: 'Test bug',
        description: 'Test description',
        severity: 'P1',
      })

    const response = await request(app).get('/api/bugs')

    expect(response.status).toBe(200)
    expect(response.body).toHaveLength(1)
    const bug = response.body[0]
    expect(bug).toHaveProperty('id')
    expect(bug).toHaveProperty('title')
    expect(bug).toHaveProperty('severity')
    expect(bug).toHaveProperty('status')
    expect(bug).toHaveProperty('createdAt')
  })

  it('should represent bug without severity as untriaged', async () => {
    await request(app)
      .post('/api/bugs')
      .send({ title: 'Untriaged bug' })

    const response = await request(app).get('/api/bugs')

    expect(response.status).toBe(200)
    expect(response.body).toHaveLength(1)
    expect(response.body[0].severity).toBeUndefined()
  })
})
