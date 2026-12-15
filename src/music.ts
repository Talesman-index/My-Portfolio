export function initMusic(fr: boolean) {
  const audio = new Audio()
  audio.loop = true
  audio.volume = 0.22
  audio.preload = 'none'
  audio.src = '/quest/estampie.mp3'
  const button = document.createElement('button')
  button.type = 'button'
  button.className = 'music-toggle'
  button.innerHTML =
    '<span aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span><span></span>'
  document.body.append(button, audio)
  const key = 'talesman-music'
  let enabled = true
  let position = 0
  try {
    enabled = localStorage.getItem(key) !== 'off'
    position = Number(sessionStorage.getItem(key)) || 0
  } catch {}
  if (position > 0) audio.currentTime = position
  function update() {
    const playing = !audio.paused && !audio.error
    button.setAttribute('aria-pressed', String(playing))
    button.setAttribute(
      'aria-label',
      fr ? 'Musique médiévale' : 'Medieval music',
    )
    button.title = fr
      ? playing
        ? 'Couper la musique'
        : 'Activer la musique'
      : playing
        ? 'Turn music off'
        : 'Turn music on'
    button.lastElementChild!.textContent =
      (fr ? 'Son ' : 'Sound ') + (playing ? 'on' : 'off')
  }
  function play() {
    if (enabled && audio.paused) void audio.play().catch(update)
  }
  button.onclick = () => {
    enabled = audio.paused
    if (enabled) play()
    else audio.pause()
    try {
      localStorage.setItem(key, enabled ? 'on' : 'off')
    } catch {}
    update()
  }
  function unlock(event: Event) {
    if (!button.contains(event.target as Node)) play()
  }
  audio.onplaying = () => {
    document.removeEventListener('click', unlock)
    document.removeEventListener('keydown', unlock)
    update()
  }
  audio.onpause = audio.onerror = update
  document.addEventListener('click', unlock)
  document.addEventListener('keydown', unlock)
  window.addEventListener('pagehide', () => {
    try {
      sessionStorage.setItem(key, String(audio.currentTime))
    } catch {}
    audio.pause()
  })
  window.addEventListener('pageshow', (event) => {
    if (!event.persisted) return
    try {
      enabled = localStorage.getItem(key) !== 'off'
      audio.currentTime = Number(sessionStorage.getItem(key)) || 0
    } catch {}
    play()
  })
  update()
  play()
}
