import { validChallenge, validSolution } from './src/challenge.js'
import { DatabaseSync } from 'node:sqlite'
import { createHash } from 'node:crypto'

const samples = [
  ['PixelPanda', 128, 'Desktop', 'One more level!'],
  ['SkyWalker', 116, 'Mobile', 'So close!'],
  ['Minty', 102, 'Desktop', 'GG everyone'],
  ['Mochi', 98, 'Mobile', 'Love this game'],
  ['SunnySide', 92, 'Chromebook', 'New best!'],
  ['BearStack', 86, 'Desktop', 'Keep stacking'],
  ['Luna', 79, 'Mobile', 'Finally!'],
  ['FrostByte', 75, 'Desktop', 'On a roll'],
  ['Waffles', 71, 'Mobile', 'Good luck!'],
  ['Orion', 68, 'Desktop', ''],
  ['Sprout', 62, 'Chromebook', 'Almost there'],
  ['CloudHop', 55, 'Mobile', ''],
  ['Honey', 49, 'Mobile', 'Next stop 50'],
  ['Cocoa', 46, 'Desktop', ''],
  ['Dusk', 42, 'Desktop', ''],
  ['BlueJay', 39, 'Mobile', 'Just chilling'],
  ['Peachy', 35, 'Chromebook', ''],
  ['Nova', 30, 'Desktop', 'Fun!'],
  ['Pebble', 25, 'Mobile', ''],
  ['Miso', 20, 'Desktop', ''],
  ['Yuzu', 17, 'Desktop', ''],
  ['Timber', 14, 'Chromebook', ''],
  ['Iris', 9, 'Desktop', 'Day one'],
  ['Rainy', 5, 'Mobile', ''],
]
const pageSize = 8
const keyFor = (name) => name.normalize('NFKC').toLowerCase()
const digest = (key) => createHash('sha256').update(key).digest('hex')

export function rankings(path, demo) {
  const db = new DatabaseSync(path)
  db.exec(`
    PRAGMA journal_mode=WAL;
    CREATE TABLE IF NOT EXISTS daily (
      challenge TEXT, owner TEXT, name TEXT, milliseconds INTEGER, posted INTEGER,
      PRIMARY KEY(challenge, owner)
    );
    CREATE INDEX IF NOT EXISTS daily_ranks ON daily(challenge, milliseconds, posted);
    CREATE TABLE IF NOT EXISTS scores (
      id INTEGER PRIMARY KEY, name TEXT, identity TEXT UNIQUE, owner TEXT,
      level INTEGER, device TEXT, note TEXT, avatar INTEGER, posted INTEGER
    );
    CREATE INDEX IF NOT EXISTS ranks ON scores(level DESC, posted, id);
  `)
  const insert = db.prepare(
    'INSERT INTO scores(name,identity,owner,level,device,note,avatar,posted) VALUES (?,?,?,?,?,?,?,?)',
  )
  if (demo && !db.prepare('SELECT 1 FROM scores LIMIT 1').get()) {
    samples.forEach(([name, level, device, note], i) =>
      insert.run(name, keyFor(name), null, level, device, note, i % 8, 0),
    )
  }
  if (!demo) db.exec('DELETE FROM scores WHERE owner IS NULL')
  const sorted = `SELECT name, level, device, note, avatar, owner IS NULL AS sample,
    ROW_NUMBER() OVER (ORDER BY level DESC, posted, id) AS rank FROM scores`
  function list(requestedPage, name) {
    const { total, examples } = db
      .prepare('SELECT count(*) total, count(*)-count(owner) examples FROM scores')
      .get()
    const pages = Math.max(1, Math.ceil(total / pageSize))
    const score = name && db.prepare('SELECT * FROM (' + sorted + ') WHERE name=?').get(name)
    const page = score
      ? Math.ceil(score.rank / pageSize)
      : Math.min(pages, Math.max(1, parseInt(requestedPage) || 1))
    const rows = db.prepare(sorted + ' ORDER BY rank LIMIT ? OFFSET ?').all(pageSize, (page - 1) * pageSize)
    return { page, pages, total, examples, rows, score }
  }
  function submit(body) {
    const { level, device, token } = body ?? {}
    const name = typeof body?.name === 'string' ? body.name.trim() : ''
    const note = typeof body?.note === 'string' ? body.note.trim() : ''
    if (
      !name ||
      name.length > 16 ||
      note.length > 60 ||
      /[\p{Cc}\p{Bidi_Control}]/u.test(name + note) ||
      !['Desktop', 'Mobile', 'Chromebook'].includes(device) ||
      !Number.isInteger(level) ||
      level < 1 ||
      level > 500 ||
      typeof token !== 'string' ||
      !/^[a-f0-9-]{36}$/.test(token)
    )
      return { error: 'invalid' }
    const identity = keyFor(name),
      owner = digest(token)
    const old = db.prepare('SELECT * FROM scores WHERE identity=?').get(identity)
    if (old && old.owner !== owner) return { error: 'taken' }
    if (old && old.level >= level) return { ...list(1, old.name), kept: true }
    if (old)
      db.prepare('UPDATE scores SET level=?, device=?, note=?, posted=? WHERE id=?').run(
        level,
        device,
        note,
        Date.now(),
        old.id,
      )
    else
      insert.run(
        name,
        identity,
        owner,
        level,
        device,
        note,
        parseInt(digest(identity).slice(0, 2), 16) % 8,
        Date.now(),
      )
    return list(1, old?.name ?? name)
  }
  function daily(id, entry) {
    if (!validChallenge(id)) return { error: 'expired' }
    if (entry !== undefined) {
      const { token, milliseconds, solution } = entry ?? {}
      const name = typeof entry?.name === 'string' ? entry.name.trim() : ''
      if (
        !name ||
        name.length > 16 ||
        /[\p{Cc}\p{Bidi_Control}]/u.test(name) ||
        typeof token !== 'string' ||
        !/^[a-f0-9-]{36}$/.test(token) ||
        !Number.isSafeInteger(milliseconds) ||
        milliseconds < 1 ||
        milliseconds > 86400000 ||
        !validSolution(id, solution)
      )
        return { error: 'invalid' }
      db.prepare(
        `INSERT INTO daily VALUES(?,?,?,?,?)
        ON CONFLICT(challenge,owner) DO UPDATE SET
          name=excluded.name,milliseconds=excluded.milliseconds,posted=excluded.posted
        WHERE excluded.milliseconds < daily.milliseconds`,
      ).run(id, digest(token), name, milliseconds, Date.now())
    }
    const rows = db
      .prepare(
        'SELECT name,milliseconds FROM daily WHERE challenge=? ORDER BY milliseconds,posted,rowid LIMIT 10',
      )
      .all(id)
    return { rows }
  }
  return { list, submit, daily, close: () => db.close() }
}
