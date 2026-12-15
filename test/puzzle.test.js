import test from 'node:test'
import assert from 'node:assert/strict'
import { boardOf, complete, cut, fits, hint, move, puzzle, split } from '../src/puzzle.js'

test('pieces can return to the workbench and cannot overlap or leave the tray', () => {
  const game = puzzle(1)
  const first = hint(game)
  const placed = move(game, first.id, first.pos)
  assert.equal(boardOf(placed).filter((x) => x !== null).length, game.pieces[first.id].cells.length)
  assert.equal(fits(placed, placed.pieces[first.id], first.pos), true)
  assert.equal(move(placed, first.id, { x: -1, y: 1 }), placed)
  assert.equal(move(placed, first.id, { x: 4, y: 1 }), placed)
  assert.equal(move(placed, 2, { x: 0, y: 1 }), placed)
  assert.deepEqual(boardOf(move(placed, first.id, null)), boardOf(game))
})

test('a full tray still needs all extra pieces recycled', () => {
  let game = puzzle(1)
  assert.equal(game.cuts, 0)
  while (hint(game)?.type === 'place') {
    const { id, pos } = hint(game)
    game = move(game, id, pos)
  }
  assert.equal(boardOf(game).filter((x) => x !== null).length, 16)
  assert.equal(complete(game), false)
  game = move(game, hint(game).id, 'bin')
  assert.equal(complete(game), false)
  game = move(game, hint(game).id, 'bin')
  assert.equal(complete(game), true)
})

test('scissors only split connected shapes outside the tray, and respect the budget', () => {
  const game = puzzle(2)
  const p = game.pieces[0]
  const placed = move(game, p.id, { x: 0, y: 0 })
  assert.equal(cut(placed, p.id, 'x', 1), placed)
  assert.equal(cut(game, p.id, 'x', 0), game)
  const trimmed = cut(game, p.id, 'x', 1)
  assert.equal(trimmed.cuts, 0)
  assert.equal(trimmed.pieces.length, game.pieces.length + 1)
  assert.equal(cut(trimmed, 1, 'x', 1), trimmed)
  assert.equal(
    split(
      {
        cells: [
          { x: 0, y: 0 },
          { x: 0, y: 1 },
          { x: 1, y: 1 },
          { x: 2, y: 1 },
          { x: 2, y: 0 },
        ],
      },
      'y',
      1,
    ),
    null,
  )
})

test('the full campaign and sample daily boards can be solved within their cut budgets', () => {
  for (let n = 1; n <= 530; n++) {
    const level = n <= 500 ? n : 20261201 + n - 501
    let game = puzzle(level)
    assert.deepEqual(game, puzzle(level))
    const total = game.pieces.reduce((a, p) => a + p.cells.length, 0)
    for (let step = 0; step < 24 && !complete(game); step++) {
      const h = hint(game)
      assert.ok(['place', 'cut', 'bin'].includes(h.type))
      game =
        h.type === 'cut'
          ? cut(game, h.id, h.axis, h.line)
          : move(game, h.id, h.type === 'bin' ? 'bin' : h.pos)
      assert.equal(
        game.pieces.reduce((a, p) => a + p.cells.length, 0),
        total,
      )
    }
    assert.ok(complete(game), 'level ' + level)
    assert.equal(game.cuts, 0)
  }
})
