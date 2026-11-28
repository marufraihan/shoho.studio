import {defineConfig} from 'astro/config'

export default defineConfig({
  site: process.env.SITE_URL || 'https://www.shoho.studio',
  output: 'static',
  trailingSlash: 'ignore',
  build: {format: 'directory'},
})
