import test from 'node:test'
import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { rankings } from '../rankings.mjs'

const player = { name: 'Ace', level: 14, token: randomUUID(), device: 'Mobile', note: 'First run' }

test('entries are private to a browser token, scores only improve and ties are stable', async () => {
  const db = rankings(':memory:', false)
  assert.equal((await db.submit(player)).score.rank, 1)
  assert.equal((await db.submit({ ...player, level: 9, note: 'lower' })).kept, true)
  assert.equal((await db.submit({ ...player, name: 'ace', token: randomUUID() })).error, 'taken')
  assert.equal((await db.submit({ ...player, name: 'Bea' })).score.rank, 2)
  assert.equal((await db.submit({ ...player, name: 'Bea', level: 15 })).score.rank, 1)
  const rows = (await db.list(1)).rows
  assert.equal(rows[1].note, player.note)
  assert.equal(rows[1].level, 14)
  assert.ok(!('owner' in rows[1]))
  db.close()
})

test('invalid levels, device and text are rejected', async () => {
  const db = rankings(':memory:', false)
  for (const patch of [
    { level: 0 },
    { level: 501 },
    { level: 1.2 },
    { level: '4' },
    { name: '  ' },
    { name: 'x'.repeat(17) },
    { device: 'tv' },
    { note: 'a'.repeat(61) },
    { token: '' },
  ]) {
    assert.equal((await db.submit({ ...player, ...patch })).error, 'invalid')
  }
  assert.equal((await db.list(1)).total, 0)
  db.close()
})

test('pagination finds submitted score, disabling fixtures preserves saved players', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'tower-'))
  try {
    const file = join(dir, 'board.sqlite')
    const db = rankings(file, true)
    const result = await db.submit({ ...player, level: 1 })
    assert.equal(result.pages, 4)
    assert.equal(result.page, 4)
    assert.equal(result.rows[0].rank, 25)
    db.close()
    const clean = rankings(file, false)
    assert.equal((await clean.list(1)).total, 1)
    assert.equal((await clean.list(1)).rows[0].name, player.name)
    clean.close()
  } finally {
    rmSync(dir, { recursive: true })
  }
})
