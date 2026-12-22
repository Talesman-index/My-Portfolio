// Illuminated quest map intro: traces the route across project landmarks to the keep.
export function prepareQuest(map: HTMLElement) {
  const skip = document.querySelector<HTMLButtonElement>('.intro__skip')
  let ready = false
  let elapsed = false
  let skipped = false
  let started = false

  function begin() {
    if (started) return
    started = true
    skip?.removeEventListener('click', finish)
    document.dispatchEvent(
      new CustomEvent('quest:start', { detail: { skipped: true } }),
    )
    if (skipped) return map.remove()
    map.classList.add('quest-arrived')
    const exit = map.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: 680,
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

  skip?.addEventListener('click', finish)
  window.setTimeout(() => {
    elapsed = true
    if (ready) begin()
  }, 2650)
  document.addEventListener(
    'quest:ready',
    () => {
      ready = true
      if (skipped || elapsed) begin()
    },
    { once: true },
  )
}
