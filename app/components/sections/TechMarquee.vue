<script setup lang="ts">
import gsap from 'gsap'
import { techStack } from '~/data/content'

const root = ref<HTMLElement | null>(null)
const trackA = ref<HTMLElement | null>(null)
const trackB = ref<HTMLElement | null>(null)
const { $lenis } = useNuxtApp()

const half = Math.ceil(techStack.length / 2)
const rowA = techStack
const rowB = [...techStack.slice(half), ...techStack.slice(0, half)]

let cleanup: (() => void) | null = null

onMounted(() => {
  const a = trackA.value
  const b = trackB.value
  if (!a || !b || !root.value) return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  let wA = a.scrollWidth / 2
  let wB = b.scrollWidth / 2
  let xA = 0
  let xB = -wB
  let dir = 1
  let visible = true

  const measure = () => {
    wA = a.scrollWidth / 2
    wB = b.scrollWidth / 2
  }

  // Prędkość zależna od szybkości scrolla, kierunek od kierunku scrolla
  const tick = (_t: number, dt: number) => {
    if (!visible) return
    const v = Math.abs($lenis?.velocity ?? 0)
    if ($lenis?.direction) dir = $lenis.direction
    const speed = (reduce ? 0.15 : 1) * (0.05 + Math.min(v, 80) * 0.01)
    xA = gsap.utils.wrap(-wA, 0, xA - speed * dt * dir)
    xB = gsap.utils.wrap(-wB, 0, xB + speed * dt * dir)
    a.style.transform = `translate3d(${xA}px, 0, 0)`
    b.style.transform = `translate3d(${xB}px, 0, 0)`
  }

  const io = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting })
  io.observe(root.value)
  window.addEventListener('resize', measure)
  document.fonts?.ready.then(measure)
  gsap.ticker.add(tick)

  cleanup = () => {
    io.disconnect()
    window.removeEventListener('resize', measure)
    gsap.ticker.remove(tick)
  }
})

onBeforeUnmount(() => cleanup?.())
</script>

<template>
  <section ref="root" class="marquee" aria-label="Tech stack">
    <div class="strip strip--light">
      <div ref="trackA" class="track">
        <template v-for="n in 2" :key="n">
          <span v-for="t in rowA" :key="`${n}-${t}`" class="item" :aria-hidden="n === 2 ? 'true' : undefined">
            {{ t }}<i aria-hidden="true">✦</i>
          </span>
        </template>
      </div>
    </div>
    <div class="strip strip--accent" aria-hidden="true">
      <div ref="trackB" class="track">
        <template v-for="n in 2" :key="n">
          <span v-for="t in rowB" :key="`${n}-${t}`" class="item">
            {{ t }}<i>✦</i>
          </span>
        </template>
      </div>
    </div>
  </section>
</template>

<style scoped>
.marquee {
  position: relative;
  z-index: 5;
  padding: clamp(56px, 7vw, 110px) 0;
  overflow: hidden;
  background: var(--ink);
}

.strip {
  width: 110%;
  margin-left: -5%;
  padding: 0.55em 0;
  font-size: clamp(22px, 3vw, 48px);
  font-weight: 400;
  letter-spacing: -0.02em;
  text-transform: uppercase;
  white-space: nowrap;
  overflow: hidden;
}

.strip--light {
  position: relative;
  z-index: 2;
  background: var(--paper);
  color: var(--ink);
  transform: rotate(-2.4deg);
  box-shadow: 0 30px 60px -20px rgba(0, 0, 0, 0.6);
}

.strip--accent {
  margin-top: -1.9em;
  background: var(--grad-hero);
  color: #fff;
  transform: rotate(2deg);
}

.track {
  display: inline-flex;
  will-change: transform;
}

.item {
  display: inline-flex;
  align-items: center;
}

.item i {
  margin: 0 0.6em;
  font-style: normal;
  font-size: 0.6em;
  color: var(--accent);
}

.strip--accent .item i {
  color: var(--ink);
}
</style>
