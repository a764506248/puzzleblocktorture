import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { origin, pages, pathFor } from '../src/site.js'

const sitemap = await readFile('dist/sitemap.xml', 'utf8')
const robots = await readFile('dist/robots.txt', 'utf8')
assert.ok(robots.includes('Sitemap: ' + origin + '/sitemap.xml'))
const titles = new Set()
const urls = []
for (const zh of [false, true]) {
  for (const page of pages) {
    const path = pathFor(page, zh)
    const url = origin + path
    urls.push(url)
    const html = await readFile('dist' + path + (path.endsWith('/') ? 'index.html' : '.html'), 'utf8')
    const title = html.match(/<title>([^<]+)<\/title>/)?.[1]
    assert.ok(title && !titles.has(title), 'Missing or duplicate title at ' + path)
    titles.add(title)
    assert.ok(html.includes('<html lang="' + (zh ? 'zh-CN' : 'en') + '">'), path)
    assert.match(html, /<meta name="description" content="[^"]+">/)
    assert.ok(html.includes('<link rel="canonical" href="' + url + '">'), path)
    for (const lang of ['en', 'zh-CN', 'x-default']) {
      const href = origin + pathFor(page, lang === 'zh-CN')
      assert.ok(html.includes('hreflang="' + lang + '" href="' + href + '"'), path)
    }
    const schema = JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1])
    assert.ok(
      schema['@graph'].some((item) => item['@type'] === 'WebPage' && item.url === url),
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
const image = await readFile('dist/preview.png')
assert.deepEqual([image.readUInt32BE(16), image.readUInt32BE(20)], [1200, 630])
console.log('Verified metadata, content and sitemap for ' + urls.length + ' pages.')
