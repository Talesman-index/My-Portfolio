// Use the same ink reveal, easing and scroll controller as the other chapters.
import {
  g as gsap,
  S as ScrollTrigger,
  m as reveal,
  r as prepareText,
  W as timing,
  T as reverseSpeed,
} from './assets/ink-button-D82X6k-w.js'
const all = (selector) => document.querySelectorAll(selector)
function onScroll(element, timeline, start = 'top 85%') {
  ScrollTrigger.create({
    trigger: element,
    start,
    onEnter: () => timeline.timeScale(1).play(),
    onLeaveBack: () => timeline.timeScale(reverseSpeed).reverse(),
  })
}

function animateText() {
  const intro = prepareText(all('.about-me p'))
  reveal(document.querySelector('.about-me h2'), {
    start: 'top 82%',
    add: (timeline, at) => intro(timeline, at + timing.text),
  })
  for (const heading of all('.collections h2,.folio-heading h2'))
    reveal(heading)
  for (const row of all('.career article')) {
    const body = prepareText(row.querySelectorAll('p'))
    reveal(row.querySelector('h3'), {
      trigger: row,
      start: 'top 80%',
      add: (timeline, at) => body(timeline, at + 0.15),
    })
  }
  for (const name of all('.offer-name,.collection-title')) {
    reveal(name, { trigger: name.closest('summary,a'), start: 'top 89%' })
  }
}

function animateArt() {
  for (const art of all('.folio-art,.about-me figure,.collections a img')) {
    const compact = art.matches('.offer-tool,.collections a img')
    const enter = gsap.timeline({ paused: true }).fromTo(
      art,
      { y: compact ? 36 : 90, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.3,
        ease: 'reveal',
        clearProps: 'transform,opacity',
      },
    )
    onScroll(
      art.parentElement.matches('article,figure,a,summary')
        ? art.parentElement
        : art,
      enter,
      'top 96%',
    )
    if (compact) continue
    const image = art.querySelector('img')

    const drift = art.matches('.collection-scene') ? 13 : 6
    gsap.fromTo(
      image,
      { yPercent: drift },
      {
        yPercent: -drift,
        ease: 'none',
        scrollTrigger: {
          trigger: art,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.75,
        },
      },
    )
  }
}

const animated = !matchMedia('(prefers-reduced-motion: reduce)').matches
for (const row of all('.career article,.offers details,.collections a')) {
  const rule = document.createElement('span')
  rule.className = 'folio-rule'
  rule.setAttribute('aria-hidden', 'true')
  // Keep summary first for native disclosure controls.
  const holder = row.querySelector('summary') || row
  holder.append(rule)
  if (animated)
    onScroll(
      row,
      gsap
        .timeline({ paused: true })
        .from(rule, { scaleX: 0, duration: 1.2, ease: 'dad' }),
    )
}
for (const details of all('.offers details')) {
  details.addEventListener('toggle', () => {
    if (animated && details.open) {
      gsap.fromTo(
        details.querySelectorAll('p,li,a'),
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.06,
          duration: 0.65,
          ease: 'reveal',
          overwrite: true,
          clearProps: 'opacity,transform',
        },
      )
    }
    ScrollTrigger.refresh()
  })
}
if (animated) {
  await document.fonts.ready
  animateText()
  animateArt()
  for (const tool of all('.offer-tool img')) {
    const summary = tool.closest('summary')
    const tilt = gsap.quickTo(tool, 'rotation', {
      duration: 0.6,
      ease: 'power2.out',
    })
    summary.addEventListener('pointerenter', () => tilt(-9))
    summary.addEventListener('pointerleave', () => tilt(0))
  }
  for (const mark of all('.chapter-mark')) {
    onScroll(
      mark,
      gsap
        .timeline({ paused: true })
        .from(mark, { opacity: 0, scale: 0.84, duration: 1.1, ease: 'reveal' }),
    )
  }
  ScrollTrigger.refresh()
}

if (animated)
  for (const passage of all('.passage')) {
    const line = passage.querySelector('.silk-line')
    const cut = passage.querySelector('.silk-cut')
    const roll = passage.querySelector('.silk-roll')
    const length = line.getTotalLength()
    const cloth = { distance: 0 }
    function draw() {
      const point = line.getPointAtLength(cloth.distance * length)
      cut.setAttribute('width', point.x + 110)
      roll.setAttribute(
        'transform',
        'translate(' + point.x + ' ' + point.y + ')',
      )
    }
    draw()
    gsap
      .timeline({
        scrollTrigger: {
          trigger: passage,
          start: 'top 65%',
          end: 'bottom 60%',
          scrub: 0.18,
        },
      })
      .to(cloth, { distance: 1, duration: 1, ease: 'none', onUpdate: draw }, 0)
      .from(
        passage.querySelector('.work-card'),
        { y: 42, opacity: 0, duration: 0.31, ease: 'power2.out' },
        0.04,
      )
  }
