// A tap is its own inverse. Generate from an empty board and track
// the parity of taps so there is always a valid hint.
export function toggle(board, index, size) {
  return board.map((lit, i) => {
    const dx = Math.abs((i % size) - (index % size))
    const dy = Math.abs(Math.floor(i / size) - Math.floor(index / size))
    return dx + dy <= 1 ? !lit : lit
  })
}

export function puzzle(level) {
  const size = level <= 5 ? 3 : level <= 20 ? 4 : 5
  let seed = level
  const cells = Array.from({ length: size ** 2 }, (_, i) => i)
  const solution = []
  while (solution.length < Math.min(1 + Math.ceil(level / 2), Math.floor(size ** 2 / 2))) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    solution.push(...cells.splice(Math.floor((seed / 4294967296) * cells.length), 1))
  }
  let board = solution.reduce((b, i) => toggle(b, i, size), Array(size ** 2).fill(false))
  if (!board.some(Boolean)) {
    board = toggle(board, 0, size)
    solution.push(0)
  }
  return { size, board, solution, moves: 0 }
}
