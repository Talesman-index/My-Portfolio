// Each band shares a centreline, including the stitched borders and the rolled edge.
export function buildRibbons(content: DocumentFragment) {
  const curves = [
    'M-100 330 C180 330 210 104 488 182 S872 437 1120 302 S1350 111 1550 190',
    'M-100 155 C196 132 279 423 560 314 S882 84 1110 181 S1390 409 1550 314',
    'M-100 315 C200 410 231 124 490 163 S777 382 990 324 S1305 80 1550 220',
  ]
  content.querySelectorAll('.quest-ribbon').forEach((holder, i) => {
    const id = 'silk' + i
    const edge = (offset: number, width: number, ink: string, dash = '') =>
      `<use href="#${id}" transform="translate(0 ${offset})" stroke="${ink}" stroke-width="${width}" stroke-dasharray="${dash || 'none'}"/>`
    holder.innerHTML = `
    <svg viewBox="0 0 1440 520" preserveAspectRatio="none" fill="none">
      <defs>
        <path id="${id}" class="silk-line" d="${curves[i]}"/>
        <linearGradient id="${id}-fold">
          <stop stop-color="#450916"/><stop offset=".12" stop-color="#8c142a"/>
          <stop offset=".22" stop-color="#b83c42"/><stop offset=".29" stop-color="#82132a"/>
          <stop offset=".4" stop-color="#500b19"/><stop offset=".52" stop-color="#8e142a"/>
          <stop offset=".61" stop-color="#b83b40"/><stop offset=".68" stop-color="#851328"/>
          <stop offset=".8" stop-color="#500917"/><stop offset=".95" stop-color="#aa2935"/>
          <stop offset="1" stop-color="#681021"/>
        </linearGradient>
        <linearGradient id="${id}-gold">
          <stop stop-color="#9b652a"/><stop offset=".23" stop-color="#ffe6a4"/>
          <stop offset=".41" stop-color="#b97b32"/><stop offset=".61" stop-color="#ffe4a3"/>
          <stop offset=".81" stop-color="#ae6f2f"/><stop offset="1" stop-color="#ffdd91"/>
        </linearGradient>
        <linearGradient id="${id}-roll">
          <stop stop-color="#320510"/><stop offset=".23" stop-color="#731022"/>
          <stop offset=".53" stop-color="#cb5252"/><stop offset=".75" stop-color="#91192b"/><stop offset="1" stop-color="#450915"/>
        </linearGradient>
        <pattern id="${id}-weave" width="4" height="4" patternUnits="userSpaceOnUse">
          <path d="M0 4 4 0 M-1 1 1-1 M3 5 5 3" stroke="#ffce92" stroke-opacity=".16"/>
        </pattern>
        <clipPath id="${id}-cut"><rect class="silk-cut" x="-110" width="1700" height="520"/></clipPath>
        <g id="${id}-lily" fill="#f8d389" stroke="#9e5d20" stroke-width=".8">
          <path d="M0-30C-15-12-2-9 0 6C2-9 15-12 0-30M-4 6C-5-13-28-18-21 1C-17-6-11-4-8 6ZM4 6C5-13 28-18 21 1C17-6 11-4 8 6ZM-3 10Q-4 17-14 19Q-5 22-3 17L0 26 3 17Q5 22 14 19Q4 17 3 10Z"/>
          <rect x="-11" y="5" width="22" height="5" rx="2"/>
        </g>
      </defs>
      <g clip-path="url(#${id}-cut)">
        ${edge(0, 146, 'url(#' + id + '-fold)')}
        ${edge(0, 144, 'url(#' + id + '-weave)')}
        ${[-1, 1].map((side) => edge(side * 67, 3, 'url(#' + id + '-gold)') + edge(side * 60, 1.6, '#f4c679', '4 3') + edge(side * 54, 1, '#d29a52')).join('')}
        <g class="silk-embroidery"></g>
      </g>
      <g class="silk-roll" transform="translate(1550 200)">
        <rect x="-30" y="-74" width="58" height="148" rx="5" fill="url(#${id}-roll)"/>
        <path d="M-30-67H28M-30 67H28" stroke="#e7b865" stroke-width="3"/>
        <path d="M-30-59H28M-30 59H28" stroke="#edc375" stroke-dasharray="3 3"/>
        <ellipse cy="-74" cx="-1" rx="29" ry="9" fill="#540e1e" stroke="#d49a4e" stroke-width="2"/>
        <path d="M-29-74C-24-83 22-82 22-74S-19-68-19-74 13-78 13-74-9-72-9-74" stroke="#e0a354" stroke-width="1.7"/>
      </g>
    </svg>`
    const path = holder.querySelector<SVGPathElement>('.silk-line')!
    const ornaments = holder.querySelector('.silk-embroidery')!
    const length = path.getTotalLength()
    for (let d = 58, n = 0; d < length; d += 88, n++) {
      const point = path.getPointAtLength(d)
      const next = path.getPointAtLength(d + 1)
      const slope =
        (Math.atan2(next.y - point.y, next.x - point.x) * 180) / Math.PI
      const shape =
        n % 2
          ? '<path d="M0-12 3-3 13 0 3 3 0 12-3 3-13 0-3-3Z" fill="#ebc174"/>'
          : `<use href="#${id}-lily"/>`
      ornaments.insertAdjacentHTML(
        'beforeend',
        `<g transform="translate(${point.x} ${point.y}) rotate(${slope})">${shape}</g>`,
      )
    }
  })
}
