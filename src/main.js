import './style.css'
import { studio, nav, banner, kickers, heroes, tiles, projects, cards, process, footnotes, footer } from './content.js'
import { illustration } from './illustrations.js'

const button = (b, variant) => {
  if (!b) return ''
  const cls = `btn btn--${variant}`
  return b.action === 'contact'
    ? `<button type="button" class="${cls}" data-open-contact>${b.label}</button>`
    : `<a class="${cls}" href="${b.href}">${b.label}</a>`
}
const buttons = (p, s) => `<div class="actions">${button(p, 'primary')}${button(s, 'secondary')}</div>`
const lines = (arr) => arr.map((l) => `<span class="line">${l}</span>`).join(' ')
const kicker = (id) => (kickers[id] ? `<span class="kicker">${kickers[id]}</span>` : '')
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

const logo = `<svg class="logo" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 21V9l9-6 9 6v12h-6v-7H9v7z" fill="currentColor"/></svg>`

document.querySelector('#app').innerHTML = `
<div class="progress" aria-hidden="true"></div>
<div class="notice" role="region" aria-label="Notice">
  <p>Now accepting new residential and commercial projects for 2027.</p>
  <div class="notice__actions">
    <button type="button" class="notice__cta" data-open-contact>Start a project</button>
    <button type="button" class="notice__close" aria-label="Dismiss notice">✕</button>
  </div>
</div>

<header class="globalnav">
  <nav class="globalnav__inner" aria-label="Main">
    <a href="#top" class="globalnav__brand" aria-label="${studio.name} home">${logo}<span>${studio.name}</span></a>
    <ul class="globalnav__links" id="nav-links">
      ${nav.map((n) => `<li><a href="${n.href}">${n.label}</a></li>`).join('')}
    </ul>
    <button type="button" class="globalnav__menu" aria-expanded="false" aria-controls="nav-links" aria-label="Menu">
      <span></span><span></span>
    </button>
  </nav>
</header>

<main id="top">
  <section class="banner">
    <div class="banner__grid" data-speed="-0.35" aria-hidden="true"></div>
    <div class="banner__orbs" data-speed="-0.2" aria-hidden="true"><span></span><span></span><span></span></div>
    <div class="banner__skyline" data-speed="-0.08" aria-hidden="true">${illustration('skyline')}</div>
    <div class="banner__content" data-speed="-0.3">
      <span class="pill">${banner.eyebrow}</span>
      <h1>${banner.title.map((t) => `<span class="line">${t}</span>`).join('')}</h1>
      <p class="banner__prompt" aria-label="We design ${banner.typed.join(', ')}.">
        <span aria-hidden="true">${banner.prompt} <span class="typed">${banner.typed[0]}</span><span class="caret"></span></span>
      </p>
      <p>${lines(banner.text)}</p>
      <div class="actions">${button(banner.cta, 'primary')}</div>
    </div>
    <span class="banner__coords" aria-hidden="true">N 32.0853° · E 34.7818°</span>
  </section>

  ${heroes.map((h) => `
  <section class="hero ${h.tone ? `tone-${h.tone}` : ''}" id="${h.id}">
    ${kicker(h.id)}
    <h2>${h.title}</h2>
    <p class="hero__text">${h.text}</p>
    ${buttons(h.primary, h.secondary)}
    <div class="hero__art" data-speed="0.06">${illustration(h.art)}</div>
  </section>`).join('')}

  <section class="grid" id="services" aria-label="Services">
    ${tiles.map((t) => `
    <article class="tile ${t.tone ? `tone-${t.tone}` : ''}">
      <h3>${t.title}</h3>
      <p>${lines(t.text)}</p>
      ${buttons(t.primary, t.secondary)}
      <div class="tile__art">${illustration(t.art)}</div>
    </article>`).join('')}
  </section>

  <section class="gallery" id="projects" aria-roledescription="carousel" aria-label="Selected projects">
    <div class="section-head">${kicker('projects')}<h2 class="section-title">${projects.heading}</h2></div>
    <div class="gallery__viewport">
      <div class="gallery__track">
        ${projects.slides.map((s, i) => `
        <figure class="slide" aria-roledescription="slide" aria-label="${i + 1} of ${projects.slides.length}" style="--a:${s.palette[0]};--b:${s.palette[1]}">
          ${illustration(s.art)}
          <figcaption><strong>${s.name}</strong><span>${s.place}</span></figcaption>
        </figure>`).join('')}
      </div>
    </div>
    <div class="gallery__controls">
      <div class="dots" role="tablist">
        ${projects.slides.map((s, i) => `<button type="button" role="tab" class="dot" aria-label="Show ${s.name}" data-index="${i}"></button>`).join('')}
      </div>
      <button type="button" class="gallery__toggle" aria-label="Pause">❚❚</button>
    </div>

    <div class="cards">
      ${cards.map((c) => `
      <a class="card card--${c.id}" href="#${c.id === 'process' ? 'process' : 'contact'}" ${c.id === 'process' ? '' : 'data-open-contact'}>
        <span class="card__label">${c.label}</span>
        <strong>${c.title}</strong>
        <span class="card__text">${c.text}</span>
        <span class="card__cta">${c.cta}</span>
      </a>`).join('')}
    </div>
  </section>

  <section class="process" id="process">
    <div class="section-head">${kicker('process')}<h2 class="section-title">How we work.</h2></div>
    <ol class="process__steps">
      ${process.map((p) => `<li><span class="process__num">${p.step}</span><h3>${p.title}</h3><p>${p.text}</p></li>`).join('')}
    </ol>
  </section>

  <section class="studio" id="studio">
    ${kicker('studio')}
    <h2>Let’s design something<br>that lasts.</h2>
    <p>${studio.address} · <a href="mailto:${studio.email}">${studio.email}</a> · <a href="tel:${studio.phone.replace(/\s/g, '')}">${studio.phone}</a></p>
    <div class="actions"><button type="button" class="btn btn--primary" data-open-contact>Book a consultation</button></div>
  </section>
</main>

<footer class="footer" id="contact">
  <div class="footer__inner">
    <div class="footnotes">${footnotes.map((f) => `<p>${f}</p>`).join('')}</div>
    <div class="footer__cols">
      ${footer.map((col) => `
      <div class="footer__col">
        <h4>${col.title}</h4>
        <ul>${col.links.map((l) => `<li><a href="#top">${l}</a></li>`).join('')}</ul>
      </div>`).join('')}
    </div>
    <p class="footer__more">More ways to reach us: visit the studio at ${studio.address} or call <a href="tel:${studio.phone.replace(/\s/g, '')}">${studio.phone}</a>.</p>
    <div class="footer__legal">
      <span>Copyright © ${new Date().getFullYear()} ${studio.name}. All rights reserved.</span>
      <ul><li><a href="#top">Privacy</a></li><li><a href="#top">Terms</a></li><li><a href="#top">Sitemap</a></li></ul>
      <span>Israel (English)</span>
    </div>
  </div>
</footer>

<dialog class="contact" aria-labelledby="contact-title">
  <form method="dialog" class="contact__form">
    <button type="button" class="contact__close" aria-label="Close">✕</button>
    <h2 id="contact-title">Book a consultation</h2>
    <p class="contact__lead">Tell us a little about your space. We reply within two working days.</p>
    <label>Name<input name="name" required autocomplete="name"></label>
    <label>Email<input name="email" type="email" required autocomplete="email"></label>
    <label>Project type
      <select name="type">
        <option>Architecture — new build</option><option>Renovation</option><option>Interior design</option><option>Commercial space</option><option>Not sure yet</option>
      </select>
    </label>
    <label>Message<textarea name="message" rows="4" placeholder="Location, size, timeline…"></textarea></label>
    <button type="submit" class="btn btn--primary btn--block">Send request</button>
    <p class="contact__done" hidden>Thank you — we’ll be in touch soon.</p>
  </form>
</dialog>
`

// Notice bar
document.querySelector('.notice__close').addEventListener('click', (e) => e.target.closest('.notice').remove())

// Mobile menu
const menuBtn = document.querySelector('.globalnav__menu')
const header = document.querySelector('.globalnav')
menuBtn.addEventListener('click', () => {
  const open = header.classList.toggle('is-open')
  menuBtn.setAttribute('aria-expanded', open)
})
document.querySelectorAll('.globalnav__links a').forEach((a) =>
  a.addEventListener('click', () => {
    header.classList.remove('is-open')
    menuBtn.setAttribute('aria-expanded', 'false')
  }),
)

// Contact dialog
const dialog = document.querySelector('.contact')
const form = dialog.querySelector('form')
document.addEventListener('click', (e) => {
  const trigger = e.target.closest('[data-open-contact]')
  if (!trigger) return
  e.preventDefault()
  form.reset()
  form.querySelector('.contact__done').hidden = true
  dialog.showModal()
})
dialog.querySelector('.contact__close').addEventListener('click', () => dialog.close())
dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close() })
form.addEventListener('submit', (e) => {
  e.preventDefault()
  form.querySelector('.contact__done').hidden = false
  setTimeout(() => dialog.close(), 1800)
})

// Carousel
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
  const offset = slide.offsetLeft - (track.parentElement.clientWidth - slide.clientWidth) / 2
  track.style.transform = `translateX(${-offset}px)`
  slides.forEach((s, n) => s.classList.toggle('is-active', n === index))
  dots.forEach((d, n) => d.setAttribute('aria-selected', n === index))
}
const schedule = () => {
  clearInterval(timer)
  if (playing) timer = setInterval(() => show(index + 1), 5000)
  toggle.textContent = playing ? '❚❚' : '▶'
  toggle.setAttribute('aria-label', playing ? 'Pause' : 'Play')
}
dots.forEach((d) => d.addEventListener('click', () => { show(+d.dataset.index); schedule() }))
slides.forEach((s, n) => s.addEventListener('click', () => { show(n); schedule() }))
toggle.addEventListener('click', () => { playing = !playing; schedule() })
window.addEventListener('resize', () => show(index))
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

// Typewriter in the banner prompt
const typed = document.querySelector('.typed')
if (!reduceMotion) {
  let word = 0
  let chars = banner.typed[0].length
  let deleting = true
  const type = () => {
    const text = banner.typed[word]
    chars += deleting ? -1 : 1
    typed.textContent = text.slice(0, chars)
    let delay = deleting ? 45 : 110
    if (!deleting && chars === text.length) { deleting = true; delay = 1800 }
    else if (deleting && chars === 0) { deleting = false; word = (word + 1) % banner.typed.length; delay = 350 }
    setTimeout(type, delay)
  }
  setTimeout(type, 2600)
}

// Scroll progress + parallax: each [data-speed] element shifts by speed × distance scrolled
const progressBar = document.querySelector('.progress')
const layers = [...document.querySelectorAll('[data-speed]')]
let ticking = false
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
const requestTick = () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll) } }
window.addEventListener('scroll', requestTick, { passive: true })
window.addEventListener('resize', requestTick)
onScroll()

// Banner layers also follow the pointer slightly
const bannerEl = document.querySelector('.banner')
if (!reduceMotion) {
  bannerEl.addEventListener('pointermove', (e) => {
    const r = bannerEl.getBoundingClientRect()
    bannerEl.style.setProperty('--mx', ((e.clientX - r.left) / r.width - 0.5).toFixed(3))
    bannerEl.style.setProperty('--my', ((e.clientY - r.top) / r.height - 0.5).toFixed(3))
  })
  bannerEl.addEventListener('pointerleave', () => { bannerEl.style.setProperty('--mx', 0); bannerEl.style.setProperty('--my', 0) })
}
