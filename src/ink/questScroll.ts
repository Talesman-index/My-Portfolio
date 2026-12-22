export function initQuestScroll(folio: HTMLElement) {
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  const roller = folio.querySelector<HTMLElement>('.quest-folio__roller--bottom')!
  let frame = 0
  let lastEdge = -1
  let lastHeight = 0

  function update() {
    frame = 0
    const { top, height } = folio.getBoundingClientRect()
    if (!height || motion.matches) return

    // Start with the two rolls touching, then expose the sheet as it enters.
    const closed = roller.offsetHeight * 1.31
    const readingEdge = innerHeight - Math.min(innerHeight * 0.25, 80 + roller.offsetHeight * 0.65)
    const travel = Math.max(0, readingEdge - closed - top)
    const opening = Math.min(1, travel / (innerHeight * 0.65))
    const edge = Math.min(height, closed + travel * (0.75 + 0.25 * opening))
    if (edge === lastEdge && height === lastHeight) return
    lastEdge = edge
    lastHeight = height

    folio.style.setProperty('--scroll-reveal', `${edge}px`)
    roller.style.setProperty('--curl-scale', String(Math.sqrt(1.65 - 0.9 * edge / height)))
    roller.style.setProperty('--rotation', `${-edge % 384}px`)
    folio.classList.add('is-unrolling')
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(update)
  }

  const observer = new ResizeObserver(schedule)
  function syncMotion() {
    if (motion.matches) {
      observer.disconnect()
      removeEventListener('scroll', schedule)
      removeEventListener('resize', schedule)
      folio.classList.remove('is-unrolling')
      lastEdge = -1
      return
    }
    observer.observe(folio)
    addEventListener('scroll', schedule, { passive: true })
    addEventListener('resize', schedule)
    update()
  }
  motion.addEventListener('change', syncMotion)
  syncMotion()
}
