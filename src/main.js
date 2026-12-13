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
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

const logo = `<svg class="logo" viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 21.5h19M4 21.5V10l8-6.5 8 6.5v11.5M9.5 21.5v-6h5v6M1.5 11.5 12 2.5l10.5 9" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`

// A hand-drawn pencil stroke under the banner heading
const underline = `<svg class="banner__underline" viewBox="0 0 320 18" aria-hidden="true"><path class="draw" pathLength="1" style="--d:0.9s" d="M4 12 C 70 4, 180 3, 316 9 M60 15 C 140 10, 220 10, 290 13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" filter="url(#pencil)"/></svg>`

// Phone numbers and emails stay left-to-right inside Hebrew text
const phoneLink = (phone) => `<a href="tel:${phone.replace(/\s/g, '')}" dir="ltr">${phone}</a>`
const emailLink = (email) => `<a href="mailto:${email}" dir="ltr">${email}</a>`

const template = (c) => {
  const { studio, ui, form, banner, kickers, projects } = c
  const kicker = (id) => (kickers[id] ? `<span class="kicker">${kickers[id]}</span>` : '')
  return `
${sketchDefs}
<div class="progress" aria-hidden="true"></div>
${noticeDismissed ? '' : `
<div class="notice" role="region" aria-label="${ui.noticeLabel}">
  <p>${ui.notice}</p>
  <div class="notice__actions">
    <button type="button" class="notice__cta" data-open-contact>${ui.noticeCta}</button>
    <button type="button" class="notice__close" aria-label="${ui.dismiss}">✕</button>
  </div>
</div>`}

<header class="globalnav">
  <nav class="globalnav__inner" aria-label="${ui.mainNav}">
    <a href="#top" class="globalnav__brand" aria-label="${studio.name} — ${ui.home}">${logo}<span>${studio.name}</span></a>
    <ul class="globalnav__links" id="nav-links">
      ${c.nav.map((n) => `<li><a href="${n.href}">${n.label}</a></li>`).join('')}
    </ul>
    <div class="globalnav__tools">
      <button type="button" class="globalnav__lang" data-lang="${c.switchTo.lang}" lang="${c.switchTo.lang}" aria-label="${c.switchTo.aria}">${c.switchTo.label}</button>
      <button type="button" class="globalnav__menu" aria-expanded="false" aria-controls="nav-links" aria-label="${ui.menu}">
        <span></span><span></span>
      </button>
    </div>
  </nav>
</header>

<main id="top">
  <section class="banner">
    <div class="banner__grid" data-speed="-0.25" aria-hidden="true"></div>
    <div class="banner__wash" data-speed="-0.15" aria-hidden="true"><span></span><span></span></div>
    <div class="banner__skyline" data-speed="-0.06" aria-hidden="true">${illustration('skyline')}</div>
    <div class="banner__content" data-speed="-0.25">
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

  <section class="grid" id="services" aria-label="${ui.services}">
    ${c.tiles.map((t) => `
    <article class="tile ${t.tone ? `tone-${t.tone}` : ''}">
      <h3>${t.title}</h3>
      <p>${lines(t.text)}</p>
      ${buttons(t.primary, t.secondary)}
      <div class="tile__art">${illustration(t.art)}</div>
    </article>`).join('')}
  </section>

  <section class="gallery" id="projects" aria-roledescription="carousel" aria-label="${ui.gallery}">
    <div class="section-head">${kicker('projects')}<h2 class="section-title">${projects.heading}</h2></div>
    <div class="gallery__viewport">
      <div class="gallery__track">
        ${projects.slides.map((s, i) => `
        <figure class="slide" aria-roledescription="slide" aria-label="${ui.slideOf(i + 1, projects.slides.length)}" style="--a:${s.palette[0]};--b:${s.palette[1]}">
          ${illustration(s.art)}
          <figcaption><strong>${s.name}</strong><span>${s.place}</span></figcaption>
        </figure>`).join('')}
      </div>
    </div>
    <div class="gallery__controls">
      <div class="dots" role="tablist">
        ${projects.slides.map((s, i) => `<button type="button" role="tab" class="dot" aria-label="${ui.show(s.name)}" data-index="${i}"></button>`).join('')}
      </div>
      <button type="button" class="gallery__toggle" aria-label="${ui.pause}">❚❚</button>
    </div>

    <div class="cards">
      ${c.cards.map((card) => `
      <a class="card card--${card.id}" href="#${card.id === 'process' ? 'process' : 'contact'}" ${card.id === 'process' ? '' : 'data-open-contact'}>
        <span class="card__label">${card.label}</span>
        <strong>${card.title}</strong>
        <span class="card__text">${card.text}</span>
        <span class="card__cta">${card.cta}</span>
      </a>`).join('')}
    </div>
  </section>

  <section class="process" id="process">
    <div class="section-head">${kicker('process')}<h2 class="section-title">${ui.processTitle}</h2></div>
    <ol class="process__steps">
      ${c.process.map((p) => `<li><span class="process__num">${p.step}</span><h3>${p.title}</h3><p>${p.text}</p></li>`).join('')}
    </ol>
  </section>

  <section class="studio" id="studio">
    ${kicker('studio')}
    <h2>${ui.studioTitle.join('<br>')}</h2>
    <p>${studio.address} · ${emailLink(studio.email)} · ${phoneLink(studio.phone)}</p>
    <div class="actions"><button type="button" class="btn btn--primary" data-open-contact>${ui.studioCta}</button></div>
  </section>
</main>

<footer class="footer" id="contact">
  <div class="footer__inner">
    <div class="footnotes">${c.footnotes.map((f) => `<p>${f}</p>`).join('')}</div>
    <div class="footer__cols">
      ${c.footer.map((col) => `
      <div class="footer__col">
        <h4>${col.title}</h4>
        <ul>${col.links.map((l) => `<li><a href="#top">${l}</a></li>`).join('')}</ul>
      </div>`).join('')}
    </div>
    <p class="footer__more">${ui.footerMore(studio.address, phoneLink(studio.phone))}</p>
    <div class="footer__legal">
      <span>© ${new Date().getFullYear()} ${studio.name}. ${ui.rights}</span>
      <ul>${ui.legal.map((l) => `<li><a href="#top">${l}</a></li>`).join('')}</ul>
      <span>${ui.region}</span>
    </div>
  </div>
</footer>

<dialog class="contact" aria-labelledby="contact-title">
  <form method="dialog" class="contact__form">
    <button type="button" class="contact__close" aria-label="${form.close}">✕</button>
    <h2 id="contact-title">${form.title}</h2>
    <p class="contact__lead">${form.lead}</p>
    <label>${form.name}<input name="name" required autocomplete="name"></label>
    <label>${form.email}<input name="email" type="email" required autocomplete="email" dir="ltr"></label>
    <label>${form.type}
      <select name="type">${form.types.map((t) => `<option>${t}</option>`).join('')}</select>
    </label>
    <label>${form.message}<textarea name="message" rows="4" placeholder="${form.placeholder}"></textarea></label>
    <button type="submit" class="btn btn--primary btn--block">${form.submit}</button>
    <p class="contact__done" hidden>${form.done}</p>
  </form>
</dialog>
`
}

// Attaches all behaviour to the freshly rendered page. Returns a cleanup function
// that removes window/document listeners and stops timers before the next render.
const mount = (c) => {
  const ac = new AbortController()
  const on = (target, type, fn, opts = {}) => target.addEventListener(type, fn, { ...opts, signal: ac.signal })
  const timers = new Set()
  const later = (fn, ms) => { const id = setTimeout(() => { timers.delete(id); fn() }, ms); timers.add(id) }

  // Notice bar (stays dismissed across language switches)
  const notice = document.querySelector('.notice')
  if (notice) on(notice.querySelector('.notice__close'), 'click', () => { noticeDismissed = true; notice.remove() })

  // Language switch
  on(document.querySelector('.globalnav__lang'), 'click', (e) => setLang(e.currentTarget.dataset.lang))

  // Mobile menu
  const menuBtn = document.querySelector('.globalnav__menu')
  const header = document.querySelector('.globalnav')
  on(menuBtn, 'click', () => {
    const open = header.classList.toggle('is-open')
    menuBtn.setAttribute('aria-expanded', open)
  })
  document.querySelectorAll('.globalnav__links a').forEach((a) =>
    on(a, 'click', () => {
      header.classList.remove('is-open')
      menuBtn.setAttribute('aria-expanded', 'false')
    }),
  )

  // Contact dialog
  const dialog = document.querySelector('.contact')
  const form = dialog.querySelector('form')
  on(document, 'click', (e) => {
    const trigger = e.target.closest('[data-open-contact]')
    if (!trigger) return
    e.preventDefault()
    form.reset()
    form.querySelector('.contact__done').hidden = true
    dialog.showModal()
  })
  on(dialog.querySelector('.contact__close'), 'click', () => dialog.close())
  on(dialog, 'click', (e) => { if (e.target === dialog) dialog.close() })
  on(form, 'submit', (e) => {
    e.preventDefault()
    form.querySelector('.contact__done').hidden = false
    later(() => dialog.close(), 1800)
  })

  // Carousel. Positions are measured relative to the track, so it works in both directions.
  const track = document.querySelector('.gallery__track')
  const slides = [...track.children]
  const dots = [...document.querySelectorAll('.dot')]
  const toggle = document.querySelector('.gallery__toggle')
  let index = 0
  let playing = !reduceMotion
  let timer

  const show = (i) => {
    index = (i + slides.length) % slides.length
    const slide = slides[index]
    const viewport = track.parentElement
    const start = slide.getBoundingClientRect().left - track.getBoundingClientRect().left
    const offset = (viewport.clientWidth - slide.clientWidth) / 2 - start
    track.style.transform = `translateX(${offset}px)`
    slides.forEach((s, n) => s.classList.toggle('is-active', n === index))
    dots.forEach((d, n) => d.setAttribute('aria-selected', n === index))
  }
  const schedule = () => {
    clearInterval(timer)
    if (playing) timer = setInterval(() => show(index + 1), 5000)
    toggle.textContent = playing ? '❚❚' : '▶'
    toggle.setAttribute('aria-label', playing ? c.ui.pause : c.ui.play)
  }
  dots.forEach((d) => on(d, 'click', () => { show(+d.dataset.index); schedule() }))
  slides.forEach((s, n) => on(s, 'click', () => { show(n); schedule() }))
  on(toggle, 'click', () => { playing = !playing; schedule() })
  on(window, 'resize', () => show(index))
  show(0)
  schedule()

  // Fade-in on scroll
  const io = new IntersectionObserver(
    (entries) => entries.forEach((en) => en.isIntersecting && (en.target.classList.add('is-visible'), io.unobserve(en.target))),
    { threshold: 0.15 },
  )
  document.querySelectorAll('.hero, .tile, .process, .process li, .section-head').forEach((el) => io.observe(el))

  // Illustrations assemble piece by piece when revealed: index each SVG child for staggered delays
  document.querySelectorAll('.hero .art, .tile .art').forEach((svg) =>
    [...svg.children].forEach((el, i) => el.style.setProperty('--i', i)),
  )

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
    if (reduceMotion) return
    layers.forEach((el) => {
      const r = el.parentElement.getBoundingClientRect()
      if (r.bottom < -vh || r.top > 2 * vh) return
      // Banner layers start at rest and move with scroll; others move relative to the viewport centre
      const distance = el.parentElement.classList.contains('banner') ? -window.scrollY : r.top + r.height / 2 - vh / 2
      const shift = distance * el.dataset.speed
      el.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`
    })
  }
  const requestTick = () => { if (!ticking) { ticking = true; frame = requestAnimationFrame(onScroll) } }
  on(window, 'scroll', requestTick, { passive: true })
  on(window, 'resize', requestTick)
  onScroll()

  // Banner layers also follow the pointer slightly
  const bannerEl = document.querySelector('.banner')
  if (!reduceMotion) {
    on(bannerEl, 'pointermove', (e) => {
      const r = bannerEl.getBoundingClientRect()
      bannerEl.style.setProperty('--mx', ((e.clientX - r.left) / r.width - 0.5).toFixed(3))
      bannerEl.style.setProperty('--my', ((e.clientY - r.top) / r.height - 0.5).toFixed(3))
    })
    on(bannerEl, 'pointerleave', () => { bannerEl.style.setProperty('--mx', 0); bannerEl.style.setProperty('--my', 0) })
  }

  return () => {
    ac.abort()
    clearInterval(timer)
    timers.forEach(clearTimeout)
    cancelAnimationFrame(frame)
    io.disconnect()
  }
}

// ---------- Language ----------
const LANG_KEY = 'lang'
const app = document.querySelector('#app')
let noticeDismissed = false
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
