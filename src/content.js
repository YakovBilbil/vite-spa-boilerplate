// All copy for the landing page lives here — edit freely.

export const studio = {
  name: 'Atelier Noa',
  tagline: 'Architecture & Interior Design',
  email: 'hello@ateliernoa.studio',
  phone: '+972 3 555 0142',
  address: '12 Rothschild Blvd, Tel Aviv',
}

export const nav = [
  { label: 'Architecture', href: '#architecture' },
  { label: 'Interiors', href: '#interiors' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Process', href: '#process' },
  { label: 'Studio', href: '#studio' },
  { label: 'Contact', href: '#contact' },
]

export const banner = {
  eyebrow: 'Booking until 31.12',
  title: ['Spring 2027', 'Design Consultations'],
  text: ['Reserve an on-site consultation and receive a', 'complimentary concept sketch of your space.*'],
  cta: { label: 'Book now', action: 'contact' },
  prompt: '~/atelier-noa $ design',
  typed: ['homes', 'interiors', 'workplaces', 'courtyards', 'light'],
}

// Code-comment labels shown above section headings, keyed by section id.
export const kickers = {
  architecture: '// 01 · architecture',
  interiors: '// 02 · interiors',
  projects: '// 03 · selected_work',
  process: '// 04 · process()',
  studio: '// 05 · contact',
}

export const heroes = [
  {
    id: 'architecture',
    title: 'Architecture',
    text: 'Homes shaped around the way you live.',
    art: 'house',
    primary: { label: 'Learn more', href: '#services' },
    secondary: { label: 'View projects', href: '#projects' },
  },
  {
    id: 'interiors',
    title: 'Interior Design',
    text: 'Calm rooms. Honest materials. Lasting light.',
    art: 'living',
    primary: { label: 'Learn more', href: '#services' },
    secondary: { label: 'Book', action: 'contact' },
    tone: 'warm',
  },
]

export const tiles = [
  {
    title: 'Renovation',
    text: ['Give a beloved building', 'a second life.'],
    art: 'blueprint',
    tone: 'clay',
    primary: { label: 'Explore', href: '#projects' },
  },
  {
    title: 'Commercial',
    text: ['Offices, boutiques and restaurants', 'that people remember.'],
    art: 'tower',
    tone: 'dark',
    primary: { label: 'Learn more', href: '#projects' },
    secondary: { label: 'Enquire', action: 'contact' },
  },
  {
    title: 'Furniture & Styling',
    text: ['Bespoke pieces, sourced and', 'made for your rooms.'],
    art: 'chair',
    primary: { label: 'Learn more', href: '#process' },
    secondary: { label: 'Enquire', action: 'contact' },
  },
  {
    title: '3D Visualisation',
    text: ['Walk through your home', 'before the first brick is laid.'],
    art: 'cube',
    primary: { label: 'Learn more', href: '#process' },
    secondary: { label: 'See a demo', action: 'contact' },
  },
  {
    title: 'Sustainable Design',
    text: ['Passive cooling, natural light,', 'and materials that age well.¹'],
    art: 'leaf',
    primary: { label: 'Learn more', href: '#process' },
  },
  {
    title: 'Consultation',
    text: ['One afternoon with us can', 'change the whole brief.'],
    art: 'sketch',
    primary: { label: 'Learn more', href: '#process' },
    secondary: { label: 'Book', action: 'contact' },
  },
]

export const projects = {
  heading: 'Selected work.',
  slides: [
    { name: 'Villa Carmel', place: 'Haifa · Private residence · 2026', art: 'villa', palette: ['#c9b79c', '#8a7358'] },
    { name: 'The Linen Loft', place: 'Tel Aviv · Interior · 2025', art: 'loft', palette: ['#d9d2c5', '#9c8f7a'] },
    { name: 'Olive Court', place: 'Jerusalem · Courtyard house · 2025', art: 'court', palette: ['#a7b59a', '#5f6e55'] },
    { name: 'Harbour Studio', place: 'Jaffa · Workplace · 2024', art: 'harbour', palette: ['#9fb4c2', '#4c6475'] },
    { name: 'Dune House', place: 'Caesarea · Private residence · 2024', art: 'dune', palette: ['#e0c9a6', '#b08a57'] },
  ],
}

export const cards = [
  { id: 'process', label: 'Process', title: 'Four steps, one vision', text: 'Listen · Sketch · Develop · Build', cta: 'How we work' },
  { id: 'studio', label: 'Studio', title: '15 years. 120+ spaces.', text: 'A small team with a careful hand.', cta: 'Meet the team' },
  { id: 'press', label: 'Press', title: 'Featured in Habitat & Form', text: '“Light treated as a building material.”', cta: 'Read more' },
]

export const process = [
  { step: '01', title: 'Listen', text: 'We visit, measure and learn how you use your space day to day.' },
  { step: '02', title: 'Sketch', text: 'Hand sketches and mood boards set the direction before any detail.' },
  { step: '03', title: 'Develop', text: 'Plans, 3D models, materials and budgets — refined together.' },
  { step: '04', title: 'Build', text: 'We stay on site with your contractors until the last light is hung.' },
]

export const footnotes = [
  '* Offer valid for consultations booked before 31 December 2026 within 60 km of Tel Aviv. One concept sketch per household. Subject to availability.',
  '1. Energy savings vary by site, orientation and use. Estimates are based on completed projects from 2022–2026.',
  'Renderings and illustrations on this page are for presentation only. Final designs depend on site conditions and local planning approval.',
]

export const footer = [
  { title: 'Services', links: ['Architecture', 'Interior Design', 'Renovation', 'Commercial', 'Furniture & Styling', '3D Visualisation'] },
  { title: 'Projects', links: ['Residential', 'Workplace', 'Hospitality', 'Retail', 'Archive'] },
  { title: 'Studio', links: ['About', 'Team', 'Careers', 'Press', 'Journal'] },
  { title: 'Work with us', links: ['Book a consultation', 'Fees & packages', 'FAQ', 'For developers'] },
  { title: 'Connect', links: ['Instagram', 'Pinterest', 'LinkedIn', 'Newsletter'] },
]
