import assert from 'node:assert/strict'
import console from 'node:console'
import { existsSync, readFileSync } from 'node:fs'

const read = file => readFileSync(`dist/${file}`, 'utf8')
const html = read('index.html')
const { profile, sectionVisibility = {}, projects } = JSON.parse(read('data.json'))
const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1]
assert.equal(canonical, 'https://rahulojha.in/')
assert.ok(read('sitemap.xml').includes(`<loc>${canonical}</loc>`))
assert.ok(read('robots.txt').includes(`Sitemap: ${canonical}sitemap.xml`))
assert.ok(html.includes(`property="og:url" content="${canonical}"`))
assert.match(html, /<script id="portfolio-data" type="application\/json">/)
const schema = JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)?.[1])
assert.equal(schema.url, canonical)
assert.equal(schema.mainEntity.name, profile.name)

// Check the actual markup independently of the JSON used for hydration.
const body = html.slice(html.indexOf('<body>'), html.indexOf('<div id="modals">'))
assert.match(body, /<main id="main-content"/)
assert.equal(body.match(/<h1\b/g)?.length ?? 0, sectionVisibility.home === false ? 0 : 1)
for (const [id, enabled] of Object.entries(sectionVisibility)) {
  assert.equal(body.includes(`<section id="${id}"`), enabled, `Unexpected visibility for ${id}`)
}
if (sectionVisibility.projects !== false) {
  for (const project of projects ?? []) {
    assert.ok(body.includes(`href="${project.github}`), `Missing link to ${project.title}`)
  }
}
for (const [, id] of body.matchAll(/href="#([^"]+)"/g)) {
  assert.ok(body.includes(`id="${id}"`), `Missing destination for #${id}`)
}
for (const [, path] of html.matchAll(/(?:src|href)="(\/[^"]+)"/g)) {
  assert.ok(existsSync(`dist${path}`), `Missing asset ${path}`)
}
for (const { src } of JSON.parse(read('favicons/site.webmanifest')).icons) {
  assert.ok(existsSync(`dist${src}`), `Missing icon ${src}`)
}
console.log('Verified prerendered sections, links, assets and search metadata.')
