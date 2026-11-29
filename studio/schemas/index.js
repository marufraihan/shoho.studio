const photo = (name = 'image', title = 'Photo') => ({
  name,
  title,
  type: 'image',
  options: {hotspot: true},
  fields: [{name: 'alt', title: 'Description (for screen readers)', type: 'string'}],
})
const photos = (name, title) => ({name, title, type: 'array', of: [photo()], options: {layout: 'grid'}})
const link = {
  type: 'object',
  name: 'link',
  fields: [
    {name: 'label', type: 'string'},
    {name: 'url', type: 'url', validation: (r) => r.uri({scheme: ['http', 'https', 'mailto', 'tel']})},
  ],
  preview: {select: {title: 'label', subtitle: 'url'}},
}

export const settings = {
  name: 'settings',
  title: 'Site settings & Home slideshow',
  type: 'document',
  groups: [
    {name: 'home', title: 'Home slideshow', default: true},
    {name: 'site', title: 'Site & footer'},
  ],
  fields: [
    {...photos('slides', 'Slideshow photos'), group: 'home', description: 'Shown full-screen on the home page, in this order. Drag to reorder.'},
    {name: 'interval', title: 'Seconds per photo', type: 'number', initialValue: 5, group: 'home', validation: (r) => r.min(2).max(30)},
    {name: 'overlayColor', title: 'Overlay colour', type: 'string', initialValue: '#003a46', group: 'home', description: 'Colour laid over the slideshow photos, as a hex code, e.g. #003a46 (dark teal).', validation: (r) => r.regex(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/, {name: 'hex colour'})},
    {name: 'overlayOpacity', title: 'Overlay strength (%)', type: 'number', initialValue: 45, group: 'home', description: '0 = no overlay, 100 = solid colour.', validation: (r) => r.min(0).max(100)},
    {name: 'overlayLogo', title: 'Show logo on the slideshow', type: 'boolean', initialValue: true, group: 'home'},
    {name: 'overlayButton', title: 'Button on the slideshow', type: 'object', group: 'home', fields: [{name: 'label', type: 'string'}, {name: 'url', title: 'Link', type: 'string', description: 'e.g. /request-book-niketon'}]},
    {name: 'name', title: 'Site name', type: 'string', group: 'site', validation: (r) => r.required()},
    {name: 'seoDescription', title: 'Search engine description', type: 'text', rows: 2, group: 'site'},
    {name: 'logo', title: 'Logo', type: 'image', group: 'site'},
    {name: 'logoWhite', title: 'Logo (white, for the slideshow)', type: 'image', group: 'site'},
    {name: 'address', title: 'Footer address', type: 'string', group: 'site'},
    {name: 'phone', title: 'Footer phone', type: 'string', group: 'site'},
    {name: 'email', title: 'Email', type: 'string', group: 'site'},
    {name: 'social', title: 'Social links', type: 'array', of: [link], group: 'site'},
    {name: 'footer', title: 'Copyright line', type: 'string', group: 'site'},
  ],
  preview: {prepare: () => ({title: 'Site settings & Home slideshow'})},
}

export const spaces = {
  name: 'spaces',
  title: 'Pricing, amenities & gallery',
  type: 'document',
  groups: [
    {name: 'pricing', title: 'Pricing (home page)', default: true},
    {name: 'amenities', title: 'Amenities (home page)'},
    {name: 'gallery', title: 'Our Spaces (gallery page)'},
  ],
  fields: [
    {name: 'title', title: 'Heading', type: 'string', group: 'gallery'},
    {name: 'intro', title: 'Subheading', type: 'string', group: 'gallery'},
    {
      name: 'categories',
      title: 'Spaces',
      type: 'array',
      group: 'gallery',
      of: [
        {
          type: 'object',
          name: 'space',
          fields: [{name: 'title', type: 'string'}, photos('photos', 'Photos')],
          preview: {select: {title: 'title', media: 'photos.0'}},
        },
      ],
    },
    {name: 'pricingTitle', title: 'Pricing heading', type: 'string', group: 'pricing'},
    {
      name: 'plans',
      title: 'Plans',
      type: 'array',
      group: 'pricing',
      of: [
        {
          type: 'object',
          name: 'plan',
          fields: [
            {name: 'title', type: 'string'},
            photo('image', 'Photo'),
            {
              name: 'prices',
              type: 'array',
              of: [
                {
                  type: 'object',
                  name: 'price',
                  fields: [
                    {name: 'amount', title: 'Price', type: 'string', description: 'e.g. 500 BDT'},
                    {name: 'unit', title: 'Per', type: 'string', description: 'e.g. Full-day, Hour, Month'},
                    {name: 'note', title: 'Note', type: 'string', description: 'e.g. For 2-4 people'},
                  ],
                  preview: {select: {a: 'amount', u: 'unit', n: 'note'}, prepare: ({a, u, n}) => ({title: [a, u].filter(Boolean).join(' / '), subtitle: n})},
                },
              ],
            },
          ],
          preview: {select: {title: 'title', media: 'image'}},
        },
      ],
    },
    {name: 'showBookButton', title: 'Show “Request Book” button under pricing', type: 'boolean', initialValue: true, group: 'pricing'},
    {name: 'amenitiesTitle', title: 'Amenities heading', type: 'string', group: 'amenities'},
    {
      name: 'amenities',
      title: 'Amenities',
      type: 'array',
      group: 'amenities',
      of: [{type: 'object', name: 'amenity', fields: [{name: 'title', type: 'string'}, {name: 'text', type: 'text', rows: 2}], preview: {select: {title: 'title', subtitle: 'text'}}}],
    },
  ],
  preview: {prepare: () => ({title: 'Pricing, amenities & gallery'})},
}

export const location = {
  name: 'location',
  title: 'Location',
  type: 'document',
  fields: [
    {name: 'title', title: 'Heading', type: 'string'},
    {name: 'name', title: 'Location name', type: 'string'},
    {name: 'kind', title: 'Type', type: 'string', description: 'e.g. Coworking Space'},
    {name: 'address', title: 'Address', type: 'text', rows: 3},
    {name: 'phone', title: 'Phone', type: 'string'},
    {name: 'email', title: 'Email', type: 'string'},
    {name: 'mapEmbed', title: 'Google Maps embed link', type: 'url', description: 'Google Maps → Share → Embed a map → copy only the src="…" link.'},
    {name: 'mapLink', title: 'Google Maps link (for “Open in Maps”)', type: 'url'},
  ],
  preview: {prepare: () => ({title: 'Location'})},
}

export const booking = {
  name: 'booking',
  title: 'Request Booking',
  type: 'document',
  groups: [
    {name: 'page', title: 'Page & form', default: true},
    {name: 'email', title: 'Who gets the emails'},
  ],
  fields: [
    {name: 'title', title: 'Heading', type: 'string', group: 'page'},
    {name: 'intro', title: 'Text above the form', type: 'string', group: 'page'},
    {name: 'passOptions', title: 'Pass choices', type: 'array', of: [{type: 'string'}], group: 'page', description: 'The options in “Which pass are you interested in?”.'},
    {name: 'extras', title: '“Anything you’re going to need?” choices', type: 'array', of: [{type: 'string'}], group: 'page'},
    {name: 'successMessage', title: 'Message after sending', type: 'string', group: 'page'},
    {
      name: 'sendTo',
      title: 'Main recipient',
      type: 'string',
      group: 'email',
      description: 'Email address (or the FormSubmit alias code) that receives every booking request. The first time the form is used, FormSubmit sends this address a one-time “Activate form” email; click it.',
      validation: (r) => r.required(),
    },
    {name: 'cc', title: 'Also send to (CC)', type: 'array', of: [{type: 'string', validation: (r) => r.email()}], group: 'email', description: 'Every address here gets a copy of each request.'},
    {name: 'subject', title: 'Email subject', type: 'string', group: 'email'},
  ],
  preview: {prepare: () => ({title: 'Request Booking'})},
}

export const about = {
  name: 'about',
  title: 'About',
  type: 'document',
  fields: [
    {name: 'title', title: 'Heading', type: 'string'},
    {name: 'body', title: 'Text', type: 'array', of: [{type: 'block'}]},
    {name: 'foundersTitle', title: 'Founders heading', type: 'string'},
    {
      name: 'founders',
      title: 'Founders',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'person',
          fields: [{name: 'name', type: 'string'}, {name: 'role', type: 'string'}, photo('photo', 'Photo'), {name: 'links', type: 'array', of: [link]}],
          preview: {select: {title: 'name', subtitle: 'role', media: 'photo'}},
        },
      ],
    },
  ],
  preview: {prepare: () => ({title: 'About'})},
}

export const post = {
  name: 'post',
  title: 'Blog post',
  type: 'document',
  fields: [
    {name: 'title', type: 'string', validation: (r) => r.required()},
    {name: 'slug', type: 'slug', options: {source: 'title'}, validation: (r) => r.required()},
    {name: 'date', type: 'date', initialValue: () => new Date().toISOString().slice(0, 10)},
    {name: 'author', type: 'string'},
    {name: 'cover', title: 'Cover image', type: 'image', options: {hotspot: true}},
    {name: 'excerpt', type: 'text', rows: 2},
    {
      name: 'body',
      type: 'array',
      of: [{type: 'block'}, {type: 'image', options: {hotspot: true}, fields: [{name: 'caption', type: 'string'}]}],
    },
  ],
  orderings: [{title: 'Newest', name: 'date', by: [{field: 'date', direction: 'desc'}]}],
  preview: {select: {title: 'title', subtitle: 'date', media: 'cover'}},
}

export const schemaTypes = [settings, spaces, location, booking, about, post]
