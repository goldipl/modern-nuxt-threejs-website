<script setup lang="ts">
import gsap from 'gsap'
import type { ComponentPublicInstance } from 'vue'

/** Obracająca się sfera 3D z tagami technologii (rzutowanie perspektywiczne w JS). */
const props = defineProps<{ items: string[] }>()

const root = ref<HTMLElement | null>(null)
const tagEls: HTMLElement[] = []
let cleanup: (() => void) | null = null

function setTagRef(el: Element | ComponentPublicInstance | null, i: number) {
  if (el instanceof HTMLElement) tagEls[i] = el
}

onMounted(() => {
  const host = root.value
  if (!host) return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // Rozkład punktów na sferze — spirala Fibonacciego
  const n = props.items.length
  const golden = Math.PI * (3 - Math.sqrt(5))
  const points = props.items.map((_, i) => {
    const y = 1 - (i / Math.max(n - 1, 1)) * 2
    const r = Math.sqrt(1 - y * y)
    const phi = i * golden
    return { x: Math.cos(phi) * r, y, z: Math.sin(phi) * r }
  })

  const idle = { x: 0.00018, y: 0.00032 }
  const vel = { ...idle }
  const goal = { ...idle }
  let rotX = 0.3
  let rotY = 0
  let radius = host.clientWidth * 0.38
  let visible = true

  const onMove = (e: PointerEvent) => {
    const r = host.getBoundingClientRect()
    const ox = ((e.clientX - r.left) / r.width - 0.5) * 2
    const oy = ((e.clientY - r.top) / r.height - 0.5) * 2
    goal.y = ox * 0.0016
    goal.x = -oy * 0.0016
  }
  const onLeave = () => {
    goal.x = idle.x
    goal.y = idle.y
  }
  const onResize = () => { radius = host.clientWidth * 0.38 }

  const tick = (_t: number, dt: number) => {
    if (!visible) return
    const speed = reduce ? 0.15 : 1
    vel.x += (goal.x - vel.x) * 0.05
    vel.y += (goal.y - vel.y) * 0.05
    rotX += vel.x * dt * speed
    rotY += vel.y * dt * speed

    const sx = Math.sin(rotX)
    const cx = Math.cos(rotX)
    const sy = Math.sin(rotY)
    const cy = Math.cos(rotY)

    for (let i = 0; i < points.length; i++) {
      const p = points[i]!
      const el = tagEls[i]
      if (!el) continue
      const x1 = p.x * cy + p.z * sy
      const z1 = -p.x * sy + p.z * cy
      const y2 = p.y * cx - z1 * sx
      const z2 = p.y * sx + z1 * cx
      const depth = (z2 + 1) / 2
      const scale = 0.55 + depth * 0.65
      el.style.transform = `translate3d(${x1 * radius}px, ${y2 * radius}px, 0) translate(-50%, -50%) scale(${scale})`
      el.style.opacity = String(0.15 + depth * 0.85)
      el.style.zIndex = String(Math.round(depth * 100))
    }
  }

  const io = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting })
  io.observe(host)
  host.addEventListener('pointermove', onMove)
  host.addEventListener('pointerleave', onLeave)
  window.addEventListener('resize', onResize)
  gsap.ticker.add(tick)

  cleanup = () => {
    io.disconnect()
    host.removeEventListener('pointermove', onMove)
    host.removeEventListener('pointerleave', onLeave)
    window.removeEventListener('resize', onResize)
    gsap.ticker.remove(tick)
  }
})

onBeforeUnmount(() => cleanup?.())
</script>

<template>
  <div ref="root" class="sphere">
    <div class="sphere-core" aria-hidden="true" />
    <div class="sphere-orbit sphere-orbit--a" aria-hidden="true" />
    <div class="sphere-orbit sphere-orbit--b" aria-hidden="true" />
    <ul class="sphere-tags">
      <li
        v-for="(t, i) in items"
        :key="t"
        :ref="(el) => setTagRef(el, i)"
        class="sphere-tag"
        :class="{ 'is-accent': i % 3 === 0 }"
      >
        {{ t }}
      </li>
    </ul>
  </div>
</template>

<style scoped>
.sphere {
  position: relative;
  width: 100%;
  max-width: 600px;
  aspect-ratio: 1;
  margin-inline: auto;
  perspective: 1000px;
  transform-style: preserve-3d;
}

.sphere-core {
  position: absolute;
  inset: 22%;
  border-radius: 50%;
  background:
    radial-gradient(circle at 35% 30%, rgba(255, 150, 170, 0.9), transparent 45%),
    radial-gradient(circle at 70% 75%, rgba(108, 99, 255, 0.55), transparent 50%),
    radial-gradient(circle, #ff2b44, #a80c22 60%, #2a0610);
  filter: blur(30px);
  opacity: 0.55;
  animation: core-pulse 6s ease-in-out infinite;
}

@keyframes core-pulse {
  50% { transform: scale(1.08); opacity: 0.7; }
}

.sphere-orbit {
  position: absolute;
  inset: 6%;
  border-radius: 50%;
  border: 1px dashed rgba(255, 255, 255, 0.16);
}

.sphere-orbit--a {
  animation: orbit-a 22s linear infinite;
}

.sphere-orbit--b {
  inset: 14%;
  border-style: solid;
  border-color: rgba(255, 43, 68, 0.28);
  animation: orbit-b 30s linear infinite;
}

@keyframes orbit-a {
  from { transform: rotateX(72deg) rotateZ(0deg); }
  to { transform: rotateX(72deg) rotateZ(360deg); }
}

@keyframes orbit-b {
  from { transform: rotateY(68deg) rotateZ(0deg); }
  to { transform: rotateY(68deg) rotateZ(-360deg); }
}

.sphere-tags {
  position: absolute;
  inset: 0;
}

.sphere-tag {
  position: absolute;
  left: 50%;
  top: 50%;
  padding: 8px 14px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  background: rgba(21, 18, 19, 0.65);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  font-family: var(--font-mono);
  font-size: clamp(11px, 0.95vw, 14px);
  white-space: nowrap;
  will-change: transform, opacity;
  user-select: none;
}

.sphere-tag.is-accent {
  background: var(--accent);
  border-color: transparent;
  color: #fff;
}
</style>
