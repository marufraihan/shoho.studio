// Runs after the build. Adds a Content Security Policy to every website page (not the CMS at /studio).
// The policy only lets the page run its own scripts: each small inline script is allowed by its SHA-256 hash,
// so an injected <script> or a script from another site is blocked by the browser.
// Usage: node add-csp.mjs <dist dir> "<extra policy directives>"
import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'

const [dist, extra = ''] = process.argv.slice(2)
if (!dist) throw new Error('usage: node add-csp.mjs <dist dir> "<extra directives>"')

const pages = []
const walk = (dir) => {
  for (const e of fs.readdirSync(dir, {withFileTypes: true})) {
    const p = path.join(dir, e.name)
    if (e.isDirectory()) {
      if (path.relative(dist, p) === 'studio') continue // the CMS has its own scripts; leave it alone
      walk(p)
    } else if (e.name.endsWith('.html')) pages.push(p)
  }
}
walk(dist)

for (const file of pages) {
  let html = fs.readFileSync(file, 'utf8')
  if (html.includes('http-equiv="Content-Security-Policy"')) continue
  const hashes = new Set()
  for (const m of html.matchAll(/<script(?![^>]*\ssrc=)[^>]*>([\s\S]*?)<\/script>/g)) {
    hashes.add(`'sha256-${crypto.createHash('sha256').update(m[1], 'utf8').digest('base64')}'`)
  }
  const policy = [
    "default-src 'self'",
    `script-src 'self' ${[...hashes].join(' ')}`.trim(),
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: https://cdn.sanity.io",
    "media-src 'self' https://cdn.sanity.io",
    "font-src 'self' data:",
    "base-uri 'self'",
    "object-src 'none'",
    'upgrade-insecure-requests',
    ...extra.split(';').map((s) => s.trim()).filter(Boolean),
  ].join('; ')
  const meta = `<meta http-equiv="Content-Security-Policy" content="${policy}">`
  // Right after <meta charset> (which must stay near the top), and before any script.
  const anchor = /<meta charset="[^"]*">/i.test(html) ? /<meta charset="[^"]*">/i : /<head[^>]*>/
  if (!anchor.test(html)) throw new Error(`no <head> in ${file}`)
  html = html.replace(anchor, (h) => `${h}${meta}`)
  fs.writeFileSync(file, html)
}
console.log(`Content Security Policy added to ${pages.length} pages`)
