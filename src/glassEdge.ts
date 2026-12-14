// The bent edge of a glass panel. Near the edge, an SVG filter shows the wall from further inside the panel,
// clear and curved, as thick glass does. A picture tells the filter what to do with each pixel:
// red is the movement along x, green the movement along y, and blue how much of the clear wall is seen.

const BAND = 28
const BEND = 34

// Other browsers accept such a filter, but draw nothing with it. They keep the plain blur.
const canBend = /Chrome\//.test(navigator.userAgent)
// On a phone the menu is two bars, without a bent edge.
const isWide = window.matchMedia('(min-width: 720px)')

let count = 0

/**
 * Bends what is seen through the edge of a glass panel. Give it to the panel as its `ref`.
 * Only for panels that stay in place when the page scrolls. On the posts it halves the speed of scrolling.
 */
export function glassEdge(panel: HTMLElement | null) {
  if (!canBend || !panel) return

  const id = `glass-edge-${++count}`
  const observer = new ResizeObserver(() => {
    // A hidden panel has no size, and nothing to bend.
    if (!isWide.matches || !panel.offsetWidth) return
    document.getElementById(id)?.remove()
    filterContainer().insertAdjacentHTML('beforeend', filterMarkup(id, panel))
    panel.style.setProperty('--bent-blur', `url(#${id})`)
  })
  observer.observe(panel, { box: 'border-box' })

  return () => {
    observer.disconnect()
    document.getElementById(id)?.remove()
  }
}

/** The element that holds the filters of all the panels. */
function filterContainer(): Element {
  const existing = document.getElementById('glass-edges')
  if (existing) return existing

  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
  svg.id = 'glass-edges'
  svg.style.cssText = 'position: absolute; inline-size: 0; block-size: 0'
  svg.setAttribute('aria-hidden', 'true')
  return document.body.appendChild(svg)
}

function filterMarkup(id: string, panel: HTMLElement): string {
  const width = panel.offsetWidth
  const height = panel.offsetHeight
  const radius = Math.min(parseFloat(getComputedStyle(panel).borderTopLeftRadius), width / 2, height / 2)
  const area = `x="0" y="0" width="${width}" height="${height}"`

  return `
    <filter id="${id}" ${area} filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
      <feImage href="${movement(width, height, radius)}" ${area} preserveAspectRatio="none" result="movement" />
      <feGaussianBlur in="SourceGraphic" stdDeviation="9" result="frosted" />
      <feDisplacementMap in="SourceGraphic" in2="movement" scale="${2 * BEND}" xChannelSelector="R" yChannelSelector="G" result="bent" />
      <feColorMatrix in="movement" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 1 0 0" result="edge" />
      <feComposite in="bent" in2="edge" operator="in" result="bentEdge" />
      <feMerge>
        <feMergeNode in="frosted" />
        <feMergeNode in="bentEdge" />
      </feMerge>
    </filter>`
}

/** Draws the picture for a panel of this size. In red and green, 128 means no movement. */
function movement(width: number, height: number, radius: number): string {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const context = canvas.getContext('2d')!
  context.fillStyle = 'rgb(128 128 0)'
  context.fillRect(0, 0, width, height)
  const picture = context.getImageData(0, 0, width, height)
  const band = Math.min(BAND, Math.min(width, height) * 0.3)
  const reach = Math.ceil(Math.max(band, radius))

  for (let row = 0; row < height; row++) {
    const nearRowEdge = row < reach || row >= height - reach
    for (let column = 0; column < width; column++) {
      // Nothing moves in the middle of the panel.
      if (!nearRowEdge && column === reach && width > 2 * reach) column = width - reach

      const x = column + 0.5 - width / 2
      const y = row + 0.5 - height / 2
      const pastX = Math.abs(x) - (width / 2 - radius)
      const pastY = Math.abs(y) - (height / 2 - radius)
      const corner = Math.hypot(Math.max(pastX, 0), Math.max(pastY, 0))
      const distance = corner + Math.min(Math.max(pastX, pastY), 0) - radius
      const strength = Math.min(Math.max(1 + distance / band, 0), 1) ** 2

      // Straight out from the nearest point of the edge.
      let outX = 0
      let outY = 0
      if (corner) {
        outX = (Math.max(pastX, 0) / corner) * Math.sign(x)
        outY = (Math.max(pastY, 0) / corner) * Math.sign(y)
      } else if (pastX > pastY) outX = Math.sign(x)
      else outY = Math.sign(y)

      const pixel = (row * width + column) * 4
      picture.data[pixel] = 128 - outX * strength * 127
      picture.data[pixel + 1] = 128 - outY * strength * 127
      picture.data[pixel + 2] = strength * 255
    }
  }

  context.putImageData(picture, 0, 0)
  return canvas.toDataURL()
}
