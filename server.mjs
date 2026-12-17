import { createServer } from 'node:http'
import { readFile, mkdir } from 'node:fs/promises'
import { extname } from 'node:path'
import { api, statusCode } from './store.mjs'
import { readRoute, pathFor } from './src/site.js'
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
  '.png': 'image/png',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
}

async function handle(req, res) {
  const url = new URL(req.url, 'http://localhost')
  if (url.pathname.startsWith('/api/')) {
    res.setHeader('Content-Type', 'application/json')
    res.setHeader('X-Robots-Tag', 'noindex')
    res.setHeader('Cache-Control', 'no-store')
    const send = (result) => res.writeHead(statusCode(result)).end(JSON.stringify(result))
    if (req.method === 'GET') return send(await api(board, url))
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
    return send(await api(board, url, input))
  }
  const { route, locale, valid } = readRoute(
    url.pathname.replace(/\/index\.html$/, '/').replace(/\/how-to-play$/, '/guide'),
  )
  const canonical = pathFor(route, locale)
  if (valid && url.pathname !== canonical) {
    const practice = route === 'play' && url.searchParams.get('mode') === 'practice'
    return res
      .writeHead(301, { Location: practice ? pathFor('practice', locale) : canonical + url.search })
      .end()
  }
  if (route === 'daily' && url.searchParams.has('room')) res.setHeader('X-Robots-Tag', 'noindex,follow')
  if (vite && !['/sitemap.xml', '/robots.txt'].includes(url.pathname)) return vite.middlewares(req, res)
  const path = valid ? canonical + (canonical.endsWith('/') ? 'index.html' : '.html') : url.pathname
  if (
    !valid &&
    !/^\/(assets\/[\w.-]+|blocks\.svg|corner\.svg|present\.svg|preview\.png|sitemap\.(xml|css)|robots\.txt|ads\.txt)$/.test(
      path,
    )
  )
    return res.writeHead(404, { 'Content-Type': types['.html'] }).end(await readFile('dist/404.html'))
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
