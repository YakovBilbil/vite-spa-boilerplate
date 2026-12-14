// All copy for the landing page lives here — edit freely.
// `content.he` and `content.en` share the same shape; Hebrew is the default language.
// Voice: Avraham speaks in the first person singular ("I"), never "we".
// Legal: every claim on the site must be true. No invented numbers, awards, press or offers.

export const defaultLang = 'he'

// Contact details shared by both languages, also used in the legal documents.
// PLACEHOLDERS — replace with the real ones before the site goes live.
// The phone number is also used for the WhatsApp link, so it should be a mobile number.
const contact = {
  email: 'hello@ateliernoa.studio',
  phone: '+972 3 555 0142',
}
const address = { he: 'שדרות רוטשילד 12, תל אביב', en: '12 Rothschild Blvd, Tel Aviv' }

// Date the accessibility statement and privacy policy were last reviewed.
const reviewed = { he: '14 בדצמבר 2026', en: '14 December 2026' }

// Shared project artwork and colours, in slide order.
// PLACEHOLDER PROJECTS — replace with Avraham's real work before launch.
const slideArt = [
  { art: 'villa', palette: ['#c9b79c', '#8a7358'] },
  { art: 'loft', palette: ['#d9d2c5', '#9c8f7a'] },
  { art: 'court', palette: ['#a7b59a', '#5f6e55'] },
  { art: 'harbour', palette: ['#9fb4c2', '#4c6475'] },
  { art: 'dune', palette: ['#e0c9a6', '#b08a57'] },
]
const withArt = (slides) => slides.map((s, i) => ({ ...s, ...slideArt[i] }))

const navHrefs = ['#architecture', '#interiors', '#services', '#projects', '#about', '#process', '#studio']
const withHrefs = (labels) => labels.map((label, i) => ({ label, href: navHrefs[i] }))

// Legal documents are shown in a dialog; links refer to them by key as { label, doc }.
// Each section has an optional heading, paragraphs and an optional bullet list.

const he = {
  dir: 'rtl',
  meta: {
    title: 'אברהם בילביל — אדריכלות ועיצוב פנים',
    description: 'אברהם בילביל, אדריכל ומעצב פנים. בתים ומרחבי עבודה שקטים, מוארים ומדויקים, מהרעיון הראשון ועד הפרט האחרון.',
  },
  studio: {
    ...contact,
    name: 'אברהם בילביל',
    tagline: 'אדריכל ומעצב פנים',
    address: address.he,
  },
  // Label of the language switch: it names the language it switches *to*.
  switchTo: { lang: 'en', label: 'English' },
  ui: {
    skip: 'דילוג לתוכן הראשי',
    mainNav: 'ניווט ראשי',
    footerNav: 'קישורים',
    menu: 'תפריט',
    home: 'דף הבית',
    services: 'שירותים',
    gallery: 'פרויקטים נבחרים',
    slideOf: (i, n) => `${i} מתוך ${n}`,
    show: (name) => `הצגת ${name}`,
    pause: 'עצירת הגלילה האוטומטית',
    play: 'הפעלת הגלילה האוטומטית',
    prev: 'הפרויקט הקודם',
    next: 'הפרויקט הבא',
    processTitle: 'איך אני עובד',
    studioTitle: ['כל בית טוב', 'מתחיל בשיחה.'],
    studioLead: 'אפשר לקבוע פגישה דרך הטופס, או לפנות אליי ישירות:',
    studioCta: 'לתיאום פגישה',
    methods: { phone: 'טלפון', whatsapp: 'וואטסאפ', whatsappValue: 'שליחת הודעה', email: 'אימייל', address: 'המשרד' },
    footerMore: (addr, phone) => `דרכים נוספות ליצירת קשר: ביקור במשרד, ${addr}, או שיחת טלפון ל־${phone}.`,
    rights: 'כל הזכויות שמורות.',
    legal: [
      { label: 'הצהרת נגישות', doc: 'accessibility' },
      { label: 'מדיניות פרטיות', doc: 'privacy' },
    ],
    region: 'ישראל (עברית)',
    close: 'סגירה',
    darkMode: 'מצב כהה',
  },
  // The accessibility panel (button at the bottom corner of the page)
  a11y: {
    open: 'התאמות נגישות',
    title: 'התאמות נגישות',
    contrast: 'ניגודיות גבוהה',
    textSize: 'גודל טקסט',
    sizes: ['רגיל', 'גדול', 'גדול מאוד'],
    underline: 'הדגשת קישורים',
    still: 'עצירת אנימציות',
    font: 'גופן קריא',
    reset: 'איפוס ההגדרות',
    statement: 'להצהרת הנגישות',
    note: 'ההגדרות נשמרות בדפדפן הזה בלבד.',
  },
  form: {
    title: 'תיאום פגישה',
    lead: 'כמה מילים על המרחב ועל הפרויקט יעזרו לי להתכונן. אחזור אליך תוך שני ימי עבודה.',
    how: 'שליחת הטופס פותחת את תוכנת הדואר שלך עם הודעה מוכנה. ההודעה נשלחת רק כשלוחצים שם על "שליחה".',
    required: 'שדות המסומנים בכוכבית (*) הם שדות חובה.',
    name: 'שם',
    email: 'אימייל',
    phone: 'טלפון (לא חובה)',
    type: 'סוג הפרויקט',
    types: ['אדריכלות — בנייה חדשה', 'שיפוץ', 'עיצוב פנים', 'חלל מסחרי', 'עוד לא בטוח/ה'],
    message: 'הודעה',
    placeholder: 'מיקום, גודל, לוח זמנים…',
    submit: 'פתיחת ההודעה בדואר',
    privacy: 'הפרטים משמשים רק למענה לפנייה.',
    privacyLink: 'למדיניות הפרטיות',
    subject: (type) => `פנייה מהאתר: ${type}`,
    done: (email, phone) => `תוכנת הדואר אמורה להיפתח עכשיו עם ההודעה. כדי להשלים, יש לשלוח אותה משם. אם היא לא נפתחה, אפשר לכתוב ישירות ל־${email} או להתקשר ל־${phone}.`,
  },
  nav: withHrefs(['אדריכלות', 'עיצוב פנים', 'שירותים', 'פרויקטים', 'אודות', 'תהליך', 'צור קשר']),
  banner: {
    eyebrow: 'אדריכל ומעצב פנים',
    title: ['אדריכלות ועיצוב פנים', 'שמתחילים בהקשבה.'],
    text: ['אני מתכנן בתים ומרחבים שקטים, מוארים ומדויקים,', 'מהרעיון הראשון ועד הפרט האחרון.'],
    cta: { label: 'לתיאום פגישה', action: 'contact' },
    secondary: { label: 'לפרויקטים', href: '#projects' },
  },
  // Drawing-sheet style labels shown above section headings, keyed by section id.
  kickers: {
    architecture: '01 · אדריכלות',
    interiors: '02 · עיצוב פנים',
    services: '03 · שירותים',
    projects: '04 · עבודות נבחרות',
    about: '05 · אודות',
    process: '06 · תהליך',
    studio: '07 · צור קשר',
  },
  heroes: [
    {
      id: 'architecture',
      title: 'אדריכלות',
      text: 'בתים שמתוכננים סביב אורח החיים של מי שגר בהם.',
      art: 'house',
      primary: { label: 'לפרויקטים', href: '#projects' },
    },
    {
      id: 'interiors',
      title: 'עיצוב פנים',
      text: 'חדרים שקטים. חומרים כנים. אור שנשאר.',
      art: 'living',
      primary: { label: 'לתיאום פגישה', action: 'contact' },
      tone: 'warm',
    },
  ],
  services: {
    heading: 'שירותים',
    intro: 'מתכנון בית שלם ועד ייעוץ נקודתי, כל שירות מותאם לפרויקט ולאנשים שמאחוריו.',
    cta: { text: 'קשה לבחור? בפגישה הראשונה נגדיר יחד מה הפרויקט צריך.', label: 'לתיאום פגישה' },
  },
  tiles: [
    {
      title: 'שיפוץ',
      text: ['חיים חדשים', 'לבניין אהוב.'],
      art: 'blueprint',
      tone: 'clay',
    },
    {
      title: 'מסחרי',
      text: ['משרדים, חנויות ומסעדות', 'שנשארים בזיכרון.'],
      art: 'tower',
      tone: 'dark',
    },
    {
      title: 'ריהוט וסטיילינג',
      text: ['פריטים בהתאמה אישית,', 'שנבחרים ונבנים לכל חדר.'],
      art: 'chair',
    },
    {
      title: 'הדמיות תלת־ממד',
      text: ['סיור בבית החדש', 'עוד לפני שהונחה הלבנה הראשונה.'],
      art: 'cube',
    },
    {
      title: 'תכנון בר־קיימא',
      text: ['קירור פסיבי, אור טבעי', 'וחומרים שמזדקנים יפה.'],
      art: 'leaf',
    },
    {
      title: 'ייעוץ',
      text: ['פגישה אחת', 'יכולה לשנות את כל התוכנית.'],
      art: 'sketch',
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
  about: {
    heading: 'אדריכלות שמתחילה באנשים',
    paragraphs: [
      'אני מאמין שבית טוב נבנה סביב מי שגר בו: סביב אור הבוקר, הדרך הביתה והמקום שבו כולם נפגשים בערב.',
      'כל פרויקט מתחיל אצלי בהקשבה, וממשיך בתכנון מדויק עד הפרט האחרון. אני עובד באופן אישי עם כל לקוח, כך שמי שמתכנן הוא גם מי שמלווה את העבודה באתר.',
    ],
    principles: [
      { title: 'אור', text: 'אור טבעי הוא חומר הבנייה הראשון שאני מתכנן איתו.' },
      { title: 'פרופורציה', text: 'מידות נכונות הופכות חדר לנעים, עוד לפני הריהוט.' },
      { title: 'חומר', text: 'חומרים כנים שמזדקנים יפה ודורשים מעט תחזוקה.' },
    ],
  },
  process: [
    { step: '1', title: 'הקשבה', text: 'אני מגיע לשטח, מודד ולומד איך המרחב משמש ביום־יום.' },
    { step: '2', title: 'קונספט', text: 'רעיון תכנוני ראשון ולוחות השראה קובעים את הכיוון לפני כל פרט.' },
    { step: '3', title: 'פיתוח', text: 'תוכניות, מודלים בתלת־ממד, חומרים ותקציב, שמלוטשים יחד.' },
    { step: '4', title: 'ביצוע', text: 'אני מלווה את העבודה באתר לצד הקבלנים, עד שגוף התאורה האחרון נתלה.' },
  ],
  footnotes: [
    'ההדמיות והאיורים בעמוד זה נועדו להמחשה בלבד. התכנון הסופי תלוי בתנאי המגרש ובאישורי התכנון המקומיים.',
  ],
  // Footer links point at real destinations only: a section ({ href }) or a legal document ({ doc }).
  footer: [
    { title: 'שירותים', links: [{ label: 'אדריכלות', href: '#architecture' }, { label: 'עיצוב פנים', href: '#interiors' }, { label: 'כל השירותים', href: '#services' }] },
    { title: 'באתר', links: [{ label: 'פרויקטים', href: '#projects' }, { label: 'אודות', href: '#about' }, { label: 'תהליך העבודה', href: '#process' }, { label: 'צור קשר', href: '#studio' }] },
    { title: 'מידע', links: [{ label: 'הצהרת נגישות', doc: 'accessibility' }, { label: 'מדיניות פרטיות', doc: 'privacy' }] },
  ],
  docs: {
    accessibility: {
      title: 'הצהרת נגישות',
      updated: `תאריך עדכון ההצהרה: ${reviewed.he}`,
      sections: [
        {
          paragraphs: [
            'חשוב לי שכל אחד ואחת יוכלו להשתמש באתר בקלות ובנוחות, כולל אנשים עם מוגבלות.',
            'האתר הונגש בהתאם לתקנות שוויון זכויות לאנשים עם מוגבלות (התאמות נגישות לשירות), התשע״ג–2013, ולתקן הישראלי ת״י 5568, המבוסס על הנחיות WCAG, ברמת נגישות AA. האתר נבדק מול הנחיות WCAG 2.1 ברמה AA.',
          ],
        },
        {
          heading: 'מה נעשה באתר',
          list: [
            'ניווט מלא באמצעות המקלדת, עם סימון ברור של הרכיב הפעיל וקישור "דילוג לתוכן הראשי" בראש העמוד.',
            'מבנה כותרות ואזורים תקני, שמאפשר התמצאות בעזרת קוראי מסך.',
            'ניגודיות צבעים בין טקסט לרקע בהתאם לדרישות התקן.',
            'התאמה לכל גודל מסך ותמיכה בהגדלת טקסט עד 200% בלי לאבד תוכן.',
            'תפריט "התאמות נגישות" (הכפתור בפינת המסך) מאפשר להפעיל ניגודיות גבוהה, להגדיל את הטקסט בשתי דרגות, להדגיש קישורים, לעצור את כל האנימציות ולעבור לגופן קריא יותר. ההגדרות נשמרות בדפדפן.',
            'האתר מותאם גם לערכות הניגודיות של Windows (מצב ניגודיות גבוהה).',
            'מצב כהה, שאפשר להפעיל בכפתור הירח בראש העמוד, עומד אף הוא בדרישות הניגודיות. הבחירה נשמרת בדפדפן.',
            'כיבוד הגדרת "הפחתת תנועה" של מערכת ההפעלה. את גלגלת הפרויקטים אפשר לעצור בכפתור ייעודי, והיא נעצרת גם כשמצביעים עליה או מנווטים אליה במקלדת. בין הפרויקטים אפשר לעבור בכפתורי "הקודם" ו"הבא" או בהחלקה.',
            'הקישור לאזור שבו נמצאים כרגע מסומן בתפריט הראשי, גם לקוראי מסך.',
            'טופס יצירת קשר עם תווית לכל שדה, סימון שדות חובה והודעות שמוקראות לקוראי מסך.',
            'האיורים באתר הם קישוטיים ומוסתרים מקוראי מסך. כל המידע מופיע גם בטקסט.',
            'האתר זמין בעברית ובאנגלית, ושפת העמוד מוגדרת כך שקוראי מסך יקריאו אותו נכון.',
          ],
        },
        {
          heading: 'מגבלות ידועות',
          paragraphs: ['למרות המאמצים, ייתכן שחלק מהתכנים עדיין אינו נגיש במלואו. אם נתקלת בקושי, אשמח לשמוע ולתקן.'],
        },
        {
          heading: 'הסדרי נגישות במשרד',
          // PLACEHOLDER — describe the office's physical accessibility before launch.
          paragraphs: ['[להשלמה: פרטים על נגישות המשרד, למשל חניית נכים, כניסה ללא מדרגות, מעלית ושירותים נגישים. אם המשרד אינו נגיש, יש לציין זאת ואת החלופה, למשל פגישה בבית הלקוח.]'],
        },
        {
          heading: 'פניות בנושא נגישות',
          paragraphs: [
            'איש הקשר לנושא נגישות: אברהם בילביל.',
            `טלפון: <a href="tel:${contact.phone.replace(/\s/g, '')}" dir="ltr">${contact.phone}</a>`,
            `דואר אלקטרוני: <a href="mailto:${contact.email}" dir="ltr">${contact.email}</a>`,
            `כתובת: ${address.he}`,
            'כדי שאוכל לטפל בפנייה, כדאי לציין מה הייתה הבעיה, באיזה חלק של האתר נתקלת בה, ובאיזה דפדפן או טכנולוגיה מסייעת השתמשת.',
          ],
        },
      ],
    },
    privacy: {
      title: 'מדיניות פרטיות',
      updated: `עודכן לאחרונה: ${reviewed.he}`,
      sections: [
        {
          paragraphs: [`האתר מופעל על ידי אברהם בילביל, ${address.he}. מדיניות זו מסבירה איזה מידע נאסף בעת השימוש באתר ומה נעשה בו, בהתאם לחוק הגנת הפרטיות, התשמ״א–1981.`],
        },
        {
          heading: 'מידע שנאסף באתר',
          paragraphs: [
            'האתר אינו משתמש בעוגיות (cookies), בכלים לניתוח תנועה או בפרסום, ואינו שומר מידע אישי בשרת.',
            'בחירת השפה (עברית או אנגלית), מצב התצוגה (בהיר או כהה) והגדרות הנגישות נשמרים בדפדפן שלך בלבד, ואפשר למחוק אותם דרך הגדרות הדפדפן.',
            'הגופנים והאיורים נטענים מהאתר עצמו, ללא פנייה לשירותים של צד שלישי. כמו בכל אתר, ספק האחסון עשוי לרשום נתונים טכניים בסיסיים, כמו כתובת IP ושעת הגישה, לצורכי אבטחה ותפעול.',
          ],
        },
        {
          heading: 'פניות אליי',
          paragraphs: [
            'טופס יצירת הקשר אינו שולח מידע דרך האתר. הוא פותח את תוכנת הדואר שלך עם הודעה מוכנה, וההודעה נשלחת ממנה.',
            'הפרטים שנמסרים לי בדואר, בטלפון או בפגישה, כמו שם, פרטי קשר ופרטים על הפרויקט, משמשים רק כדי לענות לפנייה, לתאם פגישה ולתת את השירות המבוקש. אין חובה חוקית למסור אותם, אבל בלעדיהם לא אוכל לחזור אליך.',
            'אם בחרת לפנות בוואטסאפ, ההודעה עוברת דרך שירות WhatsApp של חברת Meta, בכפוף למדיניות הפרטיות שלה.',
            'המידע אינו נמכר ואינו מועבר לאחרים, אלא אם הדבר נדרש לצורך הפרויקט ובהסכמתך (למשל לקבלן או ליועץ), או על פי דין. הוא נשמר כל עוד הוא נחוץ לטיפול בפנייה ובפרויקט, או כנדרש על פי דין.',
          ],
        },
        {
          heading: 'הזכויות שלך',
          paragraphs: [`לפי חוק הגנת הפרטיות, אפשר לבקש לעיין במידע שנשמר עליך, ולבקש לתקן או למחוק מידע שאינו נכון, שלם, ברור או מעודכן. לפניות: <a href="mailto:${contact.email}" dir="ltr">${contact.email}</a>.`],
        },
        {
          heading: 'שינויים במדיניות',
          paragraphs: ['אם המדיניות תשתנה, הגרסה המעודכנת תפורסם כאן, עם תאריך העדכון.'],
        },
      ],
    },
  },
}

const en = {
  dir: 'ltr',
  meta: {
    title: 'Avraham Bilbil — Architecture & Interior Design',
    description: 'Avraham Bilbil, architect and interior designer. Calm, light-filled, precise homes and workplaces, from the first idea to the last detail.',
  },
  studio: {
    ...contact,
    name: 'Avraham Bilbil',
    tagline: 'Architect & Interior Designer',
    address: address.en,
  },
  switchTo: { lang: 'he', label: 'עברית' },
  ui: {
    skip: 'Skip to main content',
    mainNav: 'Main',
    footerNav: 'Links',
    menu: 'Menu',
    home: 'home',
    services: 'Services',
    gallery: 'Selected projects',
    slideOf: (i, n) => `${i} of ${n}`,
    show: (name) => `Show ${name}`,
    pause: 'Stop automatic scrolling',
    play: 'Start automatic scrolling',
    prev: 'Previous project',
    next: 'Next project',
    processTitle: 'How I work',
    studioTitle: ['Every good house', 'starts with a conversation.'],
    studioLead: 'Book a meeting through the form, or get in touch directly:',
    studioCta: 'Book a meeting',
    methods: { phone: 'Phone', whatsapp: 'WhatsApp', whatsappValue: 'Send a message', email: 'Email', address: 'Office' },
    footerMore: (addr, phone) => `More ways to reach me: visit the office at ${addr} or call ${phone}.`,
    rights: 'All rights reserved.',
    legal: [
      { label: 'Accessibility statement', doc: 'accessibility' },
      { label: 'Privacy policy', doc: 'privacy' },
    ],
    region: 'Israel (English)',
    close: 'Close',
    darkMode: 'Dark mode',
  },
  a11y: {
    open: 'Accessibility options',
    title: 'Accessibility options',
    contrast: 'High contrast',
    textSize: 'Text size',
    sizes: ['Normal', 'Large', 'Extra large'],
    underline: 'Underline links',
    still: 'Stop animations',
    font: 'Readable font',
    reset: 'Reset settings',
    statement: 'Accessibility statement',
    note: 'Settings are saved in this browser only.',
  },
  form: {
    title: 'Book a meeting',
    lead: 'A few words about the space and the project help me prepare. I reply within two working days.',
    how: 'Submitting the form opens your email app with a ready-made message. Nothing is sent until you press "Send" there.',
    required: 'Fields marked with an asterisk (*) are required.',
    name: 'Name',
    email: 'Email',
    phone: 'Phone (optional)',
    type: 'Project type',
    types: ['Architecture — new build', 'Renovation', 'Interior design', 'Commercial space', 'Not sure yet'],
    message: 'Message',
    placeholder: 'Location, size, timeline…',
    submit: 'Open message in email',
    privacy: 'Your details are used only to reply to you.',
    privacyLink: 'Privacy policy',
    subject: (type) => `Website enquiry: ${type}`,
    done: (email, phone) => `Your email app should now open with the message. To finish, send it from there. If it didn't open, write to ${email} or call ${phone}.`,
  },
  nav: withHrefs(['Architecture', 'Interiors', 'Services', 'Projects', 'About', 'Process', 'Contact']),
  banner: {
    eyebrow: 'Architect & Interior Designer',
    title: ['Architecture and interiors', 'that begin with listening.'],
    text: ['I design calm, light-filled and precise homes and spaces,', 'from the first idea to the last detail.'],
    cta: { label: 'Book a meeting', action: 'contact' },
    secondary: { label: 'View projects', href: '#projects' },
  },
  kickers: {
    architecture: '01 · Architecture',
    interiors: '02 · Interiors',
    services: '03 · Services',
    projects: '04 · Selected work',
    about: '05 · About',
    process: '06 · Process',
    studio: '07 · Contact',
  },
  heroes: [
    {
      id: 'architecture',
      title: 'Architecture',
      text: 'Homes shaped around the way you live.',
      art: 'house',
      primary: { label: 'View projects', href: '#projects' },
    },
    {
      id: 'interiors',
      title: 'Interior Design',
      text: 'Calm rooms. Honest materials. Lasting light.',
      art: 'living',
      primary: { label: 'Book a meeting', action: 'contact' },
      tone: 'warm',
    },
  ],
  services: {
    heading: 'Services',
    intro: 'From designing a whole house to focused advice, every service is shaped around the project and the people behind it.',
    cta: { text: 'Not sure where to start? In our first meeting we will work out together what the project needs.', label: 'Book a meeting' },
  },
  tiles: [
    {
      title: 'Renovation',
      text: ['Give a beloved building', 'a second life.'],
      art: 'blueprint',
      tone: 'clay',
    },
    {
      title: 'Commercial',
      text: ['Offices, boutiques and restaurants', 'that people remember.'],
      art: 'tower',
      tone: 'dark',
    },
    {
      title: 'Furniture & Styling',
      text: ['Bespoke pieces, sourced and', 'made for your rooms.'],
      art: 'chair',
    },
    {
      title: '3D Visualisation',
      text: ['Walk through your home', 'before the first brick is laid.'],
      art: 'cube',
    },
    {
      title: 'Sustainable Design',
      text: ['Passive cooling, natural light,', 'and materials that age well.'],
      art: 'leaf',
    },
    {
      title: 'Consultation',
      text: ['One meeting can', 'change the whole brief.'],
      art: 'sketch',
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
  about: {
    heading: 'Architecture that starts with people',
    paragraphs: [
      'I believe a good home is built around the people who live in it: the morning light, the way home, the place where everyone meets in the evening.',
      'Every project starts with listening, and continues with precise design down to the last detail. I work personally with every client, so the person who designs your home is the one who sees it through on site.',
    ],
    principles: [
      { title: 'Light', text: 'Daylight is the first building material I design with.' },
      { title: 'Proportion', text: 'The right dimensions make a room feel good, long before the furniture.' },
      { title: 'Material', text: 'Honest materials that age well and need little upkeep.' },
    ],
  },
  process: [
    { step: '1', title: 'Listen', text: 'I visit, measure and learn how the space is used day to day.' },
    { step: '2', title: 'Concept', text: 'An initial design idea and mood boards set the direction before any detail.' },
    { step: '3', title: 'Develop', text: 'Plans, 3D models, materials and budgets, refined together.' },
    { step: '4', title: 'Build', text: 'I stay on site with the contractors until the last light is hung.' },
  ],
  footnotes: [
    'Renderings and illustrations on this page are for presentation only. Final designs depend on site conditions and local planning approval.',
  ],
  footer: [
    { title: 'Services', links: [{ label: 'Architecture', href: '#architecture' }, { label: 'Interior design', href: '#interiors' }, { label: 'All services', href: '#services' }] },
    { title: 'On this site', links: [{ label: 'Projects', href: '#projects' }, { label: 'About', href: '#about' }, { label: 'How I work', href: '#process' }, { label: 'Contact', href: '#studio' }] },
    { title: 'Information', links: [{ label: 'Accessibility statement', doc: 'accessibility' }, { label: 'Privacy policy', doc: 'privacy' }] },
  ],
  docs: {
    accessibility: {
      title: 'Accessibility statement',
      updated: `Statement last updated: ${reviewed.en}`,
      sections: [
        {
          paragraphs: [
            'I want everyone to be able to use this website easily and comfortably, including people with disabilities.',
            'The site has been made accessible in line with the Israeli Equal Rights for Persons with Disabilities (Service Accessibility Adjustments) Regulations, 2013, and Israeli Standard SI 5568, which is based on the WCAG guidelines, at conformance level AA. The site has been tested against WCAG 2.1 level AA.',
          ],
        },
        {
          heading: 'What has been done',
          list: [
            'Full keyboard navigation, with a clear focus indicator and a "Skip to main content" link at the top of the page.',
            'A proper structure of headings and landmarks for screen reader users.',
            'Text and background colours that meet the contrast requirements of the standard.',
            'A layout that adapts to any screen size and supports text enlargement up to 200% without loss of content.',
            'The "Accessibility options" menu (the button in the corner of the screen) turns on high contrast, enlarges text in two steps, underlines links, stops all animations and switches to a more readable font. Your settings are saved in your browser.',
            'The site also works with Windows contrast themes (high contrast mode).',
            'A dark mode, switched on with the moon button at the top of the page, also meets the contrast requirements. Your choice is saved in your browser.',
            'The operating system\'s "reduce motion" setting is respected. The projects carousel can be stopped with a dedicated button, and it also pauses when pointed at or reached with the keyboard. You can move between projects with the "Previous" and "Next" buttons or by swiping.',
            'The main menu marks the section you are currently in, for screen readers too.',
            'A contact form with a label for every field, marked required fields and messages that screen readers announce.',
            'The illustrations are decorative and hidden from screen readers. All information is also given as text.',
            'The site is available in Hebrew and English, and the page language is set so screen readers pronounce it correctly.',
          ],
        },
        {
          heading: 'Known limitations',
          paragraphs: ['Despite these efforts, some content may not yet be fully accessible. If you run into a problem, I would be glad to hear about it and fix it.'],
        },
        {
          heading: 'Accessibility at the office',
          // PLACEHOLDER — describe the office's physical accessibility before launch.
          paragraphs: ['[To be completed: details of the office\'s accessibility, such as disabled parking, step-free entrance, lift and accessible toilets. If the office is not accessible, say so and give the alternative, such as a meeting at the client\'s home.]'],
        },
        {
          heading: 'Accessibility enquiries',
          paragraphs: [
            'Accessibility contact: Avraham Bilbil.',
            `Phone: <a href="tel:${contact.phone.replace(/\s/g, '')}" dir="ltr">${contact.phone}</a>`,
            `Email: <a href="mailto:${contact.email}" dir="ltr">${contact.email}</a>`,
            `Address: ${address.en}`,
            'To help me deal with your enquiry, please describe the problem, where on the site you found it, and which browser or assistive technology you were using.',
          ],
        },
      ],
    },
    privacy: {
      title: 'Privacy policy',
      updated: `Last updated: ${reviewed.en}`,
      sections: [
        {
          paragraphs: [`This website is run by Avraham Bilbil, ${address.en}. This policy explains what information is collected when you use the site and what is done with it, in line with the Israeli Privacy Protection Law, 1981.`],
        },
        {
          heading: 'Information collected on the site',
          paragraphs: [
            'The site does not use cookies, analytics or advertising, and does not store personal information on a server.',
            'Your language (Hebrew or English), display mode (light or dark) and accessibility settings are stored only in your own browser, and you can delete them in your browser settings.',
            'Fonts and illustrations are loaded from the site itself, with no requests to third-party services. As with any website, the hosting provider may log basic technical data, such as IP address and time of access, for security and operation.',
          ],
        },
        {
          heading: 'Contacting me',
          paragraphs: [
            'The contact form does not send anything through the website. It opens your email app with a ready-made message, and the message is sent from there.',
            'Details you give me by email, phone or in a meeting, such as your name, contact details and information about the project, are used only to reply, arrange a meeting and provide the service you asked for. You are under no legal obligation to provide them, but without them I cannot get back to you.',
            'If you choose to contact me on WhatsApp, the message goes through Meta\'s WhatsApp service and is subject to its privacy policy.',
            'This information is not sold or passed to anyone else, except where the project requires it and you agree (for example, to a contractor or consultant), or where the law requires it. It is kept only as long as needed for your enquiry and project, or as the law requires.',
          ],
        },
        {
          heading: 'Your rights',
          paragraphs: [`Under the Privacy Protection Law you may ask to see the information held about you, and ask for information that is incorrect, incomplete, unclear or out of date to be corrected or deleted. Contact: <a href="mailto:${contact.email}" dir="ltr">${contact.email}</a>.`],
        },
        {
          heading: 'Changes to this policy',
          paragraphs: ['If this policy changes, the updated version will be published here with the date of the change.'],
        },
      ],
    },
  },
}

export const content = { he, en }
