// The bent edge of a glass panel, as thick glass bends what is behind it. Near the edge the frosted wall is pushed
// outward. Along the rim run a thin blue and red fringe, as a prism splits light, and a soft white light.
// Splitting the colours of the wall itself took three bends, and made scrolling half as fast.
// A picture tells the filter what to do with each pixel: red is the movement along x, green the movement along y,
// and blue how strongly the edge acts there, from 0 inside to 1 at the rim.

const BAND = 28
const BEND = 40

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
      <feGaussianBlur in="SourceGraphic" stdDeviation="9" edgeMode="duplicate" result="frosted" />
      <feDisplacementMap in="frosted" in2="movement" scale="${2 * BEND}" xChannelSelector="R" yChannelSelector="G" result="bent" />
      <!-- The light along the rim, by how close to the edge: a blue fringe about 6 pixels in, a red one about 3
           pixels in, and white right at the edge. One layer for all three keeps scrolling smooth. -->
      <feColorMatrix in="movement" values="0 0 1 0 0  0 0 1 0 0  0 0 1 0 0  0 0 1 0 0" />
      <feComponentTransfer result="light">
        <feFuncR type="table" tableValues="0.35 0.35 0.35 0.35 0.35 0.35 0.35 0.6 1 1 1" />
        <feFuncG type="table" tableValues="0.55 0.55 0.55 0.55 0.55 0.55 0.55 0.4 0.3 0.7 1" />
        <feFuncB type="table" tableValues="1 1 1 1 1 1 1 0.8 0.35 0.75 1" />
        <feFuncA type="table" tableValues="0 0 0 0 0 0.03 0.12 0.14 0.16 0.24 0.4" />
      </feComponentTransfer>
      <feMerge>
        <feMergeNode in="bent" />
        <feMergeNode in="light" />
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
