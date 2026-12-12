import { BufferAttribute, BufferGeometry } from 'three'

// Interleave coordinate bits so neighboring samples tend to travel together.
function spread(n: number) {
  n = (n | (n << 8)) & 0x00ff00ff
  n = (n | (n << 4)) & 0x0f0f0f0f
  n = (n | (n << 2)) & 0x33333333
  return (n | (n << 1)) & 0x55555555
}

function sample(image: HTMLImageElement, portrait: boolean, count: number, random: () => number) {
  const surface = document.createElement('canvas')
  const width = surface.width = portrait ? 435 : 1024
  const height = surface.height = Math.round(width * image.naturalHeight / image.naturalWidth)
  const ctx = surface.getContext('2d')!
  ctx.drawImage(image, 0, 0, width, height)
  const pixels = ctx.getImageData(0, 0, width, height).data
  const weights = new Float64Array(width * height)
  let total = 0
  for (let i = 0; i < weights.length; i++) {
    const offset = i * 4
    const light = (pixels[offset] * .3 + pixels[offset + 1] * .6 + pixels[offset + 2] * .1) / 255
    if (portrait) {
      const x = (i % width) / width - .51
      const y = Math.floor(i / width) / height - .47
      const vignette = Math.max(0, Math.min(1, 3 - 10 * (x*x + y*y)))
      total += Math.max(0, light - .105) * vignette
    } else {
      // Keep the dim editor panels as well as the bright orbital arcs.
      total += .012 + Math.max(0, light - .09)
    }
    weights[i] = total
  }
  if (!total) throw new Error('No visible samples')

  const points = []
  let pixel = 0
  for (let i = 0; i < count; i++) {
    const threshold = (i + random()) * total / count
    while (weights[pixel] <= threshold) pixel++
    const x = (pixel % width + random()) / width
    const y = (Math.floor(pixel / width) + random()) / height
    const order = spread(Math.floor(x * 1024)) | (spread(Math.floor(y * 1024)) << 1)
    points.push({ x, y, order, offset: pixel * 4 })
  }
  points.sort((a, b) => a.order - b.order)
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
    float t = smoothstep(.12, .90, uProgress);
    float arc = 4.0 * t * (1.0 - t);
    vec2 start = faceBox.xy + position.xy * faceBox.zw;
    vec2 end = productBox.xy + destination.xy * productBox.zw;
    vec2 bend = vec2(position.z, destination.z) * vec2(.22, .24);
    bend.y += .14 * sin(6.283185 * (position.x + .35 * t));
    vec2 point = mix(start, end, t) + arc * bend;
    gl_Position = vec4(point * vec2(2., -2.) + vec2(-1., 1.), 0., 1.);
    float light = dot(ink, vec3(.3, .6, .1));
    float settle = smoothstep(.52, .90, uProgress);
    tint = mix(vec3(1., .996, .975) * min(1., light * 1.65), productColor, settle);
    gl_PointSize = max(1., scale * (mix(1.2 + light, 1.65, settle) - .36 * arc));
  }
`
export const fragmentShader = `
  varying vec3 tint;
  void main() {
    float radius = length(gl_PointCoord - .5);
    gl_FragColor = vec4(tint, 1. - smoothstep(.30, .5, radius));
  }
`
