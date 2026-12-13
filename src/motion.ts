import { Camera, Points, Scene, ShaderMaterial, Vector4, WebGLRenderer } from 'three'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { particles, vertexShader, fragmentShader } from './particles'

gsap.registerPlugin(ScrollTrigger)

export function mount(track: HTMLElement, face: HTMLImageElement, product: HTMLImageElement) {
  const stage = track.querySelector<HTMLElement>('.stage')!
  const intro = stage.querySelector<HTMLElement>('.opening > div')!
  const action = intro.querySelector('a')!
  const compactScreen = matchMedia('(max-width: 760px), (max-width: 1024px) and (orientation: portrait)')
  const mobile = compactScreen.matches
  // Fix density for this mount so orientation changes never reshuffle identities.
  const constrained = navigator.hardwareConcurrency <= 4
  const count = mobile
    ? (constrained || innerWidth < 360 ? 3000 : 4000)
    : (constrained || innerWidth < 1280 ? 8000 : 10000)
  const renderer = new WebGLRenderer({ alpha: true, depth: false })
  const canvas = renderer.domElement
  canvas.setAttribute('aria-hidden', 'true')
  const scene = new Scene()
  const camera = new Camera()
  const uniforms = {
    faceBox: { value: new Vector4() },
    productBox: { value: new Vector4() },
    scale: { value: 1 },
    uProgress: { value: 0 },
  }
  const material = new ShaderMaterial({
    uniforms, vertexShader, fragmentShader, transparent: true, depthTest: false,
  })
  const reveal = product.cloneNode() as HTMLImageElement
  reveal.className = 'reveal'
  reveal.alt = ''
  let trigger: ScrollTrigger | undefined
  let geometry: ReturnType<typeof particles> | undefined
  let distance = 0
  let stageWidth = 0
  let stageHeight = 0
  let disposed = false
  let last = -1
  const observer = new ResizeObserver(layout)

  function dispose() {
    if (disposed) return
    disposed = true
    observer.disconnect()
    trigger?.kill()
    canvas.removeEventListener('webglcontextlost', dispose)
    canvas.remove()
    reveal.remove()
    geometry?.dispose()
    material.dispose()
    renderer.dispose()
    if (!renderer.getContext().isContextLost()) renderer.forceContextLoss()
    track.classList.remove('moving')
    track.style.removeProperty('--distance')
    intro.style.removeProperty('opacity')
    stage.style.removeProperty('--sharp')
    stage.classList.remove('settled')
    action.inert = false
  }

  function draw(progress: number) {
    if (disposed || last === progress) return
    const sharp = progress === 1 ? 1 : Math.max(0, (progress - .9) * 10)
    if (last < 0 || progress >= .9 || last >= .9) {
      stage.style.setProperty('--sharp', String(sharp))
      stage.classList.toggle('settled', sharp >= .9)
    }
    if (last < 0 || (progress > .19 && last < .36) || (last > .19 && progress < .36)) {
      intro.style.opacity = String(Math.max(0, Math.min(1, (.36 - progress) * 6)))
      if (action.inert !== (progress >= .36)) action.inert = progress >= .36
    }
    last = progress
    uniforms.uProgress.value = progress
    try {
      renderer.render(scene, camera)
    } catch {
      dispose()
    }
  }

  function layout() {
    if (disposed) return
    const bounds = stage.getBoundingClientRect()
    const { width, height } = bounds
    // Browsers may adjust scrollY before delivering a rotation's resize event.
    // Retain the last rendered coordinate until both layout and range agree.
    const previous = last
    stageWidth = stage.clientWidth
    stageHeight = stage.clientHeight
    const compact = compactScreen.matches || height <= 700
    // Round the range to whole hundreds for reproducible scroll checkpoints.
    distance = Math.max(300, Math.round(height * (compact ? .75 : 1.6) / 100) * 100)
    track.style.setProperty('--distance', distance + 'px')
    const budget = constrained ? 800000 : 1500000
    const dpr = Math.min(devicePixelRatio, mobile && !constrained ? 1.5 : 1.25,
      Math.sqrt(budget / (width * height)))
    // A font or locale change can reposition the portrait without resizing the buffer.
    if (canvas.width !== Math.floor(width * dpr) || canvas.height !== Math.floor(height * dpr)) {
      renderer.setDrawingBufferSize(width, height, dpr)
    }
    uniforms.scale.value = dpr * Math.min(1.65, Math.max(.9, face.clientWidth / (mobile ? 320 : 395)))
    function measure(image: HTMLImageElement, box: Vector4) {
      const rect = image.getBoundingClientRect()
      box.set((rect.left - bounds.left) / width, (rect.top - bounds.top) / height,
        rect.width / width, rect.height / height)
    }
    measure(face, uniforms.faceBox.value)
    // Match object-fit: contain when a short viewport constrains the portrait.
    const faceBox = uniforms.faceBox.value
    const fitted = Math.min(faceBox.z, faceBox.w * height * face.naturalWidth / face.naturalHeight / width)
    faceBox.x += (faceBox.z - fitted) / 2
    faceBox.z = fitted
    measure(reveal, uniforms.productBox.value)
    last = -1
    if (trigger && previous > 0 && previous < 1) window.scrollTo(0, previous * distance)
    trigger?.refresh()
    draw(Math.min(1, Math.max(0, window.scrollY / distance)))
  }

  try {
    geometry = particles(face, product, count)
    const cloud = new Points(geometry, material)
    cloud.frustumCulled = false
    scene.add(cloud)
    renderer.debug.onShaderError = () => queueMicrotask(dispose)
    canvas.addEventListener('webglcontextlost', dispose)
    stage.append(canvas, reveal)
    track.classList.add('moving')
    layout()
    if (!disposed) {
      trigger = ScrollTrigger.create({
        trigger: track, start: 'top top', end: () => '+=' + distance,
        onUpdate: self => {
          if (stage.clientWidth === stageWidth && stage.clientHeight === stageHeight) {
            draw(self.progress)
          }
        },
      })
      observer.observe(stage)
      observer.observe(face)
      observer.observe(intro)
    }
  } catch {
    dispose()
  }
  return dispose
}
