import { createServer } from 'vite'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { execFileSync } from 'node:child_process'
import {
  pathFor,
  origin,
  socialOrigin,
  gameUrl,
  pages,
  metadata,
  translate,
  languages,
  localesFor,
} from './src/site.js'

import { topics } from './src/lessons.js'
const template = await readFile('dist/index.html', 'utf8')
const vite = await createServer({
  configFile: false,
  server: { middlewareMode: true, watch: null, hmr: false },
  optimizeDeps: { noDiscovery: true },
  appType: 'custom',
})
const urls = []
const lastmod = execFileSync('git', ['log', '-1', '--format=%cs', '--', 'src'], {
  encoding: 'utf8',
}).trim()
const sitemapSettings = {
  play: ['daily', '1.0'],
  daily: ['daily', '0.9'],
  practice: ['weekly', '0.9'],
  leaderboard: ['daily', '0.8'],
  guide: ['weekly', '0.8'],
}
const escape = (text) => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')
try {
  const { App } = await vite.ssrLoadModule('/src/main.jsx')
  for (const locale of Object.keys(languages).filter((key) => key !== 'en'))
    await mkdir('dist/' + locale, { recursive: true })
  for (const route of pages) {
    const variants = localesFor(route)
    const alternates = [
      ...variants.map((locale) => [languages[locale].code, origin + pathFor(route, locale)]),
      ['x-default', origin + pathFor(route)],
    ]
    for (const locale of variants) {
      const t = translate(locale)
      const path = pathFor(route, locale)
      const canonical = origin + path
      const { code: lang, og } = languages[locale]
      const { title, description } = metadata(route, locale)
      const image = socialOrigin + '/preview.png'
      const siteId = origin + '/#site'
      const graph = [
        {
          '@type': 'WebSite',
          '@id': siteId,
          url: origin + '/',
          name: 'Puzzle Tower',
          creator: { '@type': 'Person', name: '@jinxinlr', url: 'https://x.com/jinxinlr' },
          inLanguage: Object.values(languages).map((l) => l.code),
        },
        {
          '@type': route === 'about' ? ['WebPage', 'AboutPage'] : 'WebPage',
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
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Puzzle Tower',
              item: origin + pathFor('play', locale),
            },
            ...(topics.includes(route)
              ? [
                  {
                    '@type': 'ListItem',
                    position: 2,
                    name: t('How to Play', '玩法说明', '遊び方', '게임 방법'),
                    item: origin + pathFor('guide', locale),
                  },
                ]
              : []),
            { '@type': 'ListItem', position: topics.includes(route) ? 3 : 2, name: title, item: canonical },
          ],
        })
      }
      if (topics.includes(route)) {
        graph[1].mainEntity = { '@id': canonical + '#guide' }
        graph.push({
          '@type': 'Article',
          '@id': canonical + '#guide',
          headline: title,
          description,
          url: canonical,
          inLanguage: lang,
          image,
          author: { '@type': 'Organization', name: 'Puzzle Tower', url: origin + '/' },
          mainEntityOfPage: { '@id': canonical + '#page' },
        })
      }
      const alt = t(
        'Puzzle Tower colorful block puzzle',
        'Puzzle Tower 彩色方块拼图',
        'Puzzle Tower のブロックパズル',
        'Puzzle Tower 블록 퍼즐',
      )
      const head = `
    <title>${escape(title)}</title>
    <meta name="description" content="${escape(description)}">
    <meta name="robots" content="index,follow,max-image-preview:large">
    <link rel="canonical" href="${canonical}">
    ${alternates.map(([code, href]) => `<link rel="alternate" hreflang="${code}" href="${href}">`).join('\n    ')}
    ${route === 'play' ? '<link rel="preconnect" href="' + new URL(gameUrl).origin + '">' : ''}
    <meta property="og:title" content="${escape(title)}">
    <meta property="og:description" content="${escape(description)}">
    <meta property="og:type" content="${topics.includes(route) ? 'article' : 'website'}">
    <meta property="og:locale" content="${og}">
    <meta property="og:site_name" content="Puzzle Tower">
    <meta property="og:url" content="${socialOrigin + path}">
    <meta property="og:image" content="${image}">
    <meta property="og:image:type" content="image/png">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:image:alt" content="${alt}">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:site" content="@jinxinlr">
    <meta name="twitter:title" content="${escape(title)}">
    <meta name="twitter:description" content="${escape(description)}">
    <meta name="twitter:image" content="${image}">
    <meta name="twitter:image:alt" content="${alt}">
    <script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replaceAll('<', '\\u003c')}</script>`
      const body = renderToString(createElement(App, { route, locale }))
      const html = template
        .replace('lang="en"', 'lang="' + lang + '"')
        .replace('</head>', () => head + '\n</head>')
        .replace('<div id="root"></div>', () => '<div id="root">' + body + '</div>')
      await writeFile('dist' + path + (path.endsWith('/') ? 'index.html' : '.html'), html)
      urls.push({ canonical, route })
    }
  }
  await writeFile(
    'dist/sitemap.xml',
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
      urls
        .map(({ canonical, route }) => {
          const [changefreq, priority] = sitemapSettings[route] ||
            (topics.includes(route) ? ['weekly', '0.7'] : ['monthly', '0.6'])
          return `  <url>\n    <loc>${escape(canonical)}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`
        })
        .join('\n') +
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
