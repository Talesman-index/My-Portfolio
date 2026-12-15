import french from './fr.json'

type Language = 'fr' | 'en'
function preference(): Language {
  const requested = new URLSearchParams(location.search).get('lang')
  if (requested === 'en' || requested === 'fr') {
    try {
      localStorage.setItem('portfolio-language', requested)
    } catch {}
    return requested
  }
  try {
    const saved = localStorage.getItem('portfolio-language')
    if (saved === 'fr' || saved === 'en') return saved
  } catch {}
  return navigator.language.startsWith('fr') ? 'fr' : 'en'
}

export const language = preference()
export const fr = language === 'fr'
const translations: Record<string, string> = french
export const translate = (text: string) =>
  fr ? (translations[text] ?? text) : text
export function localizedUrl(path: string, lang: Language = language) {
  const url = new URL(path, location.href)
  url.searchParams.set('lang', lang)
  return (url.pathname.replace(/\/+$/, '') || '/') + url.search + url.hash
}

export function localize(content: DocumentFragment) {
  document.documentElement.lang = language
  if (fr) {
    const walker = document.createTreeWalker(content, NodeFilter.SHOW_TEXT)
    while (walker.nextNode()) {
      const node = walker.currentNode
      const value = node.nodeValue!
      const key = value.trim()
      if (key && translations[key])
        node.nodeValue = value.replace(key, translations[key])
    }
    for (const attr of ['aria-label', 'alt', 'data-tip']) {
      content
        .querySelectorAll('[' + attr + ']')
        .forEach((el) =>
          el.setAttribute(attr, translate(el.getAttribute(attr)!)),
        )
    }
    content
      .querySelectorAll<HTMLInputElement>('input[name=topic]')
      .forEach((input) => (input.value = translate(input.value)))
  }
  content
    .querySelectorAll<HTMLAnchorElement>('a[href^="/"]:not([download])')
    .forEach((link) => {
      const path = link.getAttribute('href')!
      link.href =
        path.startsWith('/#') && location.pathname === '/'
          ? path.slice(1)
          : localizedUrl(path)
    })
  for (const selector of ['.site-header', '.menu__foot']) {
    const group = document.createElement('div')
    group.className = 'locale'
    group.setAttribute('role', 'group')
    group.setAttribute('aria-label', fr ? 'Langue' : 'Language')
    for (const code of ['fr', 'en'] as const) {
      const option = document.createElement('button')
      option.type = 'button'
      option.lang = code
      option.textContent = code.toUpperCase()
      option.setAttribute('aria-label', code === 'fr' ? 'Français' : 'English')
      option.setAttribute('aria-pressed', String(code === language))
      option.onclick = () => {
        if (code === language) return
        const target = new URL(
          localizedUrl(location.href, code),
          location.origin,
        )
        target.searchParams.delete('intro')
        location.assign(target.href)
      }
      group.append(option)
    }
    content.querySelector(selector)!.append(group)
  }
}
