import {NAV} from '../lib/nav.js'
import {getData} from '../lib/sanity.js'
export async function GET({site}) {
  const {posts} = await getData()
  const urls = [...NAV.map(([, h]) => h), ...posts.map((p) => `/blog/${p.slug.current}`)]
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${new URL(u, site).href}</loc></url>`).join('\n')}\n</urlset>\n`
  return new Response(body, {headers: {'Content-Type': 'application/xml'}})
}
