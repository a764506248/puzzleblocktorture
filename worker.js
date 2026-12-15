import { onRequest } from './functions/api/[endpoint].js'
import schema from './migrations/0001.sql'

// Only initialize missing tables. Keep the existing data and never replay a completed write.
async function initialize(db) {
  const statements = schema
    .split(';')
    .map((s) => s.trim())
    .filter(Boolean)
  await db.batch(statements.map((sql) => db.prepare(sql)))
}

export default {
  async fetch(request, env) {
    if (!new URL(request.url).pathname.startsWith('/api/')) return env.ASSETS.fetch(request)
    try {
      return await onRequest({ request, env }, initialize)
    } catch (error) {
      console.error('Puzzle API failed', error.message)
      return Response.json(
        { error: 'unavailable' },
        { status: 503, headers: { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' } },
      )
    }
  },
}
