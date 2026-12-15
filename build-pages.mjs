import { createServer } from 'vite'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { pathFor, origin, gameUrl, pages, metadata, translate } from './src/site.js'

const template = await readFile('dist/index.html', 'utf8')
const vite = await createServer({
  configFile: false,
  server: { middlewareMode: true, watch: null, hmr: false },
  optimizeDeps: { noDiscovery: true },
  appType: 'custom',
})
const urls = []
const escape = (text) => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')
try {
  const { App } = await vite.ssrLoadModule('/src/main.jsx')
  await mkdir('dist/zh', { recursive: true })
  for (const zh of [false, true])
    for (const route of pages) {
      const t = translate(zh)
      const path = pathFor(route, zh)
      const canonical = origin + path
      const lang = zh ? 'zh-CN' : 'en'
      const { title, description } = metadata(route, zh)
      const image = origin + '/preview.png'
      const siteId = origin + '/#site'
      const graph = [
        {
          '@type': 'WebSite',
          '@id': siteId,
          url: origin + '/',
          name: 'Puzzle Tower',
          inLanguage: ['en', 'zh-CN'],
        },
        {
          '@type': 'WebPage',
          '@id': canonical + '#page',
          url: canonical,
          name: title,
          description,
          inLanguage: lang,
          isPartOf: { '@id': siteId },
          image,
        },
      ]
      if (route === 'play') {
        graph[1].mainEntity = { '@id': canonical + '#game' }
        graph.push({
          '@type': 'VideoGame',
          '@id': canonical + '#game',
          name: 'Block Puzzle',
          alternateName: 'Block Puzzle Torture',
          url: gameUrl,
          author: { '@type': 'Person', name: '@aaffffffffff123' },
          gamePlatform: 'Web browser',
          genre: 'Puzzle',
          isAccessibleForFree: true,
        })
      } else {
        graph[1].breadcrumb = { '@id': canonical + '#breadcrumbs' }
        graph.push({
          '@type': 'BreadcrumbList',
          '@id': canonical + '#breadcrumbs',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Puzzle Tower', item: origin + pathFor('play', zh) },
            { '@type': 'ListItem', position: 2, name: title.split(' | ')[0], item: canonical },
          ],
        })
      }
      const head = `
    <title>${escape(title)}</title>
    <meta name="description" content="${escape(description)}">
    <meta name="robots" content="index,follow,max-image-preview:large">
    <link rel="canonical" href="${canonical}">
    <link rel="alternate" hreflang="en" href="${origin + pathFor(route)}">
    <link rel="alternate" hreflang="zh-CN" href="${origin + pathFor(route, true)}">
    <link rel="alternate" hreflang="x-default" href="${origin + pathFor(route)}">
    ${route === 'play' ? '<link rel="preconnect" href="' + new URL(gameUrl).origin + '">' : ''}
    <meta property="og:title" content="${escape(title)}">
    <meta property="og:description" content="${escape(description)}">
    <meta property="og:type" content="website">
    <meta property="og:locale" content="${zh ? 'zh_CN' : 'en_US'}">
    <meta property="og:site_name" content="Puzzle Tower">
    <meta property="og:url" content="${canonical}">
    <meta property="og:image" content="${image}">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:image:alt" content="${t('Puzzle Tower colorful block puzzle', 'Puzzle Tower 彩色方块拼图')}">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${escape(title)}">
    <meta name="twitter:description" content="${escape(description)}">
    <meta name="twitter:image" content="${image}">
    <script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replaceAll('<', '\\u003c')}</script>`
      const body = renderToString(createElement(App, { route, zh }))
      const html = template
        .replace('lang="en"', 'lang="' + lang + '"')
        .replace('</head>', () => head + '\n</head>')
        .replace('<div id="root"></div>', () => '<div id="root">' + body + '</div>')
      await writeFile('dist' + path + (path.endsWith('/') ? 'index.html' : '.html'), html)
      urls.push(canonical)
    }
  await writeFile(
    'dist/sitemap.xml',
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
      urls.map((url) => '  <url><loc>' + url + '</loc></url>').join('\n') +
      '\n</urlset>\n',
  )
  await writeFile(
    'dist/robots.txt',
    'User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ' + origin + '/sitemap.xml\n',
  )
  console.log('Prerendered', urls.length, 'pages')
} finally {
  await vite.close()
}
