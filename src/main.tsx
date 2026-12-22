/// <reference types="vite/client" />
import { buildRibbons } from './ink/ribbon'
import home from './home.html?raw'
import { localize, localizedUrl, translate, fr } from './ink/language'
import { legacy, pageFor, collections } from './ink/pages'
import './home.css'
import './quest.css'
import './studies.css'
import './ambience.css'
import { initMusic } from './music'
import { prepareQuest } from './questIntro'
import { initQuestScroll } from './ink/questScroll'

const root = document.getElementById('root')!
const assets = '/ink/assets/'
function style(name: string) {
  return new Promise<void>((resolve, reject) => {
    const link = document.createElement('link')
    link.rel = 'stylesheet'
    link.href = assets + name + '.css'
    link.onload = () => resolve()
    link.onerror = reject
    document.head.append(link)
  })
}
function redirectLegacy() {
  const key = location.hash.slice(1)
  if (
    location.pathname === '/' &&
    Object.prototype.hasOwnProperty.call(legacy, key)
  ) {
    location.replace(localizedUrl(legacy[key]))
    return true
  }
  return false
}
async function render() {
  if (redirectLegacy()) return
  addEventListener('hashchange', redirectLegacy)
  const page = pageFor(location.pathname)
  const css = [style('ink-button-Dw0M9vC9')]
  const template = document.createElement('template')
  template.innerHTML = home
  const content = template.content
  if (page) {
    css.push(style(page.css))
    document.documentElement.classList.add(page.htmlClass)
    document.body.className = page.body
    document.title =
      translate(page.title) + ' — Sacca Dafia · Talesman Webcraft'
    document.querySelector<HTMLLinkElement>('link[rel=canonical]')!.href =
      'https://www.talesman.space' + location.pathname
    const original = content.querySelector('main')!
    const inner = document.createElement('template')
    inner.innerHTML = page.html
    const main = inner.content.querySelector('main')!
    page.init?.(main)
    if (page.body !== 'ep') main.append(original.querySelector('.contact')!)
    original.replaceWith(main)
    content.querySelector('.page-leaves')?.remove()
    for (const name of page.htmlClass === 'erga-page'
      ? ['erga__grain', 'erga__petals']
      : page.htmlClass === 'case-page'
        ? ['case__grain']
        : []) {
      const layer = document.createElement('div')
      layer.className = name
      layer.setAttribute('aria-hidden', 'true')
      main.before(layer)
    }
    content.querySelectorAll('header a,.menu a').forEach((link) => {
      link.removeAttribute('aria-current')
      if (link.getAttribute('href')?.replace(/\/+$/, '') === location.pathname.replace(/\/+$/, ''))
        link.setAttribute('aria-current', 'page')
    })
    if (page.body === 'ep' && innerHeight > innerWidth) {
      document.documentElement.classList.add('ep-mob')
      document.documentElement.classList.toggle('ep-tab', innerWidth >= 600)
    }
  }
  if (!page) {
    collections(content)
    buildRibbons(content)
    document.title = fr
      ? 'Sacca Dafia · Talesman Webcraft — Designer produit et web'
      : 'Sacca Dafia · Talesman Webcraft — Product & Web Designer'
  }
  localize(content)
  await Promise.all(css)
  root.replaceWith(content)
  const folio = document.querySelector<HTMLElement>('.quest-folio')
  if (folio) initQuestScroll(folio)
  initMusic(fr)
  initBackToTop()
  const map = document.querySelector<HTMLElement>('.quest-map')
  if (map && document.documentElement.classList.contains('intro-on')) {
    prepareQuest(map)
  } else map?.remove()
  const motion = document.createElement('script')
  motion.type = 'module'
  motion.src = assets + (page?.js || 'main-CMd5I5oI') + '.js'
  motion.onload = async () => {
    if (!page) {
      await new Promise<void>((resolve) => {
        const animations = document.createElement('script')
        animations.type = 'module'
        animations.src = '/ink/folio.js'
        animations.onload = animations.onerror = () => resolve()
        document.body.append(animations)
      })
    }
    const hash = location.hash.slice(1)
    if (!hash || hash === 'top') return
    await document.fonts.ready
    const target = document.getElementById(hash)
    if (!target) return
    const jump = () =>
      requestAnimationFrame(() => target.scrollIntoView({ block: 'start' }))
    const html = document.documentElement
    if (!html.classList.contains('is-veiled')) return jump()
    const observer = new MutationObserver(() => {
      if (!html.classList.contains('is-veiled')) {
        observer.disconnect()
        jump()
      }
    })
    observer.observe(html, { attributes: true, attributeFilter: ['class'] })
  }
  document.body.append(motion)
}
function initBackToTop() {
  const button = document.createElement('button')
  const label = fr ? 'Retour en haut' : 'Back to top'
  button.type = 'button'
  button.className = 'back-to-top'
  button.setAttribute('aria-label', label)
  button.title = label
  button.hidden = true
  const arrow = document.createElement('span')
  arrow.setAttribute('aria-hidden', 'true')
  button.append(arrow)
  document.body.append(button)

  const updateVisibility = () => {
    button.hidden = window.scrollY < window.innerHeight * 0.65
  }
  window.addEventListener('scroll', updateVisibility, { passive: true })
  window.addEventListener('resize', updateVisibility)
  updateVisibility()

  button.addEventListener('click', () => {
    const heading = document.querySelector<HTMLElement>('main h1')
    if (heading) {
      heading.tabIndex = -1
      heading.focus({ preventScroll: true })
    }
    const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'instant' : 'smooth' })
  })
}

void render()
