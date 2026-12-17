import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { origin, socialOrigin, pages, pathFor, languages, localesFor, readRoute } from '../src/site.js'

const sitemap = await readFile('dist/sitemap.xml', 'utf8')
const robots = await readFile('dist/robots.txt', 'utf8')
const publisher = 'pub-7364989598245798'
const ads = await readFile('dist/ads.txt', 'utf8')
assert.ok(ads.split(/\r?\n/).includes(`google.com, ${publisher}, DIRECT, f08c47fec0942fa0`))
assert.ok(robots.includes('Sitemap: ' + origin + '/sitemap.xml'))
const titles = new Set()
const urls = []
const descriptions = new Set()
const links = new Set()
for (const page of pages) {
  for (const locale of localesFor(page)) {
    const path = pathFor(page, locale)
    const url = origin + path
    urls.push(url)
    const html = await readFile('dist' + path + (path.endsWith('/') ? 'index.html' : '.html'), 'utf8')
    const footer = html.match(/<footer[^>]*>([\s\S]*?)<\/footer>/)?.[1]
    assert.ok(footer, path)
    const localeLinks = [...footer.matchAll(/<a [^>]*hreflang="([^"]+)"[^>]*href="([^"]+)"/gi)].map(
      ([, code, href]) => [code, href],
    )
    assert.deepEqual(
      localeLinks,
      localesFor(page).map((key) => [languages[key].code, pathFor(page, key)]),
      path,
    )
    for (const key of ['about', 'privacy', 'faq'])
      assert.ok(footer.includes('href="' + pathFor(key, locale) + '"'), path)
    for (const region of [html.split('</header>')[0], footer])
      assert.ok(region.includes('href="https://x.com/jinxinlr"'), path)
    const head = html.split('</head>')[0]
    assert.equal(head.match(/name="google-adsense-account"/g)?.length, 1, path)
    assert.ok(head.includes(`name="google-adsense-account" content="ca-${publisher}"`), path)
    const scripts = head.match(/<script\b[^>]*adsbygoogle\.js[^>]*>/g) || []
    assert.equal(scripts.length, 1, path)
    assert.ok(
      scripts[0].includes(
        `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-${publisher}"`,
      ),
      path,
    )
    assert.match(scripts[0], /\sasync\b/)
    assert.match(scripts[0], /crossorigin="anonymous"/)
    const title = html.match(/<title>([^<]+)<\/title>/)?.[1]
    assert.ok(title && !titles.has(title), 'Missing or duplicate title at ' + path)
    titles.add(title)
    assert.ok(html.includes('<html lang="' + languages[locale].code + '">'), path)
    assert.match(html, /<meta name="description" content="[^"]+">/)
    assert.ok(html.includes('<link rel="canonical" href="' + url + '">'), path)
    const desc = html.match(/<meta name="description" content="([^"]+)">/)[1]
    assert.ok(!descriptions.has(desc), path)
    descriptions.add(desc)
    const { route, locale: found, valid } = readRoute(path)
    assert.ok(valid && route === page && found === locale, path)
    if (locale === 'en') {
      assert.ok(title.replaceAll('&amp;', '&').length <= 60, title)
      assert.ok(desc.replaceAll('&amp;', '&').length <= 160, desc)
    }
    const x = new URL(html.match(/href="(https:\/\/x.com\/intent\/tweet[^"]+)"/)[1].replaceAll('&amp;', '&'))
    assert.equal(x.searchParams.get('url'), socialOrigin + path)
    assert.ok(head.includes(`<meta property="og:url" content="${socialOrigin + path}">`), path)
    assert.ok(head.includes('<meta name="twitter:card" content="summary_large_image">'), path)
    for (const tag of ['name="twitter:image"', 'property="og:image"']) {
      assert.equal(head.split(`<meta ${tag} `).length, 2, path)
      assert.ok(head.includes(`<meta ${tag} content="${socialOrigin}/preview.png">`), path)
    }
    for (const [, href] of html.matchAll(/<a [^>]*href="(\/[^"]*)"/g)) {
      const target = new URL(href, origin).pathname
      assert.ok(readRoute(target).valid, path + ' links to ' + target)
      if (!localesFor(page).some((key) => target === pathFor(page, key)))
        assert.equal(readRoute(target).locale, locale, path + ' links to ' + target)
      if (target !== path && readRoute(target).locale === locale) links.add(target)
    }
    const item = sitemap.split('<url>').find((row) => row.trimStart().startsWith('<loc>' + url + '</loc>'))
    assert.ok(item, path)
    assert.match(item, /<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/)
    assert.match(item, /<changefreq>(daily|weekly|monthly)<\/changefreq>/)
    assert.match(item, /<priority>[01]\.\d<\/priority>/)
    for (const key of [...localesFor(page), 'x-default']) {
      const href = origin + pathFor(page, key === 'x-default' ? 'en' : key)
      const lang = languages[key]?.code || key
      const tag = 'hreflang="' + lang + '" href="' + href + '"'
      assert.ok(html.includes(tag), path)
    }
    const schema = JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1])
    assert.ok(
      schema['@graph'].some((item) => [item['@type']].flat().includes('WebPage') && item.url === url),
      path,
    )
    assert.equal(html.match(/<h1\b/g)?.length, 1, path)
    assert.match(html, /<article class="learn">/)
    assert.match(html, /id="comments"/)
    assert.ok(html.includes('href="https://christmasgiftbox.org/"'), path)
    assert.doesNotMatch(html, /Open original|打开原版/i)
    if (page === 'play') {
      const player = html.slice(html.indexOf('<main'), html.indexOf('</main>'))
      assert.doesNotMatch(player, /href="https?:|@aaff/)
    }
  }
}
assert.deepEqual([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]).sort(), urls.sort())
for (const path of links) assert.ok(urls.includes(origin + path), 'Broken link ' + path)
for (const url of urls) assert.ok(links.has(new URL(url).pathname), 'No links in the same language to ' + url)
const image = await readFile('dist/preview.png')
assert.equal(image.subarray(0, 8).toString('hex'), '89504e470d0a1a0a')
assert.ok(image.length < 5_000_000)
assert.deepEqual([image.readUInt32BE(16), image.readUInt32BE(20)], [1200, 630])
console.log('Verified metadata, content and sitemap for ' + urls.length + ' pages.')
