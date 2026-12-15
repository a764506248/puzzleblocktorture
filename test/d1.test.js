import test from 'node:test'
import assert from 'node:assert/strict'
import { onRequest } from '../functions/api/[endpoint].js'

const request = new Request('https://example.org/api/comments?page=play')

test('an unbound database returns a JSON service error', async () => {
  const response = await onRequest({ request, env: {} })
  assert.equal(response.status, 503)
  assert.deepEqual(await response.json(), { error: 'unavailable' })
})

test('a missing comments table is initialized once, without retrying unrelated failures', async () => {
  let calls = 0
  let initialized = 0
  const query = {
    bind() {
      return this
    },
    async all() {
      calls++
      if (calls === 1) throw new Error('D1_ERROR: no such table: comments: SQLITE_ERROR')
      if (calls > 2) throw new Error('D1_ERROR: unavailable')
      return { results: [] }
    },
  }
  const env = { DB: { prepare: () => query } }
  const initialize = async (db) => {
    assert.equal(db, env.DB)
    initialized++
  }
  const response = await onRequest({ request, env }, initialize)
  assert.deepEqual(await response.json(), { rows: [], more: false })
  assert.equal(calls, 2)
  await assert.rejects(onRequest({ request, env }, initialize), /unavailable/)
  assert.equal(initialized, 1)
  assert.equal(calls, 3)
})
