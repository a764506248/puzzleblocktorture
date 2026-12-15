import { validChallenge, validSolution } from './src/challenge.js'
import { pages } from './src/site.js'
const pageSize = 8
const keyFor = (name) => name.normalize('NFKC').toLowerCase()
const validToken = (token) => typeof token === 'string' && /^[a-f0-9-]{36}$/.test(token)
async function digest(key) {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(key))
  return [...new Uint8Array(bytes)].map((v) => v.toString(16).padStart(2, '0')).join('')
}

export function createStore(db) {
  const sorted = `SELECT name, level, device, note, avatar, owner IS NULL AS sample,
    ROW_NUMBER() OVER (ORDER BY level DESC, posted, id) AS rank FROM scores`
  async function list(requestedPage, name) {
    const { total, examples } = await db.get(
      'SELECT count(*) total, count(*)-count(owner) examples FROM scores',
    )
    const pages = Math.max(1, Math.ceil(total / pageSize))
    const score = name && (await db.get('SELECT * FROM (' + sorted + ') WHERE name=?', name))
    const page = score
      ? Math.ceil(score.rank / pageSize)
      : Math.min(pages, Math.max(1, parseInt(requestedPage) || 1))
    const rows = await db.all(sorted + ' ORDER BY rank LIMIT ? OFFSET ?', pageSize, (page - 1) * pageSize)
    return { page, pages, total, examples, rows, score }
  }
  async function submit(body) {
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
      !validToken(token)
    )
      return { error: 'invalid' }
    const identity = keyFor(name)
    const owner = await digest(token)
    const avatar = parseInt((await digest(identity)).slice(0, 2), 16) % 8
    const changed = await db.run(
      `INSERT INTO scores(name,identity,owner,level,device,note,avatar,posted)
      VALUES(?,?,?,?,?,?,?,?) ON CONFLICT(identity) DO UPDATE SET
        level=excluded.level,device=excluded.device,note=excluded.note,posted=excluded.posted
      WHERE excluded.owner=scores.owner AND excluded.level>scores.level`,
      name,
      identity,
      owner,
      level,
      device,
      note,
      avatar,
      Date.now(),
    )
    const saved = await db.get('SELECT name,owner FROM scores WHERE identity=?', identity)
    if (saved.owner !== owner) return { error: 'taken' }
    return { ...(await list(1, saved.name)), kept: !changed }
  }
  async function daily(id, entry) {
    if (!validChallenge(id)) return { error: 'expired' }
    if (entry !== undefined) {
      const { token, milliseconds, solution } = entry ?? {}
      const name = typeof entry?.name === 'string' ? entry.name.trim() : ''
      if (
        !name ||
        name.length > 16 ||
        /[\p{Cc}\p{Bidi_Control}]/u.test(name) ||
        !validToken(token) ||
        !Number.isSafeInteger(milliseconds) ||
        milliseconds < 1 ||
        milliseconds > 86400000 ||
        !validSolution(id, solution)
      )
        return { error: 'invalid' }
      await db.run(
        `INSERT INTO daily VALUES(?,?,?,?,?)
        ON CONFLICT(challenge,owner) DO UPDATE SET
          name=excluded.name,milliseconds=excluded.milliseconds,posted=excluded.posted
        WHERE excluded.milliseconds < daily.milliseconds`,
        id,
        await digest(token),
        name,
        milliseconds,
        Date.now(),
      )
    }
    const rows = await db.all(
      'SELECT name,milliseconds FROM daily WHERE challenge=? ORDER BY milliseconds,posted,rowid LIMIT 10',
      id,
    )
    return { rows }
  }
  async function comments(page, before, entry) {
    if (!pages.includes(page)) return { error: 'invalid' }
    if (entry !== undefined) {
      const { token } = entry ?? {}
      const name = typeof entry?.name === 'string' ? entry.name.trim() : ''
      const body = typeof entry?.body === 'string' ? entry.body.trim() : ''
      if (
        !name ||
        name.length > 24 ||
        !body ||
        body.length > 500 ||
        !validToken(token) ||
        /[\p{Cc}\p{Bidi_Control}]/u.test(name + body.replaceAll('\n', '')) ||
        /https?:|www\.|<\/?[a-z]/i.test(name + body)
      )
        return { error: 'invalid' }
      const owner = await digest(token)
      const now = Date.now()
      const changed = await db.run(
        `INSERT INTO comments(page,name,body,owner,posted)
        SELECT ?,?,?,?,? WHERE NOT EXISTS
        (SELECT 1 FROM comments WHERE owner=? AND posted>?)`,
        page,
        name,
        body,
        owner,
        now,
        owner,
        now - 30000,
      )
      if (!changed) return { error: 'wait' }
    }
    const cursor = Number(before)
    const rows = await db.all(
      'SELECT id,name,body,posted FROM comments WHERE page=? AND id<? ORDER BY id DESC LIMIT 11',
      page,
      Number.isSafeInteger(cursor) && cursor > 0 ? cursor : Number.MAX_SAFE_INTEGER,
    )
    return { rows: rows.slice(0, 10), more: rows.length > 10 }
  }
  return { list, submit, daily, comments }
}

export async function api(store, url, body) {
  const params = url.searchParams
  switch (url.pathname) {
    case '/api/comments':
      return store.comments(params.get('page'), params.get('before'), body)
    case '/api/daily':
      return store.daily(params.get('id'), body)
    case '/api/scores':
      return body === undefined ? store.list(params.get('page')) : store.submit(body)
    default:
      return { error: 'missing' }
  }
}
export const statusCode = (result) =>
  ({ missing: 404, taken: 409, wait: 429 })[result.error] ?? (result.error ? 400 : 200)
