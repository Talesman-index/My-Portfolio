// Drive the ink, rider's position and camera from one distance along the route.
export function prepareQuest(map: HTMLElement) {
  const skip = document.querySelector<HTMLButtonElement>('.intro__skip')!
  const trail = map.querySelector<SVGPathElement>('#trail')!
  const route = map.querySelector<SVGUseElement>('.quest-route')!
  const marker = map.querySelector<SVGGElement>('.quest-marker')!
  const chart = map.querySelector<SVGSVGElement>('svg')!
  const length = trail.getTotalLength()
  const clamp = (x: number) => Math.min(1, Math.max(0, x))
  const smooth = (x: number) => x * x * (3 - 2 * x)
  const compact = matchMedia('(max-width: 650px)')
  const start = performance.now()
  let ready = false
  let skipped = false
  let frame = 0

  function begin() {
    cancelAnimationFrame(frame)
    skip.removeEventListener('click', finish)
    document.dispatchEvent(
      new CustomEvent('quest:start', { detail: { skipped } }),
    )
    if (skipped) return map.remove()
    map.classList.add('quest-arrived')
    const exit = map.animate([{ opacity: 1, offset: 0.18 }, { opacity: 0 }], {
      duration: 1250,
      easing: 'ease-in-out',
      fill: 'forwards',
    })
    exit.finished.finally(() => map.remove())
  }

  function finish(event: MouseEvent) {
    event.stopImmediatePropagation()
    skipped = true
    if (ready) begin()
  }

  function tick(now: number) {
    const time = (now - start) / 1000
    const progress = clamp((time - 0.85) / 2.85)
    const distance = 0.4 * progress + 0.6 * smooth(progress)
    const point = trail.getPointAtLength(length * distance)
    const ahead = trail.getPointAtLength(length * distance + 8)
    const behind = trail.getPointAtLength(length * distance - 8)
    const heading = ahead.x < behind.x ? -1 : 1
    marker.setAttribute(
      'transform',
      'translate(' + point.x + ' ' + point.y + ') scale(' + heading + ' 1)',
    )
    route.style.strokeDashoffset = String(1 - distance)
    const pan = smooth(clamp(time / 1.25))
    const arrival = smooth(clamp((time - 3.25) / 1.1))
    const zoom = 1 + (compact.matches ? 0.55 : 0.22) * pan + 0.16 * arrival
    const follow = (compact.matches ? 0.82 : 0.43 + arrival * 0.13) * pan
    const x = ((300 - point.x) * follow * zoom) / 6
    const y = ((134 - point.y) * pan * zoom) / 10 + arrival * 8
    chart.style.transform =
      'translate(' + x + '%, ' + y + '%) scale(' + zoom + ')'
    if (ready && (skipped || time >= 4.18)) return begin()
    frame = requestAnimationFrame(tick)
  }
  skip.addEventListener('click', finish)
  document.addEventListener(
    'quest:ready',
    () => {
      ready = true
    },
    { once: true },
  )
  tick(start)
}
