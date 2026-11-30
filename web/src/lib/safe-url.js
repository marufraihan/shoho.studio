// Links typed into the CMS are put straight into the page. A link such as "javascript:..."
// would run code when clicked, so only allow kinds of link that cannot:
// web links, email, phone, and paths on this site.
const ALLOWED = ['https:', 'http:', 'mailto:', 'tel:']

export function safeUrl(url) {
  if (typeof url !== 'string') return undefined
  const u = url.trim()
  if (!u) return undefined
  if (/^(\/(?!\/)|#)/.test(u)) return u // "/about", "#pricing"
  try {
    if (ALLOWED.includes(new URL(u).protocol)) return u
  } catch {}
  return undefined
}

// The map box on the Location page may only show a Google Maps embed.
export function safeMapEmbed(url) {
  const u = safeUrl(url)
  if (!u) return undefined
  try {
    const p = new URL(u)
    if (p.protocol === 'https:' && p.hostname === 'www.google.com' && p.pathname.startsWith('/maps/embed')) return u
  } catch {}
  return undefined
}
