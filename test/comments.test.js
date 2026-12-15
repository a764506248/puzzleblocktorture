import test from 'node:test'
import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import { rankings } from '../rankings.mjs'

test('comments validate content, throttle repeats and only return public fields on their own page', async () => {
  const db = rankings(':memory:', false)
  const comment = { name: 'Skye', body: 'Try a corner!', token: randomUUID() }
  const post = (patch = {}) => db.comments('play', null, { ...comment, ...patch })
  for (const body of ['   ', 'x'.repeat(501), '<script>', 'https://example.com'])
    assert.equal((await post({ body })).error, 'invalid')
  const first = await post()
  assert.deepEqual(Object.keys(first.rows[0]).sort(), ['body', 'id', 'name', 'posted'])
  assert.equal((await post()).error, 'wait')
  assert.equal((await db.comments('guide')).rows.length, 0)
  for (let i = 0; i < 10; i++) await post({ token: randomUUID() })
  const latest = await db.comments('play')
  assert.equal(latest.rows.length, 10)
  assert.ok(latest.more)
  assert.deepEqual(await db.comments('play', latest.rows.at(-1).id), first)
  db.close()
})
