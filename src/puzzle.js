// Every cell retains its destination in the generated tiling, even after a cut.
// Scrap cells have no destination. Players can also find other valid tilings.
export function shape(cells) {
  const x0 = Math.min(...cells.map((c) => c.x))
  const y0 = Math.min(...cells.map((c) => c.y))
  const normalized = cells.map((c) => ({ ...c, x: c.x - x0, y: c.y - y0 }))
  return {
    cells: normalized,
    w: 1 + Math.max(...normalized.map((c) => c.x)),
    h: 1 + Math.max(...normalized.map((c) => c.y)),
  }
}

const adjacent = (a, b) => Math.abs(a.x - b.x) + Math.abs(a.y - b.y) === 1

function connected(cells) {
  if (!cells.length) return false
  const seen = new Set([cells[0]])
  for (const c of seen) for (const other of cells) if (adjacent(c, other)) seen.add(other)
  return seen.size === cells.length
}

export function split(piece, axis, line) {
  if (!Number.isInteger(line) || !['x', 'y'].includes(axis)) return null
  const halves = [piece.cells.filter((c) => c[axis] < line), piece.cells.filter((c) => c[axis] >= line)]
  return halves.every(connected) ? halves.map(shape) : null
}

function partition(size, random) {
  const count = { 4: 3, 5: 5, 6: 7 }[size]
  for (let attempt = 0; attempt < 80; attempt++) {
    const groups = Array.from({ length: size * size }, (_, i) => [
      { x: i % size, y: Math.floor(i / size), goal: i },
    ])
    while (groups.length > count) {
      groups.sort((a, b) => a.length - b.length)
      const first = groups.shift()
      const options = groups.filter(
        (g) => g.length + first.length <= 7 && g.some((a) => first.some((b) => adjacent(a, b))),
      )
      if (!options.length) break
      const target = options[Math.floor(random() * options.length)]
      target.push(...first)
    }
    if (groups.length === count && groups.every((g) => g.length >= 3) && groups.flat().length === size * size)
      return groups.map(shape)
  }
  // Deterministic fallback for a seed that cannot make compact groups.
  return Array.from({ length: size }, (_, y) =>
    shape(Array.from({ length: size }, (_, x) => ({ x, y, goal: y * size + x }))),
  )
}

function extend(piece, random) {
  const axis = piece.w < piece.h ? 'x' : 'y'
  const end = axis === 'x' ? piece.w : piece.h
  const edge = piece.cells.filter((c) => c[axis] === end - 1)
  const cell = edge[Math.floor(random() * edge.length)]
  return shape([...piece.cells, { ...cell, [axis]: end, goal: null }])
}

export function puzzle(level, dailySize = 5) {
  const daily = level > 500
  const size = daily ? dailySize : level <= 4 ? 4 : level <= 12 ? 5 : 6
  const cuts = daily ? size - 3 : level === 1 ? 0 : size === 6 ? 2 : 1
  let seed = Math.imul(level, 2654435761) >>> 0
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
  function shuffle(list) {
    for (let i = list.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1))
      ;[list[i], list[j]] = [list[j], list[i]]
    }
    return list
  }
  const parts =
    level === 1
      ? ['A', 'B', 'C'].map((k) =>
          shape(
            [...'AAABACBBACCBCCCB'].flatMap((v, i) =>
              v === k ? [{ x: i % 4, y: Math.floor(i / 4), goal: i }] : [],
            ),
          ),
        )
      : partition(size, random)
  shuffle(parts)
  for (let i = 0; i < cuts; i++) parts[i] = extend(parts[i], random)
  const spares = shuffle([
    [
      [0, 0],
      [1, 0],
      [0, 1],
    ],
    [
      [0, 0],
      [1, 0],
      [1, 1],
      [2, 1],
    ],
    [
      [0, 0],
      [1, 0],
      [2, 0],
      [1, 1],
    ],
    [
      [0, 0],
      [0, 1],
      [1, 1],
      [1, 2],
    ],
  ])
  for (const cells of spares.slice(0, size === 6 ? 1 : 2))
    parts.push(shape(cells.map(([x, y]) => ({ x, y, goal: null }))))
  const pieces = shuffle(parts).map((p, id) => ({ ...p, id, pos: null, color: id }))
  return { level, size, cuts, pieces, moves: 0, seams: [] }
}

export function boardOf({ pieces, size }, skip = -1) {
  const board = Array(size * size).fill(null)
  for (const p of pieces) {
    if (!p.pos || p.id === skip) continue
    for (const c of p.cells) board[(p.pos.y + c.y) * size + p.pos.x + c.x] = p.id
  }
  return board
}

export function fits(game, p, pos) {
  if (!pos || pos.x < 0 || pos.y < 0 || pos.x + p.w > game.size || pos.y + p.h > game.size) return false
  const board = boardOf(game, p.id)
  return p.cells.every((c) => board[(pos.y + c.y) * game.size + pos.x + c.x] === null)
}

export function move(game, id, pos) {
  const p = game.pieces.find((p) => p.id === id)
  if (!p || p.recycled) return game
  const recycle = pos === 'bin'
  if (!recycle && pos !== null && !fits(game, p, pos)) return game
  if (!recycle && p.pos?.x === pos?.x && p.pos?.y === pos?.y) return game
  return {
    ...game,
    moves: game.moves + 1,
    pieces: game.pieces.map((piece) =>
      piece === p ? { ...p, pos: recycle ? null : pos, recycled: recycle } : piece,
    ),
  }
}

export function cut(game, id, axis, line) {
  const p = game.pieces.find((p) => p.id === id)
  if (!game.cuts || !p || p.pos || p.recycled) return game
  const halves = split(p, axis, line)
  if (!halves) return game
  const pieces = game.pieces.map((piece) => (piece === p ? { ...p, ...halves[0] } : piece))
  pieces.push({ ...p, ...halves[1], id: pieces.length })
  return {
    ...game,
    cuts: game.cuts - 1,
    moves: game.moves + 1,
    pieces,
    seams: [...game.seams, [id, axis, line]],
  }
}

export function complete(game) {
  return game.pieces.every((p) => p.recycled || p.pos) && boardOf(game).every((id) => id !== null)
}

export function hint(game) {
  const { size, pieces } = game
  if (complete(game)) return null
  if (boardOf(game).every((id) => id !== null))
    return { type: 'bin', id: pieces.find((p) => !p.pos && !p.recycled).id }
  let next
  let required = 0
  for (const p of pieces) {
    const useful = p.cells.filter((c) => c.goal !== null)
    if (!useful.length) {
      if (p.pos) return { type: 'remove', id: p.id }
      continue
    }
    if (p.recycled) return { type: 'reset' }
    if (useful.length !== p.cells.length) {
      if (p.pos) return { type: 'remove', id: p.id }
      required++
      const extra = p.cells.find((c) => c.goal === null)
      const axis = extra.x > Math.max(...useful.map((c) => c.x)) ? 'x' : 'y'
      next ??= { type: 'cut', id: p.id, axis, line: extra[axis] }
      continue
    }
    const c = useful[0]
    const pos = { x: (c.goal % size) - c.x, y: Math.floor(c.goal / size) - c.y }
    if (!p.pos) next ??= { type: 'place', id: p.id, pos }
    else if (p.pos.x !== pos.x || p.pos.y !== pos.y) return { type: 'remove', id: p.id }
  }
  return required > game.cuts ? { type: 'reset' } : next
}
