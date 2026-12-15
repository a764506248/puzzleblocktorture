import { createServer } from 'node:http'
import { readFile, mkdir } from 'node:fs/promises'
import { extname } from 'node:path'
import { rankings } from './rankings.mjs'

const dev = process.argv.includes('--dev')
const vite = dev
  ? await (await import('vite')).createServer({ server: { middlewareMode: true }, appType: 'spa' })
  : null
const port = Number(process.env.PORT || (dev ? 5173 : 3000))
const host = process.env.HOST || '127.0.0.1'
const dir = process.env.DATA_DIR || 'data'
await mkdir(dir, { recursive: true })
const board = rankings(dir + '/tower.sqlite', process.env.DEMO !== '0')
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.woff2': 'font/woff2',
  '.svg': 'image/svg+xml',
}
const routes = ['/', '/leaderboard', '/play', '/daily', '/guide']
async function handle(req, res) {
  const url = new URL(req.url, 'http://localhost')
  const isDaily = url.pathname === '/api/daily'
  if (isDaily || url.pathname === '/api/scores') {
    const id = url.searchParams.get('id')
    res.setHeader('Content-Type', 'application/json')
    res.setHeader('Cache-Control', 'no-store')
    if (req.method === 'GET') {
      const result = isDaily ? board.daily(id) : board.list(url.searchParams.get('page'))
      return res.writeHead(result.error ? 400 : 200).end(JSON.stringify(result))
    }
    if (req.method !== 'POST') return res.writeHead(405).end()
    if (!req.headers['content-type']?.startsWith('application/json')) return res.writeHead(415).end()
    let data = ''
    req.setEncoding('utf8')
    for await (const chunk of req) {
      data += chunk
      if (data.length > 4096) return res.writeHead(413).end()
    }
    let input
    try {
      input = JSON.parse(data)
    } catch {
      return res.writeHead(400).end()
    }
    const result = isDaily ? board.daily(id, input) : board.submit(input)
    return res
      .writeHead(result.error ? (result.error === 'taken' ? 409 : 400) : 200)
      .end(JSON.stringify(result))
  }
  if (vite) return vite.middlewares(req, res)
  const path = routes.includes(url.pathname.replace(/\/$/, '') || '/') ? '/index.html' : url.pathname
  if (!/^\/(assets\/[\w.-]+|blocks\.svg|index\.html)$/.test(path)) return res.writeHead(404).end()
  try {
    const file = await readFile('dist' + path)
    res.writeHead(200, { 'Content-Type': types[extname(path)] || 'application/octet-stream' }).end(file)
  } catch {
    res.writeHead(404).end()
  }
}
createServer((req, res) =>
  handle(req, res).catch((error) => {
    console.error(error)
    res.writeHead(500).end()
  }),
).listen(port, host, () => console.log('Puzzle Tower at http://' + host + ':' + port))
