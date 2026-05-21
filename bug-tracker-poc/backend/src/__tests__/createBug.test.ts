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

describe('Create Bug', () => {
  beforeEach(async () => {
    await request(app).delete('/api/bugs/__reset')
  })

  it('should create a bug with all fields', async () => {
    const response = await request(app)
      .post('/api/bugs')
      .send({
        title: 'Login button broken',
        description: 'The login button does not respond to clicks',
        severity: 'P1',
      })

    expect(response.status).toBe(201)
    expect(response.body).toHaveProperty('id')
    expect(response.body.title).toBe('Login button broken')
    expect(response.body.description).toBe('The login button does not respond to clicks')
    expect(response.body.severity).toBe('P1')
    expect(response.body.status).toBe('New')
    expect(response.body).toHaveProperty('createdAt')
  })

  it('should create a bug with title only', async () => {
    const response = await request(app)
      .post('/api/bugs')
      .send({
        title: 'Missing feature',
      })

    expect(response.status).toBe(201)
    expect(response.body.title).toBe('Missing feature')
    expect(response.body.severity).toBeUndefined()
    expect(response.body.status).toBe('New')
  })

  it('should reject missing title', async () => {
    const response = await request(app)
      .post('/api/bugs')
      .send({
        description: 'Some description',
      })

    expect(response.status).toBe(400)
    expect(response.body).toHaveProperty('error')
    expect(response.body.error).toContain('Title')
  })

  it('should reject empty title', async () => {
    const response = await request(app)
      .post('/api/bugs')
      .send({
        title: '',
      })

    expect(response.status).toBe(400)
    expect(response.body).toHaveProperty('error')
  })

  it('should accept title of exactly 100 characters', async () => {
    const title = 'a'.repeat(100)
    const response = await request(app)
      .post('/api/bugs')
      .send({ title })

    expect(response.status).toBe(201)
    expect(response.body.title).toBe(title)
  })

  it('should reject title exceeding 100 characters', async () => {
    const title = 'a'.repeat(101)
    const response = await request(app)
      .post('/api/bugs')
      .send({ title })

    expect(response.status).toBe(400)
    expect(response.body).toHaveProperty('error')
    expect(response.body.error).toContain('100')
  })

  it('should reject invalid severity value', async () => {
    const response = await request(app)
      .post('/api/bugs')
      .send({
        title: 'Some bug',
        severity: 'P4',
      })

    expect(response.status).toBe(400)
    expect(response.body).toHaveProperty('error')
    expect(response.body.error).toContain('P1')
  })
})
