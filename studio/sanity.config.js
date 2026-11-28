import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemas/index.js'

// One-of-a-kind documents (no "create new", no delete).
const SINGLETONS = [
  {id: 'settings', title: 'Site settings & Home slideshow'},
  {id: 'spaces', title: 'Gallery (Our Spaces, pricing, amenities)'},
  {id: 'location', title: 'Location'},
  {id: 'booking', title: 'Request Booking'},
  {id: 'about', title: 'About'},
]
const SINGLETON_TYPES = SINGLETONS.map((s) => s.id)

const structure = (S) =>
  S.list()
    .title('Content')
    .items([
      ...SINGLETONS.map((s) => S.listItem().title(s.title).id(s.id).child(S.document().schemaType(s.id).documentId(s.id))),
      S.divider(),
      S.documentTypeListItem('post').title('Blog'),
    ])

export default defineConfig({
  name: 'default',
  title: 'Shoho Studio',
  basePath: '/studio',
  projectId: '0fsny37k',
  dataset: 'production',
  plugins: [structureTool({structure}), visionTool({defaultApiVersion: '2025-01-01'})],
  schema: {
    types: schemaTypes,
    templates: (prev) => prev.filter((t) => !SINGLETON_TYPES.includes(t.schemaType)),
  },
  document: {
    actions: (input, ctx) =>
      SINGLETON_TYPES.includes(ctx.schemaType) ? input.filter(({action}) => ['publish', 'discardChanges', 'restore'].includes(action)) : input,
    newDocumentOptions: (prev) => prev.filter((i) => !SINGLETON_TYPES.includes(i.templateId)),
  },
})
