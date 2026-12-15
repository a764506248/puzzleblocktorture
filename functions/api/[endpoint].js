import { api, createStore, statusCode } from '../../store.mjs'

export async function onRequest({ request, env }) {
  const headers = { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' }
  const reply = (data, status) => Response.json(data, { headers, status })
  if (!env.DB) return reply({ error: 'unavailable' }, 503)
  if (!['GET', 'POST'].includes(request.method)) return reply({ error: 'method' }, 405)
  let input
  if (request.method === 'POST') {
    if (!request.headers.get('content-type')?.startsWith('application/json'))
      return reply({ error: 'invalid' }, 415)
    if (Number(request.headers.get('content-length')) > 4096) return reply({ error: 'invalid' }, 413)
    const data = await request.text()
    if (data.length > 4096) return reply({ error: 'invalid' }, 413)
    try {
      input = JSON.parse(data)
    } catch {
      return reply({ error: 'invalid' }, 400)
    }
  }
  const query = (sql, args) => {
    const stmt = env.DB.prepare(sql)
    return args.length ? stmt.bind(...args) : stmt
  }
  const store = createStore({
    get: (sql, ...args) => query(sql, args).first(),
    all: async (sql, ...args) => (await query(sql, args).all()).results,
    run: async (sql, ...args) => (await query(sql, args).run()).meta.changes,
  })
  const result = await api(store, new URL(request.url), input)
  return reply(result, statusCode(result))
}
