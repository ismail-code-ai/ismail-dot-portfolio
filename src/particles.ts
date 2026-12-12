import { BufferAttribute, BufferGeometry } from 'three'

function sample(image: HTMLImageElement, portrait: boolean, count: number, random: () => number) {
  const surface = document.createElement('canvas')
  const width = surface.width = portrait ? 348 : 768
  const height = surface.height = Math.round(width * image.naturalHeight / image.naturalWidth)
  const ctx = surface.getContext('2d')!
  ctx.drawImage(image, 0, 0, width, height)
  const pixels = ctx.getImageData(0, 0, width, height).data
  const original = portrait ? pixels.slice() : pixels
  const weights = new Float32Array(width * height)
  let total = 0
  for (let i = 0; i < weights.length; i++) {
    const offset = i * 4
    const light = (pixels[offset] * .3 + pixels[offset + 1] * .6 + pixels[offset + 2] * .1) / 255
    if (portrait) {
      const x = (i % width) / width - .51
      const y = Math.floor(i / width) / height - .47
      const vignette = Math.max(0, Math.min(1, 3 - 10 * (x*x + y*y)))
      // Local contrast preserves eye sockets and lip edges at low densities.
      const stride = width * 4 * 6
      const surround = i >= width * 6 && i < width * (height - 6) && i % width >= 6 && i % width < width - 6
        ? (original[offset - 24] + original[offset + 24] +
           original[offset - stride] + original[offset + stride]) / 1020
        : light
      const tone = Math.max(0, Math.min(1, light + .85 * (light - surround)))
      pixels.fill(tone * 255, offset, offset + 3)
      total += Math.max(0, tone - .045) * vignette
    } else {
      // Keep the dim editor panels as well as the bright orbital arcs.
      total += .012 + Math.max(0, light - .09)
    }
    weights[i] = total
  }
  if (!total) throw new Error('No visible samples')

  const points: { x: number, y: number, offset: number }[] = []
  let pixel = 0
  for (let i = 0; i < count; i++) {
    const threshold = (i + random()) * total / count
    while (pixel < weights.length - 1 && weights[pixel] <= threshold) pixel++
    const x = (pixel % width + random()) / width
    const y = (Math.floor(pixel / width) + random()) / height
    points.push({ x, y, offset: pixel * 4 })
  }
  // One bounded repulsion pass suppresses close pairs without a visible lattice.
  if (portrait) {
    const cells = Math.ceil(Math.sqrt(count * 2))
    const heads = new Int32Array(cells * cells).fill(-1)
    const next = new Int32Array(count)
    const radius = .46 / Math.sqrt(count)
    points.forEach((point, id) => {
      const col = Math.floor(point.x * cells)
      const row = Math.floor(point.y * cells)
      for (let y = Math.max(0, row - 1); y <= Math.min(cells - 1, row + 1); y++) {
        for (let x = Math.max(0, col - 1); x <= Math.min(cells - 1, col + 1); x++) {
          for (let k = heads[y * cells + x]; k >= 0; k = next[k]) {
            const other = points[k]
            const dx = point.x - other.x
            const dy = point.y - other.y
            const d = Math.sqrt(dx * dx + dy * dy)
            if (!d || d >= radius) continue
            const push = .48 * (radius / d - 1)
            point.x += dx * push
            point.y += dy * push
            other.x -= dx * push
            other.y -= dy * push
          }
        }
      }
      next[id] = heads[row * cells + col]
      heads[row * cells + col] = id
    })
  }
  // Pair equal-mass horizontal strips, then pair by x within each strip.
  // A sparse region on one side cannot split the face into disconnected blocks.
  points.sort((a, b) => a.y - b.y)
  const rows = Math.round(Math.sqrt(count) / 2)
  for (let row = 0; row < rows; row++) {
    const start = Math.floor(row * count / rows)
    const end = Math.floor((row + 1) * count / rows)
    const strip = points.slice(start, end).sort((a, b) => a.x - b.x)
    for (let i = start; i < end; i++) points[i] = strip[i - start]
  }
  const positions = new Float32Array(count * 3)
  const colors = new Float32Array(count * 3)
  points.forEach(({ x, y, offset }, id) => {
    positions[id * 3] = x
    positions[id * 3 + 1] = y
    positions[id * 3 + 2] = random() - .5
    for (let channel = 0; channel < 3; channel++) {
      colors[id * 3 + channel] = pixels[offset + channel] / 255
    }
  })
  return { positions, colors }
}

export function particles(face: HTMLImageElement, product: HTMLImageElement, count: number) {
  let seed = 1987
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
  const source = sample(face, true, count, random)
  const target = sample(product, false, count, random)
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new BufferAttribute(source.positions, 3))
  geometry.setAttribute('destination', new BufferAttribute(target.positions, 3))
  geometry.setAttribute('ink', new BufferAttribute(source.colors, 3))
  geometry.setAttribute('productColor', new BufferAttribute(target.colors, 3))
  return geometry
}

// The third component of each position stores a permanent, seeded bend.
// Colors are sampled and mixed directly in display space.
export const vertexShader = `
  attribute vec3 destination, ink, productColor;
  uniform vec4 faceBox, productBox;
  uniform float uProgress, scale;
  varying vec3 tint;
  void main() {
    float t = uProgress / .90;
    t = min(1., t * (1.22 - .22 * t));
    float arc = 4.0 * t * (1.0 - t);
    vec2 start = faceBox.xy + position.xy * faceBox.zw;
    vec2 end = productBox.xy + destination.xy * productBox.zw;
    vec2 bend = vec2(position.z, destination.z) * vec2(.022, .018);
    bend.y += .048 * (position.x - .5) * (1. - 2. * t);
    vec2 point = mix(start, end, t) + arc * bend;
    gl_Position = vec4(point * vec2(2., -2.) + vec2(-1., 1.), 0., 1.);
    float light = dot(ink, vec3(.3, .6, .1));
    float settle = smoothstep(.52, .90, uProgress);
    tint = mix(vec3(1., .996, .975) * min(1., light * 1.65), productColor, settle);
    gl_PointSize = max(1., scale * (mix(1.12 + 1.01 * light, 1.55, settle) - .14 * arc));
  }
`
export const fragmentShader = `
  varying vec3 tint;
  void main() {
    vec2 delta = gl_PointCoord - .5;
    gl_FragColor = vec4(tint, 1. - smoothstep(.078, .25, dot(delta, delta)));
  }
`
