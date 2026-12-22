import { projectGallery } from './gallery'
import { caseStudiesData, type CaseStudyId } from '../caseStudiesData'
import portfolio from './portfolio.html?raw'
import profile from './profile.html?raw'
import skills from './skills.html?raw'
import skill from './skill.html?raw'
import contact from './contact.html?raw'
import study from './case.html?raw'

import { language, fr, translate } from './language'
const projects = caseStudiesData[language]
const ids: CaseStudyId[] = [
  'thobix',
  'asset-iq',
  'ehadj',
  'beans',
  'vortex',
  'sport-advisor',
  'truvox',
  'tavares',
  'strategy-arena',
  'dolce-riviera',
]
const categories = [
  'food',
  'tech',
  'tech',
  'shop',
  'health',
  'health',
  'food',
  'food',
  'tech',
  'stay',
]
const years = [2026, 2026, 2026, 2025, 2024, 2024, 2025, 2025, 2026, 2025]
const disciplines = [
  {
    slug: 'product-design',
    name: 'Product design',
    art: 'compass',
    place: 'stick',
    examples: [1, 2, 3, 4],
    lead: 'I trace how people actually work and define the clearest path from a problem to a decision.',
    focus: 'Workflows that fit the job',
    example:
      'A technician looking for a service record should be able to start with the equipment in front of them. In Asset IQ, scanning its QR code opens that record.',
    method:
      'I map roles, permissions and exceptions before drawing screens. Then I test whether someone can finish the task with the information they have.',
    question: 'How do you decide what to build first?',
    answer:
      'I start with the task people repeat most often and the point where they get stuck. We prototype that path first.',
  },
  {
    slug: 'ui-ux-design',
    name: 'UI/UX design',
    art: 'quill',
    place: 'brush',
    examples: [2, 5, 4, 3],
    lead: 'I turn field insights into intuitive flows and clickable prototypes tested before anything is built.',
    focus: 'A clear next step',
    example:
      'In eHadj, several teams work on the same application. The status needs to tell each person what has already been checked and who acts next.',
    method:
      'I connect wireframes in Figma, watch someone complete the task, and adjust the labels and screen order before refining the visual details.',
    question: 'Can I test the design before development?',
    answer:
      'Yes. A clickable Figma prototype lets you walk through the main interactions on a phone or desktop.',
  },
  {
    slug: 'web-design',
    name: 'Web design',
    art: 'scroll',
    place: 'paper',
    examples: [0, 7, 9, 6],
    lead: 'I design and build expressive, responsive websites tailored to each brand’s voice and rhythm.',
    focus: 'Let the work set the pace',
    example:
      'A photographer’s portfolio needs space to look. For Thobix Eclou, the viewfinder gives each image a moment of its own.',
    method:
      'I start with real photographs and copy. I test the layout at small and large sizes, then prototype transitions around the work.',
    question: 'How do you approach mobile?',
    answer:
      'I check the content order, image crops and touch interactions on narrow screens while the layout is still easy to change.',
  },
  {
    slug: 'design-systems',
    name: 'Design systems',
    art: 'shield',
    place: 'stone',
    examples: [1, 2, 3, 8],
    lead: 'I organize reusable components, tokens and states so every screen stays consistent as the product grows.',
    focus: 'One vocabulary for the team',
    example:
      'When a dashboard and a mobile view show the same status, the wording, color and meaning should agree across both.',
    method:
      'I audit existing screens, group repeated patterns and define tokens, variants and interaction states. Each component gets an example in context.',
    question: 'Can you work with an existing library?',
    answer:
      'Yes. I check which components the team already uses and consolidate duplicates before introducing new patterns.',
  },
]
const route = (id: CaseStudyId) => '/portfolio/' + id + '/'
const thumb = (id: CaseStudyId) => '/ink/erga/work/' + id + '-w1080.webp'
const el = (parent: ParentNode, selector: string) =>
  parent.querySelector<HTMLElement>(selector)!
function put(parent: ParentNode, selector: string, value: string) {
  el(parent, selector).textContent = value
}
function exampleLinks(parent: HTMLElement, indexes: number[]) {
  for (const index of indexes) {
    const id = ids[index],
      link = document.createElement('a')
    link.href = route(id)
    link.textContent = projects[id].title
    parent.appendChild(document.createElement('li')).append(link)
  }
}
function gallery(main: HTMLElement) {
  const sample = el(main, '.erga-scene__card')
  ids.forEach((id, index) => {
    const item = sample.cloneNode(true) as HTMLElement
    const data = projects[id]
    item.dataset.kind = categories[index]
    item.querySelector('a')!.href = route(id)
    put(item, 'h2', data.title)
    put(item, 'p', data.label)
    put(item, 'b', ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'][index])
    put(item, 'time', String(years[index]))
    item.querySelector('img')!.src = thumb(id)
    sample.before(item)
  })
  sample.remove()
}
const projectIllustrations: Record<CaseStudyId, string> = {
  thobix: '/quest/camera-obscura.webp',
  'asset-iq': '/quest/asset-surveyor.webp',
  ehadj: '/quest/pilgrim-itinerary.webp',
  beans: '/quest/guild-ledger.webp',
  vortex: '/quest/research-spyglass.webp',
  'sport-advisor': '/quest/compass.webp',
  truvox: '/quest/sealed-letter.webp',
  tavares: '/quest/quill.webp',
  'strategy-arena': '/quest/shield.webp',
  'dolce-riviera': '/quest/open-gate.webp',
}
const websiteIds = new Set<CaseStudyId>([
  'thobix',
  'truvox',
  'tavares',
  'strategy-arena',
  'dolce-riviera',
])
function project(main: HTMLElement, id: CaseStudyId) {
  const index = ids.indexOf(id),
    next = ids[(index + 1) % ids.length]
  const data = projects[id]
  const heroArt = main.querySelector<HTMLImageElement>('.case-hero__art')
  if (heroArt) heroArt.src = projectIllustrations[id]
  put(main, '.study-jump', fr ? 'Découvrir le projet' : 'Explore the project')
  put(
    main,
    '.case-hero__kind',
    String(index + 1).padStart(2, '0') +
      '  /  ' +
      ids.length +
      '   ·   ' +
      data.label,
  )
  put(main, '.case-hero__display', data.title)
  put(main, '.case-hero__lede', data.subtitle)
  const facts = main.querySelectorAll('dd')
  facts[0].textContent = data.label
  facts[1].textContent = websiteIds.has(id) ? 'Antigravity, Figma, Framer' : 'Figma'
  facts[2].textContent = String(years[index])
  const site = main.querySelector<HTMLAnchorElement>('.case-facts__site')!
  if (data.externalLink) {
    site.href = data.externalLink
    site.firstChild!.textContent =
      data.ctaLabel || (site.href.includes('behance') ? 'Behance' : 'Live site')
  } else site.remove()
  const mainImage = main.querySelector<HTMLImageElement>('.case-shot--wide img')!
  mainImage.src = data.bgImage
  mainImage.alt = data.title
  const parts = main.querySelectorAll('.case-part')
  const headings = fr
    ? ['Le contexte', 'La conception', 'Les résultats']
    : ['The brief', 'Design decisions', 'The outcome']
  const itinerary = el(main, '.quest-stops')
  if (fr) itinerary.setAttribute('aria-label', 'Itinéraire de la quête')
  itinerary.querySelectorAll('a').forEach((link, i) => {
    link.textContent = headings[i]
  })
  parts.forEach((part, i) => {
    part.setAttribute('data-chapter', ['I', 'II', 'III'][i])
    put(
      part,
      'h2',
      [data.contextTitle, data.solutionTitle, undefined][i] || headings[i],
    )
    if (fr) put(part, '.label', ['LE PROBLÈME', 'MON APPROCHE', 'IMPACT'][i])
  })
  function paragraph(i: number, text?: string, title?: string) {
    if (!text && !title) return
    const body = el(parts[i], '.case-part__body')
    if (title) {
      const heading = document.createElement('h3')
      heading.textContent = title
      body.append(heading)
    }
    if (text) {
      const p = document.createElement('p')
      p.textContent = text
      body.append(p)
    }
  }
  paragraph(0, data.context)
  paragraph(0, data.problem, data.problemTitle)
  paragraph(0, data.challenge, data.challengeTitle)
  paragraph(1, data.solution)
  paragraph(1, data.uxSolutions)
  for (const decision of data.decisions || [])
    paragraph(1, decision.desc + ' ' + decision.why, decision.title)
  for (const feature of data.features) paragraph(1, feature.desc, feature.title)
  paragraph(2, data.insight)
  const results = document.createElement('ul')
  results.className = 'study-results'
  const leadingMetric = /^(?:(Plus de|Over) )?(\d+\s*%|\d+) (.+)$/
  const metric = data.impact.findIndex((text) => leadingMetric.test(text))
  const impacts = [...data.impact]
  if (metric > 0) impacts.unshift(...impacts.splice(metric, 1))
  for (const [index, impact] of impacts.entries()) {
    const li = document.createElement('li')
    const match = index === 0 && impact.match(leadingMetric)
    if (match) {
      const [, qualifier, value, description] = match
      const number = document.createElement('strong')
      if (qualifier) {
        const prefix = document.createElement('small')
        prefix.textContent = qualifier + ' '
        number.append(prefix)
      }
      number.append(value.replace(' ', '\u202f'))
      const caption = document.createElement('span')
      caption.textContent = description
      li.append(number, ' ', caption)
    } else li.textContent = impact
    results.append(li)
  }
  if (results.childElementCount)
    el(parts[2], '.case-part__body').append(results)
  paragraph(2, data.conclusion)
  const sample = el(main, '.case-media')
  const images = new Set([
    data.contextImg,
    data.challengeImg,
    data.dashboardImg,
    data.interfaceImg,
  ])
  images.delete(data.bgImage)
  let i = 0
  for (const src of images)
    if (src) {
      const media = sample.cloneNode(true) as HTMLElement
      const img = media.querySelector('img')!
      img.src = src
      img.alt = data.title + ' · ' + (i + 1)
      img.onload = () =>
        img.parentElement!.style.setProperty(
          '--ar',
          String(img.naturalWidth / img.naturalHeight),
        )
      const anchor = parts[Math.min(i, 2)]
      const previous = anchor.nextElementSibling
      if (i > 2 && previous?.classList.contains('case-media'))
        previous.after(media)
      else anchor.after(media)
      i++
    }
  sample.remove()
  projectGallery(main, data.title)
  if (fr) {
    main.lang = 'fr'
    main
      .querySelectorAll('dt')
      .forEach((node, i) => (node.textContent = ['RÔLE', 'OUTILS', 'ANNÉE'][i]))
    put(main, '.case-next__meta span:first-child', 'PROJET SUIVANT')
  }
  put(main, '.case-next__name', projects[next].title)
  put(main, '.case-next__meta span:last-child', projects[next].label)
  main.querySelector<HTMLAnchorElement>('.case-next__link')!.href =
    route(next) + (fr ? '?lang=fr' : '')
}
function serviceList(main: HTMLElement) {
  main.querySelectorAll<HTMLElement>('.ht-tool').forEach((tool, i) => {
    const d = disciplines[i],
      url = '/skills/' + d.slug + '/'
    tool.querySelectorAll('a').forEach((a) => (a.href = url))
    put(tool, 'h3 a', d.name)
    put(tool, 'p', d.lead)
    exampleLinks(el(tool, '.ht-proof'), d.examples)
  })
}
function service(main: HTMLElement, d: (typeof disciplines)[number]) {
  const [a, ...rest] = translate(d.name).split(' ')
  const b = rest.join(' ')
  put(main, '.sk-line--a', a)
  put(main, '.sk-line--b', b)
  put(main, '.sk-kw', 'by Sacca Dafia')
  put(main, '.sk-crumb li:last-child', d.name.toUpperCase())
  put(main, '.sk-lead', d.lead)
  put(main, '.sk-foot--r span', 'THE ' + d.art.toUpperCase())
  const tool = main.querySelector<HTMLImageElement>('.sk-tool')!
  tool.src = '/quest/' + d.art + '.webp'
  tool.dataset.place = d.place
  put(main, '.sk-what__title', d.focus)
  put(main, '.sk-what__p1', d.example)
  put(main, '.sk-what__p2', projects[ids[d.examples[0]]].insight)
  put(main, '.sk-how__col p', d.method)
  put(
    main,
    '.sk-works__head p',
    'Explore the projects and the decisions behind each interface.',
  )
  const sample = el(main, '.sk-list li')
  d.examples.forEach((index, i) => {
    const id = ids[index],
      item = sample.cloneNode(true) as HTMLElement
    const link = item.querySelector('a')!
    link.href = route(id)
    link.dataset.shot = id
    put(item, '.sk-list__name', projects[id].title)
    put(item, '.sk-list__line', projects[id].subtitle)
    sample.before(item)
    const image = main.querySelectorAll<HTMLImageElement>('.sk-shot img')[i]
    if (image) {
      image.src = thumb(id)
      image.alt = projects[id].title
    }
  })
  sample.remove()
  put(main, '.sk-faq__title', 'Questions about ' + d.name)
  const faq = el(main, 'details')
  ;[
    [d.question, d.answer],
    [
      'What should I send you?',
      'A short description of the people you want to reach, the task they need to complete and any existing screens.',
    ],
    [
      'How do we start?',
      'Send me a note through the contact page or book a 30-minute call to walk through the project.',
    ],
  ].forEach(([q, a], i) => {
    const row = faq.cloneNode(true) as HTMLElement
    row.toggleAttribute('open', i === 0)
    put(row, 'summary span', q)
    put(row, '.sk-a p', a)
    faq.before(row)
  })
  faq.remove()
}
function form(main: HTMLElement) {
  const form = main.querySelector('form')!
  form.addEventListener('submit', (event) => {
    event.preventDefault()
    const data = new FormData(form)
    const body =
      data.get('message') + '\n\n' + data.get('name') + '\n' + data.get('email')
    location.href =
      'mailto:dafiashalom@gmail.com?subject=' +
      encodeURIComponent(String(data.get('topic'))) +
      '&body=' +
      encodeURIComponent(body)
  })
}
export const legacy: Record<string, string> = {
  cv: '/profile/',
  experiences: '/#experience',
  projects: '/portfolio/',
  'all-projects': '/portfolio/',
  ...Object.fromEntries(ids.map((id) => [id, route(id)])),
}
export function pageFor(path: string) {
  const [, section, slug] = path.split('/')
  const id = ids.find((item) => item === slug)
  const d = disciplines.find((item) => item.slug === slug)
  if (section === 'portfolio' && id)
    return {
      html: study,
      title: projects[id].title,
      css: 'work-1p_771xo',
      js: 'work-3_YTw0wN',
      htmlClass: 'case-page',
      body: '',
      init: (main: HTMLElement) => project(main, id),
    }
  if (section === 'portfolio')
    return {
      html: portfolio,
      title: 'Work',
      css: 'erga-BDZoZDNf',
      js: 'erga-CxuoG6_e',
      htmlClass: 'erga-page',
      body: '',
      init: gallery,
    }
  if (section === 'profile')
    return {
      html: profile,
      title: 'Profile',
      css: 'profil-Cc7ha0ky',
      js: 'profil-CT8Lxt2l',
      htmlClass: 'cv-page',
      body: 'cv',
    }
  if (section === 'skills' && d)
    return {
      html: skill,
      title: d.name,
      css: 'skill-BZwufTtT',
      js: 'skill-e2l3xxM5',
      htmlClass: 'sk-page',
      body: 'sk',
      init: (main: HTMLElement) => service(main, d),
    }
  if (section === 'skills')
    return {
      html: skills,
      title: 'Methodology',
      css: 'deksiotites-BjU5m19L',
      js: 'deksiotites-BKr9hgKs',
      htmlClass: 'hub-page',
      body: 'ht',
      init: serviceList,
    }
  if (section === 'contact')
    return {
      html: contact,
      title: 'Contact',
      css: 'epikoinonia-BC6MLFr8',
      js: 'epikoinonia-BsKNfCsD',
      htmlClass: 'ep-page',
      body: 'ep',
      init: form,
    }
}

export function collections(root: DocumentFragment) {
  for (const [selector, indexes] of [
    ['#products-saas', [1, 2, 3]],
    ['#featured-works', [0, 5, 9, 8]],
  ] as const) {
    const section = el(root, selector)
    for (const index of indexes) {
      const id = ids[index]
      const link = document.createElement('a')
      link.className = 'collection-link'
      link.href = route(id)
      const img = document.createElement('img')
      img.src = thumb(id)
      img.loading = 'lazy'
      img.alt = ''
      const title = document.createElement('span')
      title.className = 'collection-title'
      title.textContent = projects[id].title
      const arrow = document.createElement('span')
      arrow.className = 'collection-link__arrow'
      arrow.setAttribute('aria-hidden', 'true')
      arrow.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M7 7h10v10"/></svg>'
      link.append(img, title, arrow)
      section.append(link)
    }
  }
}
