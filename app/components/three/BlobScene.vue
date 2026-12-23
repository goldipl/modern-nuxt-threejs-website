<script setup lang="ts">
import * as THREE from 'three'
import gsap from 'gsap'
import {
  blobFragmentShader,
  blobVertexShader,
  pointsFragmentShader,
  pointsVertexShader,
} from '~/utils/shaders'

const props = withDefaults(
  defineProps<{
    variant?: 'hero' | 'contact'
    /** Postęp scrolla sekcji 0..1 */
    progress?: number
  }>(),
  { variant: 'hero', progress: 0 },
)

const container = ref<HTMLDivElement | null>(null)
const ready = useAppReady()
let dispose: (() => void) | null = null

onMounted(() => {
  if (container.value) dispose = initScene(container.value)
})
onBeforeUnmount(() => dispose?.())

function initScene(el: HTMLDivElement) {
  const isHero = props.variant === 'hero'
  const isSmall = window.matchMedia('(max-width: 768px)').matches
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  let renderer: THREE.WebGLRenderer
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
  }
  catch {
    el.classList.add('no-webgl')
    return () => {}
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, isSmall ? 1.5 : 2))
  renderer.setClearColor(0x000000, 0)
  el.appendChild(renderer.domElement)

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100)
  camera.position.set(0, 0, 6)

  // root: skala responsywna + scroll, tilt: reakcja na kursor
  const root = new THREE.Group()
  const tilt = new THREE.Group()
  root.add(tilt)
  scene.add(root)

  /* ---------- Blob ---------- */
  const segments = isSmall ? 96 : 192
  const blobUniforms = {
    uTime: { value: 0 },
    uDistort: { value: 0.24 },
    uFreq: { value: 0.85 },
    uSpeed: { value: 0.3 },
    uBase: { value: new THREE.Color('#140405') },
    uWarm: { value: new THREE.Color('#ff5a1a') },
    uHot: { value: new THREE.Color('#ff230b') },
    uCool: { value: new THREE.Color('#2f6bff') },
  }
  const blob = new THREE.Mesh(
    new THREE.SphereGeometry(0.98, segments, segments),
    new THREE.ShaderMaterial({
      vertexShader: blobVertexShader,
      fragmentShader: blobFragmentShader,
      uniforms: blobUniforms,
    }),
  )
  tilt.add(blob)

  /* ---------- Orbita: pierścień + księżyc ---------- */
  const orbit = new THREE.Group()
  orbit.rotation.set(1.22, 0.32, 0)
  tilt.add(orbit)

  const ringMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.5, depthWrite: false, toneMapped: false })
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.62, 0.0045, 12, 360), ringMat)
  orbit.add(ring)

  const ring2 = new THREE.Mesh(
    new THREE.TorusGeometry(2.05, 0.003, 8, 360),
    new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.18, depthWrite: false, toneMapped: false }),
  )
  ring2.rotation.set(0.35, -0.25, 0)
  orbit.add(ring2)

  const moonPivot = new THREE.Group()
  orbit.add(moonPivot)
  const moonUniforms = {
    ...blobUniforms,
    uDistort: { value: 0 },
    uFreq: { value: 1.4 },
  }
  const moon = new THREE.Mesh(
    new THREE.SphereGeometry(0.12, 48, 48),
    new THREE.ShaderMaterial({
      vertexShader: blobVertexShader,
      fragmentShader: blobFragmentShader,
      uniforms: moonUniforms,
    }),
  )
  moon.position.set(1.62, 0, 0)
  moonPivot.add(moon)

  /* ---------- Cząsteczki ---------- */
  const count = isHero ? (isSmall ? 240 : 620) : (isSmall ? 140 : 320)
  const positions = new Float32Array(count * 3)
  const scales = new Float32Array(count)
  for (let i = 0; i < count; i++) {
    const r = 2.1 + Math.random() * 3.4
    const theta = Math.random() * Math.PI * 2
    const phi = Math.acos(2 * Math.random() - 1)
    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta) * 1.4
    positions[i * 3 + 1] = r * Math.cos(phi) * 0.75
    positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta) - 1
    scales[i] = Math.random()
  }
  const pGeo = new THREE.BufferGeometry()
  pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  pGeo.setAttribute('aScale', new THREE.BufferAttribute(scales, 1))
  const pMat = new THREE.ShaderMaterial({
    vertexShader: pointsVertexShader,
    fragmentShader: pointsFragmentShader,
    uniforms: {
      uTime: blobUniforms.uTime,
      uSize: { value: 34 },
      uPixelRatio: { value: renderer.getPixelRatio() },
    },
    transparent: true,
    depthWrite: false,
  })
  const points = new THREE.Points(pGeo, pMat)
  root.add(points)

  /* ---------- Interakcja ---------- */
  const mouse = new THREE.Vector2()
  const target = new THREE.Vector2()
  let energy = 0
  const onMove = (e: PointerEvent) => {
    const nx = (e.clientX / window.innerWidth) * 2 - 1
    const ny = -((e.clientY / window.innerHeight) * 2 - 1)
    energy = Math.min(energy + Math.hypot(nx - target.x, ny - target.y) * 1.5, 1.6)
    target.set(nx, ny)
  }
  window.addEventListener('pointermove', onMove, { passive: true })

  // Intro: skala od zera po zakończeniu preloadera
  const intro = { s: isHero && !ready.value ? 0 : 1, spin: 0 }
  const stopReady = watch(ready, (v) => {
    if (!v || !isHero) return
    gsap.to(intro, { s: 1, duration: 2.4, ease: 'elastic.out(1, 0.55)', delay: 0.15 })
    gsap.fromTo(intro, { spin: -Math.PI }, { spin: 0, duration: 2.6, ease: 'expo.out', delay: 0.15 })
  })

  /* ---------- Resize / widoczność ---------- */
  let fitScale = 1
  let baseY = 0
  const resize = () => {
    const w = el.clientWidth
    const h = el.clientHeight
    if (!w || !h) return
    renderer.setSize(w, h)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    if (isHero) {
      fitScale = Math.min(1, camera.aspect / 0.95)
      baseY = camera.aspect < 0.85 ? -0.5 : -0.2
    }
    else {
      fitScale = Math.min(0.9, camera.aspect / 1.1)
      baseY = 0
    }
    pMat.uniforms.uPixelRatio!.value = renderer.getPixelRatio()
  }
  const ro = new ResizeObserver(resize)
  ro.observe(el)
  resize()

  let visible = true
  const io = new IntersectionObserver(([entry]) => {
    visible = !!entry?.isIntersecting
  })
  io.observe(el)

  /* ---------- Pętla renderowania ---------- */
  let raf = 0
  let last = performance.now()
  let elapsed = 0
  let distort = 0.24

  const loop = () => {
    raf = requestAnimationFrame(loop)
    const now = performance.now()
    const dt = Math.min((now - last) / 1000, 0.05)
    last = now
    if (!visible) return

    elapsed += dt * (reduce ? 0.35 : 1)
    blobUniforms.uTime.value = elapsed

    if (!finePointer) target.set(Math.sin(elapsed * 0.35) * 0.55, Math.cos(elapsed * 0.27) * 0.35)

    const k = 1 - Math.exp(-dt * 3)
    mouse.lerp(target, k)
    energy *= Math.exp(-dt * 1.8)

    const p = props.progress
    const targetDistort = 0.22 + energy * 0.16 + p * 0.3
    distort += (targetDistort - distort) * (1 - Math.exp(-dt * 4))
    blobUniforms.uDistort.value = distort

    tilt.rotation.y = mouse.x * 0.45 + intro.spin
    tilt.rotation.x = -mouse.y * 0.3
    blob.rotation.y += dt * 0.12
    blob.rotation.z = Math.sin(elapsed * 0.2) * 0.12

    orbit.rotation.z += dt * 0.1
    moonPivot.rotation.z += dt * 0.55
    ring2.rotation.z -= dt * 0.05
    points.rotation.y += dt * 0.025
    points.position.x = -mouse.x * 0.25
    points.position.y = -mouse.y * 0.15

    const s = fitScale * intro.s * (1 - p * 0.2)
    root.scale.setScalar(Math.max(s, 0.0001))
    root.position.y = baseY + p * 1.3
    root.rotation.z = p * 0.35

    renderer.render(scene, camera)
  }
  loop()

  return () => {
    cancelAnimationFrame(raf)
    stopReady()
    ro.disconnect()
    io.disconnect()
    window.removeEventListener('pointermove', onMove)
    gsap.killTweensOf(intro)
    scene.traverse((obj) => {
      const mesh = obj as THREE.Mesh
      mesh.geometry?.dispose()
      const mat = mesh.material
      if (Array.isArray(mat)) mat.forEach(m => m.dispose())
      else mat?.dispose()
    })
    renderer.dispose()
    renderer.domElement.remove()
  }
}
</script>

<template>
  <div ref="container" class="blob-scene" aria-hidden="true" />
</template>

<style scoped>
.blob-scene {
  position: absolute;
  inset: 0;
  pointer-events: none;
}
.blob-scene :deep(canvas) {
  display: block;
  width: 100% !important;
  height: 100% !important;
}
</style>
