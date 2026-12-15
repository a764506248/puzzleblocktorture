import test from 'node:test'
import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import { rankings } from '../rankings.mjs'
import { challengeBoard, challengeId, validSolution, streakCount } from '../src/challenge.js'
import { complete, move, cut, hint } from '../src/puzzle.js'

function solve(id) {
  let game = challengeBoard(id)
  for (let step = 0; step < 30 && !complete(game); step++) {
    const h = hint(game)
    game =
      h.type === 'cut' ? cut(game, h.id, h.axis, h.line) : move(game, h.id, h.type === 'bin' ? 'bin' : h.pos)
  }
  assert.ok(complete(game))
  return { cuts: game.seams, positions: game.pieces.map((p) => (p.pos ? [p.pos.x, p.pos.y] : null)) }
}
test('daily and friend boards are solvable in both modes and replays reject illegal moves', async () => {
  for (const size of [4, 5]) {
    for (const key of ['2026-12-15', '2027-01-01', 'friends-ffff0123', 'friends-00000000']) {
      const id = challengeId(key, size)
      const initial = challengeBoard(id)
      assert.equal(initial.cuts, size - 3)
      assert.equal(initial.size, size)
      const solution = solve(id)
      assert.ok(validSolution(id, solution))
      assert.equal(validSolution(id, { ...solution, cuts: [...solution.cuts, ...solution.cuts] }), false)
      solution.positions[0] = [-1, 0]
      assert.equal(validSolution(id, solution), false)
    }
  }
})
test('timed boards keep one best per browser and separate rooms and dates', async () => {
  const db = rankings(':memory:', false)
  const date = new Date().toISOString().slice(0, 10)
  const id = challengeId(date, 4)
  const entry = { name: 'Sky', token: randomUUID(), milliseconds: 9700, solution: solve(id) }
  assert.equal((await db.daily(id, entry)).rows.length, 1)
  assert.equal((await db.daily(id, { ...entry, milliseconds: 10300 })).rows[0].milliseconds, 9700)
  assert.equal(
    (await db.daily(id, { ...entry, name: 'Blue', token: randomUUID(), milliseconds: 8000 })).rows[0].name,
    'Blue',
  )
  assert.equal((await db.daily(id, { ...entry, milliseconds: 6500 })).rows[0].name, 'Sky')
  assert.equal((await db.daily(challengeId(date, 5))).rows.length, 0)
  assert.equal((await db.daily(challengeId(date, 4, 'abcdef12'))).rows.length, 0)
  assert.equal((await db.daily('1999-12-31:4', entry)).error, 'expired')
  assert.equal((await db.daily(id, { ...entry, solution: null })).error, 'invalid')
  db.close()
})
test('streak spans the year boundary and never counts two clears in a single day', async () => {
  const completed = new Set(['2026-12-30', '2026-12-31', '2027-01-01'])
  const count = (d) => streakCount(d, (k) => completed.has(k))
  assert.equal(count('2027-01-01'), 3)
  assert.equal(count('2027-01-02'), 3)
  assert.equal(count('2027-01-03'), 0)
})
