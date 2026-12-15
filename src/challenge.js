import { puzzle, cut, move, complete } from './puzzle.js'

export function challengeId(date, size, room = '') {
  return (room ? 'friends-' + room : date) + ':' + size
}

export function challengeBoard(id) {
  const [key, mode] = id.split(':')
  const seed = key.startsWith('friends-') ? 501 + parseInt(key.slice(8), 16) : Number(key.replaceAll('-', ''))
  return puzzle(seed, Number(mode))
}

export function validChallenge(id, today = new Date().toISOString().slice(0, 10)) {
  return (
    typeof id === 'string' &&
    (id === challengeId(today, 4) || id === challengeId(today, 5) || /^friends-[0-9a-f]{8}:[45]$/.test(id))
  )
}

// Rebuild the submitted tiling from the common seed. Only the cuts and
// final positions are needed, including any valid non-hint solution.
export function validSolution(id, solution) {
  if (!Array.isArray(solution?.cuts) || !Array.isArray(solution?.positions)) return false
  let game = challengeBoard(id)
  if (solution.cuts.length > game.cuts) return false
  for (const step of solution.cuts) {
    if (!Array.isArray(step) || step.length !== 3) return false
    const next = cut(game, ...step)
    if (next === game) return false
    game = next
  }
  if (solution.positions.length !== game.pieces.length) return false
  for (const [index, pos] of solution.positions.entries()) {
    if (pos !== null && (!Array.isArray(pos) || pos.length !== 2 || !pos.every(Number.isInteger)))
      return false
    const next = move(game, index, pos ? { x: pos[0], y: pos[1] } : 'bin')
    if (next === game) return false
    game = next
  }
  return complete(game)
}

export function streakCount(date, completed) {
  const day = 86400000
  const iso = (ms) => new Date(ms).toISOString().slice(0, 10)
  let cursor = Date.parse(date)
  if (!completed(date)) cursor -= day
  let count = 0
  while (completed(iso(cursor))) {
    count++
    cursor -= day
  }
  return count
}

export function formatTime(ms) {
  const seconds = Math.floor(ms / 1000)
  return Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0')
}
