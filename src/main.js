import '@fontsource/heebo/300.css'
import '@fontsource/heebo/400.css'
import '@fontsource/heebo/500.css'
import '@fontsource/frank-ruhl-libre/400.css'
import '@fontsource/frank-ruhl-libre/500.css'
import './style.css'
import { content, defaultLang } from './content.js'
import { illustration, sketchDefs } from './illustrations.js'

const button = (b, variant) => {
  if (!b) return ''
  const cls = `btn btn--${variant}`
  return b.action === 'contact'
    ? `<button type="button" class="${cls}" data-open-contact>${b.label}</button>`
    : `<a class="${cls}" href="${b.href}">${b.label}</a>`
}
const buttons = (p, s) => `<div class="actions">${button(p, 'primary')}${button(s, 'secondary')}</div>`
const lines = (arr) => arr.map((l) => `<span class="line">${l}</span>`).join(' ')
// A footer or legal link: a page section ({ href }) or a legal document opened in a dialog ({ doc })
const link = (l) => l.doc
  ? `<a href="#${l.doc}" data-open-doc="${l.doc}">${l.label}</a>`
  : `<a href="${l.href}">${l.label}</a>`
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

// ---------- Accessibility settings (the panel) ----------
// Stored in this browser only and applied as classes on <html>, so they survive language switches.
const A11Y_KEY = 'a11y'
const A11Y_SIZES = [1, 1.2, 1.4]
const a11yDefaults = { contrast: false, size: 0, underline: false, still: false, font: false }
const loadA11y = () => {
  try { return { ...a11yDefaults, ...JSON.parse(localStorage.getItem(A11Y_KEY)) } } catch { return { ...a11yDefaults } }
}
let a11y = loadA11y()
const applyA11y = () => {
  const root = document.documentElement
  root.classList.toggle('a11y-contrast', a11y.contrast)
  root.classList.toggle('a11y-underline', a11y.underline)
  root.classList.toggle('a11y-still', a11y.still)
  root.classList.toggle('a11y-font', a11y.font)
  root.style.setProperty('--fs', A11Y_SIZES[a11y.size] ?? 1)
}
const saveA11y = () => {
  try { localStorage.setItem(A11Y_KEY, JSON.stringify(a11y)) } catch { /* storage unavailable: applies for this visit only */ }
  applyA11y()
  document.dispatchEvent(new Event('a11ychange'))
}
// Motion is off when the system asks for it or the visitor stopped animations in the panel
const motionOff = () => reduceMotion || a11y.still
applyA11y()

// ---------- Light / dark theme ----------
// Light is the default; the visitor's choice is stored in this browser only. index.html applies
// a stored dark theme before the page paints, so there is no flash of the light page.
const THEME_KEY = 'theme'
let dark = (() => { try { return localStorage.getItem(THEME_KEY) === 'dark' } catch { return false } })()
const applyTheme = () => {
  document.documentElement.classList.toggle('theme-dark', dark)
  // Tells the browser which scheme the page supports, so it doesn't darken the light page by force
  document.querySelector('meta[name="color-scheme"]')?.setAttribute('content', dark ? 'dark' : 'only light')
}
const setTheme = (isDark) => {
  dark = isDark
  try { localStorage.setItem(THEME_KEY, dark ? 'dark' : 'light') } catch { /* storage unavailable: applies for this visit only */ }
  applyTheme()
  document.querySelector('.globalnav__theme')?.setAttribute('aria-pressed', dark)
}
applyTheme()

const logo = `<svg class="logo" viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 21.5h19M4 21.5V10l8-6.5 8 6.5v11.5M9.5 21.5v-6h5v6M1.5 11.5 12 2.5l10.5 9" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`

// A hand-drawn pencil stroke under the banner heading
const underline = `<svg class="banner__underline" viewBox="0 0 320 18" aria-hidden="true"><path class="draw" pathLength="1" style="--d:0.9s" d="M4 12 C 70 4, 180 3, 316 9 M60 15 C 140 10, 220 10, 290 13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" filter="url(#pencil)"/></svg>`

// Phone numbers and emails stay left-to-right inside Hebrew text
const phoneLink = (phone) => `<a href="tel:${phone.replace(/\s/g, '')}" dir="ltr">${phone}</a>`
const emailLink = (email) => `<a href="mailto:${email}" dir="ltr">${email}</a>`

const required = '<span class="req" aria-hidden="true">*</span>'

// Line icons for the contact options (decorative: each option also has a text label)
const icon = (d) => `<svg class="method__icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${d}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`
const icons = {
  phone: icon('M5 3.5h3.5l1.5 4-2 1.5a11 11 0 0 0 7 7l1.5-2 4 1.5V19a1.5 1.5 0 0 1-1.6 1.5A16.5 16.5 0 0 1 3.5 5.1 1.5 1.5 0 0 1 5 3.5z'),
  whatsapp: icon('M4 20l1.3-4A8.5 8.5 0 1 1 8 18.8L4 20zM9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.6-2-1-1 1a5 5 0 0 1-2.4-2.4l1-1-1-2L9 8.5z'),
  email: icon('M3.5 6.5h17v11h-17zM3.5 7l8.5 6.5L20.5 7'),
  address: icon('M12 21s-6.5-6.2-6.5-11.3a6.5 6.5 0 0 1 13 0C18.5 14.8 12 21 12 21zM12 12.2a2.4 2.4 0 1 0 0-4.8 2.4 2.4 0 0 0 0 4.8z'),
}
// Theme switch icons: both are rendered and CSS shows the one that fits the current theme
const themeIcons = `<svg class="icon-moon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg><svg class="icon-sun" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`
const arrow = `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`

const docHtml = (doc) => `
  <h2 id="doc-title">${doc.title}</h2>
  ${doc.sections.map((s) => `
  <section>
    ${s.heading ? `<h3>${s.heading}</h3>` : ''}
    ${(s.paragraphs || []).map((p) => `<p>${p}</p>`).join('')}
    ${s.list ? `<ul>${s.list.map((li) => `<li>${li}</li>`).join('')}</ul>` : ''}
  </section>`).join('')}
  <p class="doc__updated">${doc.updated}</p>`

// Universal-access figure: a person with open arms inside a circle
const a11yIcon = `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="10.5" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="12" cy="6.6" r="1.6" fill="currentColor"/><path d="M6.5 9.4c1.8.5 3.6.8 5.5.8s3.7-.3 5.5-.8M12 10.2v3.6m0 0-2.6 5m2.6-5 2.6 5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`

const a11yPanel = (t) => {
  const toggle = (key, label) => `<button type="button" class="a11y__option" data-a11y="${key}" aria-pressed="${a11y[key]}"><span>${label}</span><span class="a11y__check" aria-hidden="true">✓</span></button>`
  return `
<div class="a11y">
  <button type="button" class="a11y__toggle" aria-expanded="false" aria-controls="a11y-panel">${a11yIcon}<span class="visually-hidden">${t.open}</span></button>
  <section class="a11y__panel" id="a11y-panel" aria-labelledby="a11y-title" hidden>
    <h2 id="a11y-title">${t.title}</h2>
    ${toggle('contrast', t.contrast)}
    <div class="a11y__sizes" role="group" aria-labelledby="a11y-size-label">
      <span id="a11y-size-label">${t.textSize}</span>
      <div>${t.sizes.map((label, i) => `<button type="button" class="a11y__size" data-a11y-size="${i}" aria-pressed="${a11y.size === i}" style="--n:${i}">${label}</button>`).join('')}</div>
    </div>
    ${toggle('underline', t.underline)}
    ${toggle('still', t.still)}
    ${toggle('font', t.font)}
    <button type="button" class="a11y__reset">${t.reset}</button>
    <p class="a11y__note">${t.note} <a href="#accessibility" data-open-doc="accessibility">${t.statement}</a></p>
  </section>
</div>`
}

const template = (c) => {
  const { studio, ui, form, banner, kickers, projects } = c
  const kicker = (id) => (kickers[id] ? `<span class="kicker">${kickers[id]}</span>` : '')
  return `
${sketchDefs}
<a class="skip-link" href="#top">${ui.skip}</a>
${a11yPanel(c.a11y)}
<div class="progress" aria-hidden="true"></div>

<header class="globalnav">
  <nav class="globalnav__inner" aria-label="${ui.mainNav}">
    <a href="#top" class="globalnav__brand" aria-label="${studio.name} — ${ui.home}">${logo}<span>${studio.name}</span></a>
    <ul class="globalnav__links" id="nav-links">
      ${c.nav.map((n) => `<li><a href="${n.href}">${n.label}</a></li>`).join('')}
    </ul>
    <div class="globalnav__tools">
      <button type="button" class="globalnav__theme" aria-pressed="${dark}" aria-label="${ui.darkMode}" title="${ui.darkMode}">${themeIcons}</button>
      <button type="button" class="globalnav__lang" data-lang="${c.switchTo.lang}" lang="${c.switchTo.lang}">${c.switchTo.label}</button>
      <button type="button" class="globalnav__menu" aria-expanded="false" aria-controls="nav-links" aria-label="${ui.menu}">
        <span></span><span></span>
      </button>
    </div>
  </nav>
</header>

<main id="top" tabindex="-1">
  <section class="banner">
    <div class="banner__grid" aria-hidden="true"></div>
    <div class="banner__wash" aria-hidden="true"><span></span><span></span></div>
    <div class="banner__skyline" aria-hidden="true">${illustration('skyline')}</div>
    <div class="banner__content">
      <span class="kicker">${banner.eyebrow}</span>
      <h1>${banner.title.map((t) => `<span class="line">${t}</span>`).join('')}</h1>
      ${underline}
      <p>${lines(banner.text)}</p>
      ${buttons(banner.cta, banner.secondary)}
    </div>
  </section>

  ${c.heroes.map((h) => `
  <section class="hero ${h.tone ? `tone-${h.tone}` : ''}" id="${h.id}">
    ${kicker(h.id)}
    <h2>${h.title}</h2>
    <p class="hero__text">${h.text}</p>
    ${buttons(h.primary, h.secondary)}
    <div class="hero__art" data-speed="0.06">${illustration(h.art)}</div>
  </section>`).join('')}

  <section class="services" id="services" aria-labelledby="services-title">
    <div class="section-head">
      ${kicker('services')}
      <h2 class="section-title" id="services-title">${c.services.heading}</h2>
      <p class="section-intro">${c.services.intro}</p>
    </div>
    <div class="grid">
      ${c.tiles.map((t) => `
      <article class="tile ${t.tone ? `tone-${t.tone}` : ''}">
        <div class="tile__art">${illustration(t.art)}</div>
        <div class="tile__body">
          <h3>${t.title}</h3>
          <p>${lines(t.text)}</p>
        </div>
      </article>`).join('')}
    </div>
    <div class="services__cta">
      <p>${c.services.cta.text}</p>
      <button type="button" class="btn btn--primary" data-open-contact>${c.services.cta.label}</button>
    </div>
  </section>

  <section class="gallery" id="projects" aria-labelledby="projects-title">
    <div class="section-head">${kicker('projects')}<h2 class="section-title" id="projects-title">${projects.heading}</h2></div>
    <div class="carousel" role="region" aria-roledescription="carousel" aria-label="${ui.gallery}">
      <div class="gallery__viewport">
        <div class="gallery__track" aria-live="off">
          ${projects.slides.map((s, i) => `
          <div class="slide" role="group" aria-roledescription="slide" aria-label="${ui.slideOf(i + 1, projects.slides.length)}" style="--a:${s.palette[0]};--b:${s.palette[1]}">
            ${illustration(s.art)}
            <div class="slide__caption"><strong>${s.name}</strong><span>${s.place}</span></div>
          </div>`).join('')}
        </div>
      </div>
      <div class="gallery__controls">
        <button type="button" class="gallery__arrow gallery__arrow--prev" aria-label="${ui.prev}">${arrow}</button>
        <div class="dots">
          ${projects.slides.map((s, i) => `<button type="button" class="dot" aria-label="${ui.show(s.name)}" data-index="${i}"></button>`).join('')}
        </div>
        <button type="button" class="gallery__arrow gallery__arrow--next" aria-label="${ui.next}">${arrow}</button>
        <button type="button" class="gallery__toggle" aria-label="${ui.pause}"><span aria-hidden="true">❚❚</span></button>
      </div>
    </div>

  </section>

  <section class="about" id="about" aria-labelledby="about-title">
    <div class="about__inner">
      <div class="about__text">
        ${kicker('about')}
        <h2 id="about-title">${c.about.heading}</h2>
        ${c.about.paragraphs.map((p) => `<p>${p}</p>`).join('')}
        <p class="about__sign"><span class="about__name">${studio.name}</span><span>${studio.tagline}</span></p>
      </div>
      <div class="about__art">${illustration('tools')}</div>
    </div>
    <ul class="about__principles">
      ${c.about.principles.map((pr) => `<li><h3>${pr.title}</h3><p>${pr.text}</p></li>`).join('')}
    </ul>
  </section>

  <section class="process" id="process">
    <div class="section-head">${kicker('process')}<h2 class="section-title">${ui.processTitle}</h2></div>
    <ol class="process__steps">
      ${c.process.map((p) => `<li><span class="process__num" aria-hidden="true">${p.step}</span><h3>${p.title}</h3><p>${p.text}</p></li>`).join('')}
    </ol>
  </section>

  <section class="studio" id="studio">
    ${kicker('studio')}
    <h2>${ui.studioTitle.join('<br>')}</h2>
    <p class="studio__lead">${ui.studioLead}</p>
    <div class="actions"><button type="button" class="btn btn--primary" data-open-contact>${ui.studioCta}</button></div>
    <ul class="methods">
      <li><a class="method" href="tel:${studio.phone.replace(/\s/g, '')}">${icons.phone}<span class="method__label">${ui.methods.phone}</span><span class="method__value" dir="ltr">${studio.phone}</span></a></li>
      <li><a class="method" href="https://wa.me/${studio.phone.replace(/\D/g, '')}">${icons.whatsapp}<span class="method__label">${ui.methods.whatsapp}</span><span class="method__value">${ui.methods.whatsappValue}</span></a></li>
      <li><a class="method" href="mailto:${studio.email}">${icons.email}<span class="method__label">${ui.methods.email}</span><span class="method__value" dir="ltr">${studio.email}</span></a></li>
      <li><a class="method" href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(studio.address)}">${icons.address}<span class="method__label">${ui.methods.address}</span><span class="method__value">${studio.address}</span></a></li>
    </ul>
  </section>
</main>

<footer class="footer" id="contact">
  <div class="footer__inner">
    <div class="footnotes">${c.footnotes.map((f) => `<p>${f}</p>`).join('')}</div>
    <nav class="footer__cols" aria-label="${ui.footerNav}">
      ${c.footer.map((col) => `
      <div class="footer__col">
        <h2 class="footer__heading">${col.title}</h2>
        <ul>${col.links.map((l) => `<li>${link(l)}</li>`).join('')}</ul>
      </div>`).join('')}
    </nav>
    <p class="footer__more">${ui.footerMore(studio.address, phoneLink(studio.phone))}</p>
    <div class="footer__legal">
      <span>© ${new Date().getFullYear()} ${studio.name}. ${ui.rights}</span>
      <ul>${ui.legal.map((l) => `<li>${link(l)}</li>`).join('')}</ul>
      <span>${ui.region}</span>
    </div>
  </div>
</footer>

<dialog class="contact" aria-labelledby="contact-title" aria-describedby="contact-lead contact-how">
  <form class="contact__form">
    <button type="button" class="contact__close" data-close aria-label="${ui.close}"><span aria-hidden="true">✕</span></button>
    <h2 id="contact-title">${form.title}</h2>
    <p class="contact__lead" id="contact-lead">${form.lead}</p>
    <p class="contact__note" id="contact-how">${form.how}</p>
    <p class="contact__note">${form.required}</p>
    <label><span>${form.name} ${required}</span><input name="name" required autocomplete="name"></label>
    <label><span>${form.email} ${required}</span><input name="email" type="email" required autocomplete="email" dir="ltr"></label>
    <label>${form.phone}<input name="phone" type="tel" autocomplete="tel" dir="ltr"></label>
    <label>${form.type}
      <select name="type">${form.types.map((t) => `<option>${t}</option>`).join('')}</select>
    </label>
    <label>${form.message}<textarea name="message" rows="4" placeholder="${form.placeholder}"></textarea></label>
    <button type="submit" class="btn btn--primary btn--block">${form.submit}</button>
    <p class="contact__note">${form.privacy} <a href="#privacy" data-open-doc="privacy">${form.privacyLink}</a></p>
    <p class="contact__done" role="status"></p>
  </form>
</dialog>

<dialog class="doc" aria-labelledby="doc-title">
  <div class="doc__inner">
    <button type="button" class="contact__close" data-close aria-label="${ui.close}"><span aria-hidden="true">✕</span></button>
    <div class="doc__body"></div>
  </div>
</dialog>
`
}

// Attaches all behaviour to the freshly rendered page. Returns a cleanup function
// that removes window/document listeners and stops the carousel before the next render.
const mount = (c) => {
  const ac = new AbortController()
  const on = (target, type, fn, opts = {}) => target.addEventListener(type, fn, { ...opts, signal: ac.signal })

  // Language switch
  on(document.querySelector('.globalnav__lang'), 'click', (e) => setLang(e.currentTarget.dataset.lang))

  // Light / dark theme switch
  on(document.querySelector('.globalnav__theme'), 'click', () => setTheme(!dark))

  // Mobile menu: the button toggles it; choosing a link or pressing Escape closes it
  const menuBtn = document.querySelector('.globalnav__menu')
  const header = document.querySelector('.globalnav')
  const closeMenu = (refocus) => {
    if (!header.classList.contains('is-open')) return
    header.classList.remove('is-open')
    menuBtn.setAttribute('aria-expanded', 'false')
    if (refocus) menuBtn.focus()
  }
  on(menuBtn, 'click', () => {
    const open = header.classList.toggle('is-open')
    menuBtn.setAttribute('aria-expanded', open)
  })
  document.querySelectorAll('.globalnav__links a').forEach((a) => on(a, 'click', () => closeMenu(false)))
  on(document, 'keydown', (e) => { if (e.key === 'Escape') closeMenu(true) })

  // Dialogs (native <dialog> traps focus, closes on Escape and restores focus on close)
  document.querySelectorAll('dialog').forEach((d) => {
    on(d.querySelector('[data-close]'), 'click', () => d.close())
    on(d, 'click', (e) => { if (e.target === d) d.close() })
  })

  // Contact dialog. The site has no server, so the form composes an email in the visitor's
  // own email app (nothing is sent or stored by the site) and says so plainly.
  const contact = document.querySelector('.contact')
  const form = contact.querySelector('form')
  const status = form.querySelector('.contact__done')
  on(document, 'click', (e) => {
    const trigger = e.target.closest('[data-open-contact]')
    if (!trigger) return
    e.preventDefault()
    form.reset()
    status.textContent = ''
    contact.showModal()
  })
  on(form, 'submit', (e) => {
    e.preventDefault()
    const data = new FormData(form)
    const f = c.form
    const body = [`${f.name}: ${data.get('name')}`, `${f.email}: ${data.get('email')}`, ...(data.get('phone') ? [`${f.phone.replace(/\s*\(.*\)/, '')}: ${data.get('phone')}`] : []), `${f.type}: ${data.get('type')}`, '', data.get('message')].join('\n')
    window.location.href = `mailto:${c.studio.email}?subject=${encodeURIComponent(f.subject(data.get('type')))}&body=${encodeURIComponent(body)}`
    status.innerHTML = f.done(emailLink(c.studio.email), phoneLink(c.studio.phone))
  })

  // Legal documents (accessibility statement, privacy policy) open in a dialog and have their
  // own address (#accessibility, #privacy), so they can be linked to directly.
  const doc = document.querySelector('.doc')
  const openDoc = (key) => {
    if (!c.docs[key]) return false
    doc.querySelector('.doc__body').innerHTML = docHtml(c.docs[key])
    if (location.hash !== `#${key}`) history.replaceState(null, '', `#${key}`)
    if (!doc.open) doc.showModal()
    doc.querySelector('.doc__inner').scrollTop = 0
    return true
  }
  on(doc, 'close', () => {
    if (c.docs[location.hash.slice(1)]) history.replaceState(null, '', location.pathname + location.search)
  })
  on(document, 'click', (e) => {
    const trigger = e.target.closest('[data-open-doc]')
    if (!trigger) return
    e.preventDefault()
    openDoc(trigger.dataset.openDoc)
  })
  on(window, 'hashchange', () => openDoc(location.hash.slice(1)))
  openDoc(location.hash.slice(1))

  // Carousel. Positions are measured relative to the track, so it works in both directions.
  // It pauses while pointed at or focused, and the toggle stops it for good.
  const carousel = document.querySelector('.carousel')
  const track = document.querySelector('.gallery__track')
  const slides = [...track.children]
  const dots = [...document.querySelectorAll('.dot')]
  const toggle = document.querySelector('.gallery__toggle')
  let index = 0
  let playing = !motionOff()
  let hovered = false
  let focused = false
  let timer

  const show = (i) => {
    index = (i + slides.length) % slides.length
    const slide = slides[index]
    const viewport = track.parentElement
    const start = slide.getBoundingClientRect().left - track.getBoundingClientRect().left
    const offset = (viewport.clientWidth - slide.clientWidth) / 2 - start
    track.style.transform = `translateX(${offset}px)`
    slides.forEach((s, n) => s.classList.toggle('is-active', n === index))
    dots.forEach((d, n) => (n === index ? d.setAttribute('aria-current', 'true') : d.removeAttribute('aria-current')))
  }
  const schedule = () => {
    clearInterval(timer)
    const running = playing && !hovered && !focused
    if (running) timer = setInterval(() => show(index + 1), 6500)
    // Announce slide changes only while it isn't rotating by itself
    track.setAttribute('aria-live', running ? 'off' : 'polite')
    toggle.firstElementChild.textContent = playing ? '❚❚' : '▶'
    toggle.setAttribute('aria-label', playing ? c.ui.pause : c.ui.play)
  }
  dots.forEach((d) => on(d, 'click', () => { show(+d.dataset.index); schedule() }))
  slides.forEach((s, n) => on(s, 'click', () => { show(n); schedule() }))
  on(toggle, 'click', () => { playing = !playing; schedule() })
  on(document.querySelector('.gallery__arrow--prev'), 'click', () => { show(index - 1); schedule() })
  on(document.querySelector('.gallery__arrow--next'), 'click', () => { show(index + 1); schedule() })
  // Swipe on touch screens: in Hebrew the next project sits to the left, so swiping right moves forward
  let touchX = null
  let touchY = null
  const viewport = track.parentElement
  on(viewport, 'touchstart', (e) => { touchX = e.touches[0].clientX; touchY = e.touches[0].clientY }, { passive: true })
  on(viewport, 'touchend', (e) => {
    if (touchX === null) return
    const dx = e.changedTouches[0].clientX - touchX
    const dy = e.changedTouches[0].clientY - touchY
    touchX = null
    if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy)) return
    const forward = document.documentElement.dir === 'rtl' ? dx > 0 : dx < 0
    show(index + (forward ? 1 : -1))
    schedule()
  })
  on(carousel, 'pointerenter', () => { hovered = true; schedule() })
  on(carousel, 'pointerleave', () => { hovered = false; schedule() })
  on(carousel, 'focusin', () => { focused = true; schedule() })
  on(carousel, 'focusout', (e) => { if (!carousel.contains(e.relatedTarget)) { focused = false; schedule() } })
  on(window, 'resize', () => show(index))
  show(0)
  schedule()

  // Fade-in on scroll
  const io = new IntersectionObserver(
    (entries) => entries.forEach((en) => en.isIntersecting && (en.target.classList.add('is-visible'), io.unobserve(en.target))),
    { threshold: 0.15 },
  )
  document.querySelectorAll('.hero, .tile, .process, .process li, .section-head, .about__inner, .about__principles li').forEach((el) => io.observe(el))
  // Keyboard users may tab into content before it has scrolled into view
  on(document, 'focusin', (e) => e.target.closest?.('.hero, .tile, .process li, .about__inner')?.classList.add('is-visible'))

  // Illustrations assemble piece by piece when revealed: index each SVG child for staggered delays
  document.querySelectorAll('.hero .art, .tile .art, .about .art').forEach((svg) =>
    [...svg.children].forEach((el, i) => el.style.setProperty('--i', i)),
  )

  // Current section: the matching menu link gets aria-current="location"
  const navLinks = [...document.querySelectorAll('.globalnav__links a')]
  const spy = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (!en.isIntersecting) return
    navLinks.forEach((a) => (a.getAttribute('href') === `#${en.target.id}` ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current')))
  }), { rootMargin: '-45% 0px -50% 0px' })
  navLinks.forEach((a) => { const target = document.querySelector(a.getAttribute('href')); if (target) spy.observe(target) })
  // Above the first section nothing is current
  const banner = document.querySelector('.banner')
  const bannerSpy = new IntersectionObserver(([en]) => { if (en.isIntersecting) navLinks.forEach((a) => a.removeAttribute('aria-current')) }, { rootMargin: '-45% 0px -50% 0px' })
  bannerSpy.observe(banner)

  // Scroll progress + parallax: each [data-speed] element shifts by speed × distance scrolled
  const progressBar = document.querySelector('.progress')
  const layers = [...document.querySelectorAll('[data-speed]')]
  let ticking = false
  let frame
  const onScroll = () => {
    ticking = false
    const vh = window.innerHeight
    const max = document.documentElement.scrollHeight - vh
    progressBar.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`
    header.classList.toggle('is-scrolled', window.scrollY > 8)
    if (motionOff()) { layers.forEach((el) => { el.style.transform = '' }); return }
    layers.forEach((el) => {
      const r = el.parentElement.getBoundingClientRect()
      if (r.bottom < -vh || r.top > 2 * vh) return
      // Layers move relative to the viewport centre (the banner itself stays still)
      const shift = (r.top + r.height / 2 - vh / 2) * el.dataset.speed
      el.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`
    })
  }
  const requestTick = () => { if (!ticking) { ticking = true; frame = requestAnimationFrame(onScroll) } }
  on(window, 'scroll', requestTick, { passive: true })
  on(window, 'resize', requestTick)
  onScroll()

  // Accessibility panel: a disclosure that closes on Escape or a click outside it
  const panelWrap = document.querySelector('.a11y')
  const panelBtn = panelWrap.querySelector('.a11y__toggle')
  const panel = panelWrap.querySelector('.a11y__panel')
  const setPanel = (open, refocus) => {
    panel.hidden = !open
    panelBtn.setAttribute('aria-expanded', open)
    if (open) panel.querySelector('button').focus()
    else if (refocus) panelBtn.focus()
  }
  on(panelBtn, 'click', () => setPanel(panel.hidden, false))
  on(document, 'keydown', (e) => { if (e.key === 'Escape' && !panel.hidden) setPanel(false, true) })
  on(document, 'click', (e) => { if (!panel.hidden && !panelWrap.contains(e.target)) setPanel(false, false) })
  const syncPanel = () => {
    panel.querySelectorAll('[data-a11y]').forEach((b) => b.setAttribute('aria-pressed', a11y[b.dataset.a11y]))
    panel.querySelectorAll('[data-a11y-size]').forEach((b) => b.setAttribute('aria-pressed', a11y.size === +b.dataset.a11ySize))
  }
  panel.querySelectorAll('[data-a11y]').forEach((b) => on(b, 'click', () => { a11y[b.dataset.a11y] = !a11y[b.dataset.a11y]; saveA11y() }))
  panel.querySelectorAll('[data-a11y-size]').forEach((b) => on(b, 'click', () => { a11y.size = +b.dataset.a11ySize; saveA11y() }))
  on(panel.querySelector('.a11y__reset'), 'click', () => { a11y = { ...a11yDefaults }; saveA11y() })
  on(document, 'a11ychange', () => {
    syncPanel()
    // Stopping animations also stops the carousel; turning it back on lets it play again
    playing = !motionOff()
    schedule()
    show(index)
    onScroll()
  })

  return () => {
    ac.abort()
    clearInterval(timer)
    cancelAnimationFrame(frame)
    io.disconnect()
    spy.disconnect()
    bannerSpy.disconnect()
  }
}

// ---------- Language ----------
const LANG_KEY = 'lang'
const app = document.querySelector('#app')
let unmount = () => {}

const storedLang = () => {
  try { return localStorage.getItem(LANG_KEY) } catch { return null }
}

const render = (lang) => {
  const c = content[lang]
  unmount()
  const root = document.documentElement
  root.lang = lang
  root.dir = c.dir
  document.title = c.meta.title
  document.querySelector('meta[name="description"]')?.setAttribute('content', c.meta.description)
  app.innerHTML = template(c)
  unmount = mount(c)
}

function setLang(lang) {
  try { localStorage.setItem(LANG_KEY, lang) } catch { /* storage unavailable: switch for this visit only */ }
  render(lang)
  document.querySelector('.globalnav__lang').focus()
}

render(content[storedLang()] ? storedLang() : defaultLang)
