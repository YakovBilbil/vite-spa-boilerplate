// All copy for the landing page lives here — edit freely.
// `content.he` and `content.en` share the same shape; Hebrew is the default language.

export const defaultLang = 'he'

// Contact details shared by both languages. PLACEHOLDERS — replace with the real ones.
const contact = {
  email: 'hello@ateliernoa.studio',
  phone: '+972 3 555 0142',
}

// Shared project artwork and colours, in slide order.
const slideArt = [
  { art: 'villa', palette: ['#c9b79c', '#8a7358'] },
  { art: 'loft', palette: ['#d9d2c5', '#9c8f7a'] },
  { art: 'court', palette: ['#a7b59a', '#5f6e55'] },
  { art: 'harbour', palette: ['#9fb4c2', '#4c6475'] },
  { art: 'dune', palette: ['#e0c9a6', '#b08a57'] },
]
const withArt = (slides) => slides.map((s, i) => ({ ...s, ...slideArt[i] }))

const navHrefs = ['#architecture', '#interiors', '#services', '#projects', '#process', '#studio', '#contact']
const withHrefs = (labels) => labels.map((label, i) => ({ label, href: navHrefs[i] }))

const he = {
  dir: 'rtl',
  meta: {
    title: 'אברהם בילביל — אדריכלות ועיצוב פנים',
    description: 'אברהם בילביל, אדריכל ומעצב פנים, יוצר בתים ומרחבי עבודה שקטים ומלאי אור.',
  },
  studio: {
    ...contact,
    name: 'אברהם בילביל',
    tagline: 'אדריכלות ועיצוב פנים',
    address: 'שדרות רוטשילד 12, תל אביב',
  },
  // Label of the language switch: it names the language it switches *to*.
  switchTo: { lang: 'en', label: 'English', aria: 'Switch to English' },
  ui: {
    notice: 'מקבלים עכשיו פרויקטים חדשים למגורים ולמסחר לשנת 2027.',
    noticeCta: 'התחלת פרויקט',
    noticeLabel: 'הודעה',
    dismiss: 'סגירת ההודעה',
    mainNav: 'ניווט ראשי',
    menu: 'תפריט',
    home: 'דף הבית',
    services: 'שירותים',
    gallery: 'פרויקטים נבחרים',
    slideOf: (i, n) => `${i} מתוך ${n}`,
    show: (name) => `הצגת ${name}`,
    pause: 'השהיה',
    play: 'הפעלה',
    promptLabel: (words) => `אנחנו מתכננים ${words.join(', ')}.`,
    processTitle: 'איך אנחנו עובדים.',
    studioTitle: ['בואו נתכנן משהו', 'שנשאר לאורך שנים.'],
    studioCta: 'קביעת פגישת ייעוץ',
    footerMore: (address, phone) => `דרכים נוספות ליצירת קשר: ביקור במשרד, ${address}, או שיחת טלפון ל־${phone}.`,
    rights: 'כל הזכויות שמורות.',
    legal: ['פרטיות', 'תנאי שימוש', 'מפת האתר'],
    region: 'ישראל (עברית)',
  },
  form: {
    title: 'קביעת פגישת ייעוץ',
    lead: 'ספרו לנו קצת על המרחב שלכם. נחזור אליכם תוך שני ימי עבודה.',
    name: 'שם',
    email: 'אימייל',
    type: 'סוג הפרויקט',
    types: ['אדריכלות — בנייה חדשה', 'שיפוץ', 'עיצוב פנים', 'חלל מסחרי', 'עוד לא בטוח/ה'],
    message: 'הודעה',
    placeholder: 'מיקום, גודל, לוח זמנים…',
    submit: 'שליחת הבקשה',
    done: 'תודה! ניצור קשר בקרוב.',
    close: 'סגירה',
  },
  nav: withHrefs(['אדריכלות', 'עיצוב פנים', 'שירותים', 'פרויקטים', 'תהליך', 'הסטודיו', 'צור קשר']),
  banner: {
    eyebrow: 'ההרשמה עד 31.12',
    title: ['אביב 2027', 'פגישות ייעוץ ותכנון'],
    text: ['קבעו פגישת ייעוץ בשטח וקבלו', 'סקיצה רעיונית של המרחב שלכם, במתנה.*'],
    cta: { label: 'לקביעת פגישה', action: 'contact' },
    prompt: '$ מתכננים',
    typed: ['בתים', 'דירות', 'משרדים', 'חצרות', 'אור'],
  },
  // Code-comment labels shown above section headings, keyed by section id.
  kickers: {
    architecture: '// 01 · אדריכלות',
    interiors: '// 02 · עיצוב_פנים',
    projects: '// 03 · עבודות_נבחרות',
    process: '// 04 · תהליך()',
    studio: '// 05 · צור_קשר',
  },
  heroes: [
    {
      id: 'architecture',
      title: 'אדריכלות',
      text: 'בתים שמתוכננים סביב הדרך שבה אתם חיים.',
      art: 'house',
      primary: { label: 'למידע נוסף', href: '#services' },
      secondary: { label: 'לפרויקטים', href: '#projects' },
    },
    {
      id: 'interiors',
      title: 'עיצוב פנים',
      text: 'חדרים שקטים. חומרים כנים. אור שנשאר.',
      art: 'living',
      primary: { label: 'למידע נוסף', href: '#services' },
      secondary: { label: 'קביעת פגישה', action: 'contact' },
      tone: 'warm',
    },
  ],
  tiles: [
    {
      title: 'שיפוץ',
      text: ['חיים חדשים', 'לבניין אהוב.'],
      art: 'blueprint',
      tone: 'clay',
      primary: { label: 'גלו עוד', href: '#projects' },
    },
    {
      title: 'מסחרי',
      text: ['משרדים, חנויות ומסעדות', 'שנשארים בזיכרון.'],
      art: 'tower',
      tone: 'dark',
      primary: { label: 'למידע נוסף', href: '#projects' },
      secondary: { label: 'פנייה', action: 'contact' },
    },
    {
      title: 'ריהוט וסטיילינג',
      text: ['פריטים בהתאמה אישית, שנבחרו', 'ונבנו בשביל החדרים שלכם.'],
      art: 'chair',
      primary: { label: 'למידע נוסף', href: '#process' },
      secondary: { label: 'פנייה', action: 'contact' },
    },
    {
      title: 'הדמיות תלת־ממד',
      text: ['הסתובבו בבית החדש שלכם', 'עוד לפני שהונחה הלבנה הראשונה.'],
      art: 'cube',
      primary: { label: 'למידע נוסף', href: '#process' },
      secondary: { label: 'לצפייה בהדגמה', action: 'contact' },
    },
    {
      title: 'תכנון בר־קיימא',
      text: ['קירור פסיבי, אור טבעי', 'וחומרים שמזדקנים יפה.¹'],
      art: 'leaf',
      primary: { label: 'למידע נוסף', href: '#process' },
    },
    {
      title: 'ייעוץ',
      text: ['אחר צהריים אחד איתנו', 'יכול לשנות את כל התוכנית.'],
      art: 'sketch',
      primary: { label: 'למידע נוסף', href: '#process' },
      secondary: { label: 'קביעת פגישה', action: 'contact' },
    },
  ],
  projects: {
    heading: 'עבודות נבחרות.',
    slides: withArt([
      { name: 'וילה כרמל', place: 'חיפה · בית פרטי · 2026' },
      { name: 'לופט הפשתן', place: 'תל אביב · עיצוב פנים · 2025' },
      { name: 'חצר הזית', place: 'ירושלים · בית חצר · 2025' },
      { name: 'סטודיו הנמל', place: 'יפו · מרחב עבודה · 2024' },
      { name: 'בית הדיונה', place: 'קיסריה · בית פרטי · 2024' },
    ]),
  },
  cards: [
    { id: 'process', label: 'תהליך', title: 'ארבעה שלבים, חזון אחד', text: 'הקשבה · סקיצה · פיתוח · ביצוע', cta: 'איך אנחנו עובדים' },
    { id: 'studio', label: 'הסטודיו', title: '15 שנה. יותר מ־120 מרחבים.', text: 'צוות קטן ויד זהירה.', cta: 'הכירו את הצוות' },
    { id: 'press', label: 'עיתונות', title: 'כתבה ב־Habitat & Form', text: '"אור שמשמש כחומר בנייה."', cta: 'לקריאה' },
  ],
  process: [
    { step: '01', title: 'הקשבה', text: 'מגיעים אליכם, מודדים ולומדים איך אתם משתמשים במרחב ביום־יום.' },
    { step: '02', title: 'סקיצה', text: 'סקיצות יד ולוחות השראה קובעים את הכיוון לפני כל פרט.' },
    { step: '03', title: 'פיתוח', text: 'תוכניות, מודלים בתלת־ממד, חומרים ותקציב, שמלוטשים יחד איתכם.' },
    { step: '04', title: 'ביצוע', text: 'נשארים באתר עם הקבלנים עד שגוף התאורה האחרון נתלה.' },
  ],
  footnotes: [
    '* ההצעה בתוקף לפגישות ייעוץ שנקבעו עד 31 בדצמבר 2026, עד 60 ק״מ מתל אביב. סקיצה רעיונית אחת למשק בית. בכפוף לזמינות.',
    '1. החיסכון באנרגיה משתנה לפי המגרש, הכיוון והשימוש. ההערכות מבוססות על פרויקטים שהושלמו בשנים 2022–2026.',
    'ההדמיות והאיורים בעמוד זה נועדו להמחשה בלבד. התכנון הסופי תלוי בתנאי המגרש ובאישורי התכנון המקומיים.',
  ],
  footer: [
    { title: 'שירותים', links: ['אדריכלות', 'עיצוב פנים', 'שיפוץ', 'מסחרי', 'ריהוט וסטיילינג', 'הדמיות תלת־ממד'] },
    { title: 'פרויקטים', links: ['מגורים', 'מרחבי עבודה', 'אירוח', 'קמעונאות', 'ארכיון'] },
    { title: 'הסטודיו', links: ['אודות', 'צוות', 'דרושים', 'עיתונות', 'בלוג'] },
    { title: 'עבודה איתנו', links: ['קביעת פגישת ייעוץ', 'מחירים וחבילות', 'שאלות נפוצות', 'ליזמים'] },
    { title: 'עקבו אחרינו', links: ['Instagram', 'Pinterest', 'LinkedIn', 'ניוזלטר'] },
  ],
}

const en = {
  dir: 'ltr',
  meta: {
    title: 'Avraham Bilbil — Architecture & Interior Design',
    description: 'Avraham Bilbil is an architect and interior designer creating calm, light-filled homes and workplaces.',
  },
  studio: {
    ...contact,
    name: 'Avraham Bilbil',
    tagline: 'Architecture & Interior Design',
    address: '12 Rothschild Blvd, Tel Aviv',
  },
  switchTo: { lang: 'he', label: 'עברית', aria: 'מעבר לעברית' },
  ui: {
    notice: 'Now accepting new residential and commercial projects for 2027.',
    noticeCta: 'Start a project',
    noticeLabel: 'Notice',
    dismiss: 'Dismiss notice',
    mainNav: 'Main',
    menu: 'Menu',
    home: 'home',
    services: 'Services',
    gallery: 'Selected projects',
    slideOf: (i, n) => `${i} of ${n}`,
    show: (name) => `Show ${name}`,
    pause: 'Pause',
    play: 'Play',
    promptLabel: (words) => `We design ${words.join(', ')}.`,
    processTitle: 'How we work.',
    studioTitle: ['Let’s design something', 'that lasts.'],
    studioCta: 'Book a consultation',
    footerMore: (address, phone) => `More ways to reach us: visit the studio at ${address} or call ${phone}.`,
    rights: 'All rights reserved.',
    legal: ['Privacy', 'Terms', 'Sitemap'],
    region: 'Israel (English)',
  },
  form: {
    title: 'Book a consultation',
    lead: 'Tell us a little about your space. We reply within two working days.',
    name: 'Name',
    email: 'Email',
    type: 'Project type',
    types: ['Architecture — new build', 'Renovation', 'Interior design', 'Commercial space', 'Not sure yet'],
    message: 'Message',
    placeholder: 'Location, size, timeline…',
    submit: 'Send request',
    done: 'Thank you — we’ll be in touch soon.',
    close: 'Close',
  },
  nav: withHrefs(['Architecture', 'Interiors', 'Services', 'Projects', 'Process', 'Studio', 'Contact']),
  banner: {
    eyebrow: 'Booking until 31.12',
    title: ['Spring 2027', 'Design Consultations'],
    text: ['Reserve an on-site consultation and receive a', 'complimentary concept sketch of your space.*'],
    cta: { label: 'Book now', action: 'contact' },
    prompt: '~/bilbil $ design',
    typed: ['homes', 'interiors', 'workplaces', 'courtyards', 'light'],
  },
  kickers: {
    architecture: '// 01 · architecture',
    interiors: '// 02 · interiors',
    projects: '// 03 · selected_work',
    process: '// 04 · process()',
    studio: '// 05 · contact',
  },
  heroes: [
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
  ],
  tiles: [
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
  ],
  projects: {
    heading: 'Selected work.',
    slides: withArt([
      { name: 'Villa Carmel', place: 'Haifa · Private residence · 2026' },
      { name: 'The Linen Loft', place: 'Tel Aviv · Interior · 2025' },
      { name: 'Olive Court', place: 'Jerusalem · Courtyard house · 2025' },
      { name: 'Harbour Studio', place: 'Jaffa · Workplace · 2024' },
      { name: 'Dune House', place: 'Caesarea · Private residence · 2024' },
    ]),
  },
  cards: [
    { id: 'process', label: 'Process', title: 'Four steps, one vision', text: 'Listen · Sketch · Develop · Build', cta: 'How we work' },
    { id: 'studio', label: 'Studio', title: '15 years. 120+ spaces.', text: 'A small team with a careful hand.', cta: 'Meet the team' },
    { id: 'press', label: 'Press', title: 'Featured in Habitat & Form', text: '“Light treated as a building material.”', cta: 'Read more' },
  ],
  process: [
    { step: '01', title: 'Listen', text: 'We visit, measure and learn how you use your space day to day.' },
    { step: '02', title: 'Sketch', text: 'Hand sketches and mood boards set the direction before any detail.' },
    { step: '03', title: 'Develop', text: 'Plans, 3D models, materials and budgets — refined together.' },
    { step: '04', title: 'Build', text: 'We stay on site with your contractors until the last light is hung.' },
  ],
  footnotes: [
    '* Offer valid for consultations booked before 31 December 2026 within 60 km of Tel Aviv. One concept sketch per household. Subject to availability.',
    '1. Energy savings vary by site, orientation and use. Estimates are based on completed projects from 2022–2026.',
    'Renderings and illustrations on this page are for presentation only. Final designs depend on site conditions and local planning approval.',
  ],
  footer: [
    { title: 'Services', links: ['Architecture', 'Interior Design', 'Renovation', 'Commercial', 'Furniture & Styling', '3D Visualisation'] },
    { title: 'Projects', links: ['Residential', 'Workplace', 'Hospitality', 'Retail', 'Archive'] },
    { title: 'Studio', links: ['About', 'Team', 'Careers', 'Press', 'Journal'] },
    { title: 'Work with us', links: ['Book a consultation', 'Fees & packages', 'FAQ', 'For developers'] },
    { title: 'Connect', links: ['Instagram', 'Pinterest', 'LinkedIn', 'Newsletter'] },
  ],
}

export const content = { he, en }
