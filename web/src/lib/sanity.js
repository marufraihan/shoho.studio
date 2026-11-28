import {createClient} from '@sanity/client'
import {createImageUrlBuilder} from '@sanity/image-url'
import fs from 'node:fs'

export const projectId = '0fsny37k'
export const dataset = 'production'

const client = createClient({projectId, dataset, apiVersion: '2025-01-01', useCdn: false, perspective: 'published'})
const builder = createImageUrlBuilder({projectId, dataset})

// LOCAL_SEED=path lets the site build offline from an exported JSON file (used for testing only).
let seed = null
if (process.env.LOCAL_SEED) seed = JSON.parse(fs.readFileSync(process.env.LOCAL_SEED, 'utf8'))

let cache = null
async function all() {
  if (cache) return cache
  if (seed) {
    const byId = Object.fromEntries(seed.map((d) => [d._id, d]))
    cache = {
      settings: byId.settings, spaces: byId.spaces, location: byId.location, booking: byId.booking, about: byId.about,
      posts: seed.filter((d) => d._type === 'post').sort((a, b) => (b.date || '').localeCompare(a.date || '')),
    }
  } else {
    cache = await client.fetch(`{
      "settings": *[_id == "settings"][0],
      "spaces": *[_id == "spaces"][0],
      "location": *[_id == "location"][0],
      "booking": *[_id == "booking"][0],
      "about": *[_id == "about"][0],
      "posts": *[_type == "post" && defined(slug.current)] | order(date desc)
    }`)
  }
  for (const k of ['settings', 'spaces', 'location', 'booking', 'about']) cache[k] ||= {}
  cache.posts ||= []
  return cache
}

export const getData = all

export const img = (source, w, h) => {
  if (!source?.asset) return null
  let b = builder.image(source).auto('format').fit('max').width(w)
  if (h) b = b.height(h).fit('crop')
  return b.url()
}
export const srcset = (source, widths = [640, 1024, 1600, 2400]) => widths.map((w) => `${img(source, w)} ${w}w`).join(', ')
