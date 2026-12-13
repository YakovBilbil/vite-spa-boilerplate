// All copy for the landing page lives here — edit freely.
// `content.he` and `content.en` share the same shape; Hebrew is the default language.
// Voice: Avraham speaks in the first person singular ("I"), never "we".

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

const navHrefs = ['#architecture', '#interiors', '#services', '#projects', '#process', '#studio']
const withHrefs = (labels) => labels.map((label, i) => ({ label, href: navHrefs[i] }))

const he = {
  dir: 'rtl',
  meta: {
    title: 'אברהם בילביל — אדריכלות ועיצוב פנים',
    description: 'אברהם בילביל, אדריכל ומעצב פנים. בתים ומרחבי עבודה שקטים, מוארים ומדויקים, מהסקיצה הראשונה ועד הפרט האחרון.',
  },
  studio: {
    ...contact,
    name: 'אברהם בילביל',
    tagline: 'אדריכל ומעצב פנים',
    address: 'שדרות רוטשילד 12, תל אביב',
  },
  // Label of the language switch: it names the language it switches *to*.
  switchTo: { lang: 'en', label: 'English', aria: 'Switch to English' },
  ui: {
    notice: 'מקבל פרויקטים חדשים של מגורים ומסחר.',
    noticeCta: 'לתיאום פגישה',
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
    processTitle: 'איך אני עובד',
    studioTitle: ['כל בית טוב', 'מתחיל בשיחה.'],
    studioCta: 'לתיאום פגישה',
    footerMore: (address, phone) => `דרכים נוספות ליצירת קשר: ביקור במשרד, ${address}, או שיחת טלפון ל־${phone}.`,
    rights: 'כל הזכויות שמורות.',
    legal: ['פרטיות', 'תנאי שימוש', 'מפת האתר'],
    region: 'ישראל (עברית)',
  },
  form: {
    title: 'תיאום פגישה',
    lead: 'כמה מילים על המרחב ועל הפרויקט יעזרו לי להתכונן. אחזור אליך תוך שני ימי עבודה.',
    name: 'שם',
    email: 'אימייל',
    type: 'סוג הפרויקט',
    types: ['אדריכלות — בנייה חדשה', 'שיפוץ', 'עיצוב פנים', 'חלל מסחרי', 'עוד לא בטוח/ה'],
    message: 'הודעה',
    placeholder: 'מיקום, גודל, לוח זמנים…',
    submit: 'שליחה',
    done: 'תודה! אחזור אליך בקרוב.',
    close: 'סגירה',
  },
  nav: withHrefs(['אדריכלות', 'עיצוב פנים', 'שירותים', 'פרויקטים', 'תהליך', 'צור קשר']),
  banner: {
    eyebrow: 'אדריכל ומעצב פנים',
    title: ['אדריכלות ועיצוב פנים', 'שמתחילים בקו של עיפרון.'],
    text: ['אני מתכנן בתים ומרחבים שקטים, מוארים ומדויקים,', 'מהסקיצה הראשונה ועד הפרט האחרון.'],
    cta: { label: 'לתיאום פגישה', action: 'contact' },
    secondary: { label: 'לפרויקטים', href: '#projects' },
  },
  // Drawing-sheet style labels shown above section headings, keyed by section id.
  kickers: {
    architecture: '01 · אדריכלות',
    interiors: '02 · עיצוב פנים',
    projects: '03 · עבודות נבחרות',
    process: '04 · תהליך',
    studio: '05 · צור קשר',
  },
  heroes: [
    {
      id: 'architecture',
      title: 'אדריכלות',
      text: 'בתים שמתוכננים סביב אורח החיים של מי שגר בהם.',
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
      secondary: { label: 'לתיאום פגישה', action: 'contact' },
      tone: 'warm',
    },
  ],
  tiles: [
    {
      title: 'שיפוץ',
      text: ['חיים חדשים', 'לבניין אהוב.'],
      art: 'blueprint',
      tone: 'clay',
      primary: { label: 'לפרויקטים', href: '#projects' },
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
      text: ['פריטים בהתאמה אישית,', 'שנבחרים ונבנים לכל חדר.'],
      art: 'chair',
      primary: { label: 'למידע נוסף', href: '#process' },
      secondary: { label: 'פנייה', action: 'contact' },
    },
    {
      title: 'הדמיות תלת־ממד',
      text: ['סיור בבית החדש', 'עוד לפני שהונחה הלבנה הראשונה.'],
      art: 'cube',
      primary: { label: 'למידע נוסף', href: '#process' },
      secondary: { label: 'פנייה', action: 'contact' },
    },
    {
      title: 'תכנון בר־קיימא',
      text: ['קירור פסיבי, אור טבעי', 'וחומרים שמזדקנים יפה.¹'],
      art: 'leaf',
      primary: { label: 'למידע נוסף', href: '#process' },
    },
    {
      title: 'ייעוץ',
      text: ['פגישה אחת', 'יכולה לשנות את כל התוכנית.'],
      art: 'sketch',
      primary: { label: 'למידע נוסף', href: '#process' },
      secondary: { label: 'לתיאום פגישה', action: 'contact' },
    },
  ],
  projects: {
    heading: 'עבודות נבחרות',
    slides: withArt([
      { name: 'וילה כרמל', place: 'חיפה · בית פרטי' },
      { name: 'לופט הפשתן', place: 'תל אביב · עיצוב פנים' },
      { name: 'חצר הזית', place: 'ירושלים · בית חצר' },
      { name: 'סטודיו הנמל', place: 'יפו · מרחב עבודה' },
      { name: 'בית הדיונה', place: 'קיסריה · בית פרטי' },
    ]),
  },
  cards: [
    { id: 'process', label: 'תהליך', title: 'ארבעה שלבים, חזון אחד', text: 'הקשבה · סקיצה · פיתוח · ביצוע', cta: 'איך אני עובד' },
    { id: 'studio', label: 'אודות', title: '15 שנה. יותר מ־120 מרחבים.', text: 'יחס אישי ויד זהירה בכל פרויקט.', cta: 'קצת עליי' },
    { id: 'press', label: 'עיתונות', title: 'כתבה ב־Habitat & Form', text: '"אור שמשמש כחומר בנייה."', cta: 'לקריאה' },
  ],
  process: [
    { step: '1', title: 'הקשבה', text: 'אני מגיע לשטח, מודד ולומד איך המרחב משמש ביום־יום.' },
    { step: '2', title: 'סקיצה', text: 'סקיצות יד ולוחות השראה קובעים את הכיוון לפני כל פרט.' },
    { step: '3', title: 'פיתוח', text: 'תוכניות, מודלים בתלת־ממד, חומרים ותקציב, שמלוטשים יחד.' },
    { step: '4', title: 'ביצוע', text: 'אני מלווה את העבודה באתר לצד הקבלנים, עד שגוף התאורה האחרון נתלה.' },
  ],
  footnotes: [
    '1. החיסכון באנרגיה משתנה לפי המגרש, הכיוון והשימוש. ההערכות מבוססות על פרויקטים שהושלמו.',
    'ההדמיות והאיורים בעמוד זה נועדו להמחשה בלבד. התכנון הסופי תלוי בתנאי המגרש ובאישורי התכנון המקומיים.',
  ],
  footer: [
    { title: 'שירותים', links: ['אדריכלות', 'עיצוב פנים', 'שיפוץ', 'מסחרי', 'ריהוט וסטיילינג', 'הדמיות תלת־ממד'] },
    { title: 'פרויקטים', links: ['מגורים', 'מרחבי עבודה', 'אירוח', 'קמעונאות', 'ארכיון'] },
    { title: 'אודות', links: ['קצת עליי', 'עיתונות', 'בלוג'] },
    { title: 'עבודה משותפת', links: ['תיאום פגישה', 'מחירים וחבילות', 'שאלות נפוצות', 'ליזמים'] },
    { title: 'ברשתות', links: ['Instagram', 'Pinterest', 'LinkedIn', 'ניוזלטר'] },
  ],
}

const en = {
  dir: 'ltr',
  meta: {
    title: 'Avraham Bilbil — Architecture & Interior Design',
    description: 'Avraham Bilbil, architect and interior designer. Calm, light-filled, precise homes and workplaces, from the first sketch to the last detail.',
  },
  studio: {
    ...contact,
    name: 'Avraham Bilbil',
    tagline: 'Architect & Interior Designer',
    address: '12 Rothschild Blvd, Tel Aviv',
  },
  switchTo: { lang: 'he', label: 'עברית', aria: 'מעבר לעברית' },
  ui: {
    notice: 'Now accepting new residential and commercial projects.',
    noticeCta: 'Book a meeting',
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
    processTitle: 'How I work',
    studioTitle: ['Every good house', 'starts with a conversation.'],
    studioCta: 'Book a meeting',
    footerMore: (address, phone) => `More ways to reach me: visit the office at ${address} or call ${phone}.`,
    rights: 'All rights reserved.',
    legal: ['Privacy', 'Terms', 'Sitemap'],
    region: 'Israel (English)',
  },
  form: {
    title: 'Book a meeting',
    lead: 'A few words about the space and the project help me prepare. I reply within two working days.',
    name: 'Name',
    email: 'Email',
    type: 'Project type',
    types: ['Architecture — new build', 'Renovation', 'Interior design', 'Commercial space', 'Not sure yet'],
    message: 'Message',
    placeholder: 'Location, size, timeline…',
    submit: 'Send',
    done: 'Thank you — I’ll be in touch soon.',
    close: 'Close',
  },
  nav: withHrefs(['Architecture', 'Interiors', 'Services', 'Projects', 'Process', 'Contact']),
  banner: {
    eyebrow: 'Architect & Interior Designer',
    title: ['Architecture and interiors', 'that begin with a pencil line.'],
    text: ['I design calm, light-filled and precise homes and spaces,', 'from the first sketch to the last detail.'],
    cta: { label: 'Book a meeting', action: 'contact' },
    secondary: { label: 'View projects', href: '#projects' },
  },
  kickers: {
    architecture: '01 · Architecture',
    interiors: '02 · Interiors',
    projects: '03 · Selected work',
    process: '04 · Process',
    studio: '05 · Contact',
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
      secondary: { label: 'Book a meeting', action: 'contact' },
      tone: 'warm',
    },
  ],
  tiles: [
    {
      title: 'Renovation',
      text: ['Give a beloved building', 'a second life.'],
      art: 'blueprint',
      tone: 'clay',
      primary: { label: 'View projects', href: '#projects' },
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
      secondary: { label: 'Enquire', action: 'contact' },
    },
    {
      title: 'Sustainable Design',
      text: ['Passive cooling, natural light,', 'and materials that age well.¹'],
      art: 'leaf',
      primary: { label: 'Learn more', href: '#process' },
    },
    {
      title: 'Consultation',
      text: ['One meeting can', 'change the whole brief.'],
      art: 'sketch',
      primary: { label: 'Learn more', href: '#process' },
      secondary: { label: 'Book a meeting', action: 'contact' },
    },
  ],
  projects: {
    heading: 'Selected work',
    slides: withArt([
      { name: 'Villa Carmel', place: 'Haifa · Private residence' },
      { name: 'The Linen Loft', place: 'Tel Aviv · Interior' },
      { name: 'Olive Court', place: 'Jerusalem · Courtyard house' },
      { name: 'Harbour Studio', place: 'Jaffa · Workplace' },
      { name: 'Dune House', place: 'Caesarea · Private residence' },
    ]),
  },
  cards: [
    { id: 'process', label: 'Process', title: 'Four steps, one vision', text: 'Listen · Sketch · Develop · Build', cta: 'How I work' },
    { id: 'studio', label: 'About', title: '15 years. 120+ spaces.', text: 'Personal attention and a careful hand on every project.', cta: 'About me' },
    { id: 'press', label: 'Press', title: 'Featured in Habitat & Form', text: '“Light treated as a building material.”', cta: 'Read more' },
  ],
  process: [
    { step: '1', title: 'Listen', text: 'I visit, measure and learn how the space is used day to day.' },
    { step: '2', title: 'Sketch', text: 'Hand sketches and mood boards set the direction before any detail.' },
    { step: '3', title: 'Develop', text: 'Plans, 3D models, materials and budgets, refined together.' },
    { step: '4', title: 'Build', text: 'I stay on site with the contractors until the last light is hung.' },
  ],
  footnotes: [
    '1. Energy savings vary by site, orientation and use. Estimates are based on completed projects.',
    'Renderings and illustrations on this page are for presentation only. Final designs depend on site conditions and local planning approval.',
  ],
  footer: [
    { title: 'Services', links: ['Architecture', 'Interior Design', 'Renovation', 'Commercial', 'Furniture & Styling', '3D Visualisation'] },
    { title: 'Projects', links: ['Residential', 'Workplace', 'Hospitality', 'Retail', 'Archive'] },
    { title: 'About', links: ['About me', 'Press', 'Journal'] },
    { title: 'Work together', links: ['Book a meeting', 'Fees & packages', 'FAQ', 'For developers'] },
    { title: 'Follow', links: ['Instagram', 'Pinterest', 'LinkedIn', 'Newsletter'] },
  ],
}

export const content = { he, en }
