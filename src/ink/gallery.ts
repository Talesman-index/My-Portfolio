import { fr } from './language'

export function projectGallery(main: HTMLElement, title: string) {
  const shots = Array.from(
    main.querySelectorAll<HTMLImageElement>('.case-shot img'),
  )
  const dialog = document.createElement('dialog')
  dialog.className = 'study-viewer'
  dialog.setAttribute('aria-label', title)
  dialog.setAttribute('data-lenis-prevent', '')
  dialog.innerHTML = `
    <div class="study-bar">
      <span aria-live="polite"></span>
      <button type="button" aria-label="${fr ? 'Image précédente' : 'Previous image'}">←</button>
      <button type="button" aria-label="${fr ? 'Image suivante' : 'Next image'}">→</button>
      <button type="button" autofocus aria-label="${fr ? 'Fermer' : 'Close'}">×</button>
    </div>
    <div class="study-image" tabindex="0"><img alt=""></div>`
  main.append(dialog)
  const [prev, next, close] = dialog.querySelectorAll('button')
  const panel = dialog.querySelector<HTMLElement>('.study-image')!
  const preview = panel.querySelector('img')!
  let index = 0
  function show(i: number) {
    index = (i + shots.length) % shots.length
    preview.src = shots[index].src
    preview.alt = shots[index].alt
    dialog.querySelector('span')!.textContent =
      title + '  ·  ' + (index + 1) + ' / ' + shots.length
    panel.scrollTop = 0
  }
  prev.hidden = next.hidden = shots.length < 2
  prev.onclick = () => show(index - 1)
  next.onclick = () => show(index + 1)
  close.onclick = () => dialog.close()
  dialog.onkeydown = (event) => {
    if (event.key === 'ArrowLeft') show(index - 1)
    if (event.key === 'ArrowRight') show(index + 1)
  }
  panel.onclick = (event) => {
    if (event.target === panel) dialog.close()
  }
  shots.forEach((image, i) => {
    const open = document.createElement('button')
    open.type = 'button'
    open.className = 'study-expand'
    open.setAttribute(
      'aria-label',
      (fr ? 'Agrandir' : 'Enlarge') + ' · ' + title + ' ' + (i + 1),
    )
    open.setAttribute('aria-haspopup', 'dialog')
    open.onclick = () => {
      show(i)
      dialog.showModal()
    }
    image.after(open)
  })
}
