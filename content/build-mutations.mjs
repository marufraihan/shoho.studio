// Builds the Sanity documents for Shoho Studio from the content copied off the Wix site (Nov 2026).
// Usage: node build-mutations.mjs  → writes seed.json (documents) using assets.json (Wix file → Sanity asset id).
import fs from 'node:fs'
const A = JSON.parse(fs.readFileSync(new URL('./assets.json', import.meta.url), 'utf8'))
let k = 0
const key = () => 'k' + (++k).toString(36).padStart(4, '0')
const ref = (wix) => {
  const a = A[wix]
  if (!a) throw new Error('missing asset ' + wix)
  return {_type: 'reference', _ref: a.id}
}
const image = (wix, alt) => ({_type: 'image', _key: key(), asset: ref(wix), ...(alt ? {alt} : {})})
const block = (text, style = 'normal', marks = []) => ({_type: 'block', _key: key(), style, markDefs: [], children: [{_type: 'span', _key: key(), text, marks}]})
const W = (h, ext = 'jpg') => `50a00f_${h}~mv2.${ext}`

const docs = []
docs.push({
  _id: 'settings', _type: 'settings',
  name: 'Shoho Studio',
  seoDescription: 'Shoho Studio is a coworking space in Niketon, Dhaka for young artists, architects, designers, photographers, content creators and entrepreneurs. Day passes, dedicated desks, meeting rooms and a private room.',
  logo: {_type: 'image', asset: ref(W('11a428dbbd0d492780fc23abc36370eb', 'png'))},
  slides: [
    image(W('eed99443890f458e894e609aee7efbf3'), 'Flexible desks at Shoho Studio'),
    image(W('2249c855467d49689fc1a6c5a2a2dfd1'), 'Shoho Studio workspace'),
    image(W('aa7d5feed53043eea880400ea458dff3'), 'Shoho Studio workspace'),
    image(W('5fb4191513194766bbf5727da80e87cd'), 'Small meeting room'),
    image(W('8bb0d22f25704e358e33da831338eb33'), 'Shoho Studio workspace'),
  ],
  interval: 5,
  overlayColor: '#003a46',
  overlayOpacity: 45,
  overlayLogo: true,
  overlayButton: {label: 'Request Book', url: '/request-book-niketon'},
  logoWhite: {_type: 'image', asset: ref('50a00f_5d6d1ed06cf04fe789e265a242e7905e~mv2.png')},
  address: 'F-B4, H-06, R-07, B-C Niketon, Dhaka-1212',
  phone: '+8801973978575',
  email: 'hello@shoho.studio',
  social: [
    {_type: 'link', _key: key(), label: 'Instagram', url: 'https://www.instagram.com/shoho.studio'},
    {_type: 'link', _key: key(), label: 'Facebook', url: 'https://www.facebook.com/shoho.studio'},
  ],
  footer: '©2022-2023 by SHOHO STUDIO',
})

const space = (title, hashes) => ({_type: 'space', _key: key(), title, photos: hashes.map((h) => image(W(h), title))})
const price = (amount, unit, note) => ({_type: 'price', _key: key(), amount, unit, ...(note ? {note} : {})})
const plan = (title, wix, prices) => ({_type: 'plan', _key: key(), title, image: {_type: 'image', asset: ref(wix), alt: title}, prices})
const amen = (title, text) => ({_type: 'amenity', _key: key(), title, text})
docs.push({
  _id: 'spaces', _type: 'spaces',
  title: 'OUR SPACES',
  intro: 'We are here to accommodate all your needs',
  categories: [
    space('Dedicated Desks', ['69ec2c1083a94fc9b00522bea4d95933', 'f166c76b775442d4b2c6ef7804d7276a', '1935c3ce883d482bbe947d4188129663']),
    space('Flexible Desks', ['eed99443890f458e894e609aee7efbf3', 'bd76c16545f2461faa7a929143a60762', '2249c855467d49689fc1a6c5a2a2dfd1', '4028099827904853a5521676ef1fc8cd']),
    space('Meeting Room (Large)', ['9cb6c3902d5144bba5c66f6a7946327b', 'c30e2be5c67b4ed69f20a326bc93b8b1', '378a34b953f240c3ad6061249b6344b4', '9b7e25a9df184e9d88c15509bd5bfd44']),
    space('Meeting Room (Small)', ['5fb4191513194766bbf5727da80e87cd', '24732e9100274ee5b2dd6eb2e680c563']),
  ],
  pricingTitle: 'SPACES & PRICING PLANS',
  plans: [
    plan('DAY PASS', W('bd76c16545f2461faa7a929143a60762'), [price('300 BDT', 'Half-day'), price('500 BDT', 'Full-day'), price('5,000 BDT', '12-days pass')]),
    plan('MONTHLY PASS', W('1935c3ce883d482bbe947d4188129663'), [price('8,000 BDT', 'Month', 'All-Access, Dedicated desk')]),
    plan('MEETING PASS', W('de7492bf915e4ad9b1d6707f2ddbc7b3'), [price('500 BDT', 'Hour', 'For 5-8 people'), price('300 BDT', 'Hour', 'For 2-4 people')]),
    plan('PRIVATE ROOM', W('7a4c6278566d42f480dd0aa6564c1b5d'), [price('15,000 BDT', 'Month')]),
  ],
  showBookButton: true,
  amenitiesTitle: 'AMENITIES',
  amenities: [
    amen('TEA & DRINKING WATER', 'Tea and drinking water are free. Access to refrigerator & microwave. Meal service available for lunch.'),
    amen('OFFICE SUPPLIES', 'Printer for workspaces and TV in the meeting room'),
    amen('HIGH-SPEED INTERNET', 'A must neccessity'),
    amen('AIR CONDITIONING', 'Air conditioned meeting room.'),
    amen('CCTV CAMERA', '24/7 CCTV camera for security'),
    amen('PERSONAL LOCKER', 'Plenty of personal lockers and shelves'),
  ],
})

docs.push({
  _id: 'location', _type: 'location',
  title: 'OUR LOCATION',
  name: 'Shoho Studio Niketon',
  kind: 'Coworking Space',
  address: 'Flat- B4, House No-06, Road No-07, Block-C\nNiketon, Dhaka 1212, Bangladesh',
  phone: '+880 1953-331651',
  email: 'hello@shoho.studio',
  mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2097.101525693751!2d90.41468432201115!3d23.77355074934596!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c70c466e680f%3A0x79db73a45ec97e4d!2sShoho%20Studio!5e0!3m2!1sen!2sbd!4v1666264427628!5m2!1sen!2sbd',
  mapLink: 'https://maps.google.com/?cid=8780739048291008077',
})

docs.push({
  _id: 'booking', _type: 'booking',
  title: 'REQUEST BOOKING',
  intro: 'Place your requirements, we will get back to you.',
  passOptions: ['Day Pass', 'Monthly Pass', 'Meeting Pass (up to 8 people)', 'Meeting Pass (up to 4 people)', 'Private Room'],
  extras: ['Tea or coffee', 'Snacks', 'Lunch', 'Printers', 'TV for presentation', 'White Board', 'Additional Hours'],
  successMessage: 'Thank you! Your request has been sent. We will get back to you soon.',
  sendTo: 'hello@shoho.studio',
  cc: [],
  subject: 'New booking request — Shoho Studio Niketon',
})

const link = (label, url) => ({_type: 'link', _key: key(), label, url})
docs.push({
  _id: 'about', _type: 'about',
  title: 'ABOUT',
  body: [
    block('Shoho Studio', 'normal', ['strong']),
    block('Founded with the vision of fostering creativity and collaboration, Shoho Studio provides dynamic coworking spaces for freelancers, entrepreneurs, and small businesses. Our goal is to build an inspiring community where professionals can work in a flexible and supportive environment. We believe that a well-designed workspace can spark innovation and help individuals thrive.'),
  ],
  foundersTitle: 'Meet the Founders',
  founders: [
    {_type: 'person', _key: key(), name: 'Mazharul Haque', photo: {_type: 'image', asset: ref(W('0bf3903f1f1546cfa31f874e5304fc9f')), alt: 'Mazharul Haque'}, links: [link('Facebook', 'https://www.facebook.com/idesigndream'), link('LinkedIn', 'https://www.linkedin.com/in/mazhararven/')]},
    {_type: 'person', _key: key(), name: 'Maruf Raihan', photo: {_type: 'image', asset: ref(W('1707c3412dba484ab8e4e473fa27d675', 'jpeg')), alt: 'Maruf Raihan'}, links: [link('Facebook', 'https://www.facebook.com/mrf.raihan/'), link('LinkedIn', 'https://www.linkedin.com/in/mrf-raihan/')]},
  ],
})

const P = JSON.parse(fs.readFileSync(new URL('./posts.json', import.meta.url), 'utf8'))
for (const p of P) {
  docs.push({
    _id: 'post-' + p.slug, _type: 'post',
    title: p.title, slug: {_type: 'slug', current: p.slug}, date: p.date, author: p.author, excerpt: p.excerpt,
    cover: {_type: 'image', asset: ref(p.cover)},
    body: p.body.map(([t, x]) => (t === 'img' ? {_type: 'image', _key: key(), asset: ref(x)} : block(x, t))),
  })
}
fs.writeFileSync(new URL('./seed.json', import.meta.url), JSON.stringify(docs, null, 1))
console.log('wrote', docs.length, 'documents')
