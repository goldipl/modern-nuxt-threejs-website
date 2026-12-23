<script setup lang="ts">
import gsap from 'gsap'

type CursorState = 'default' | 'link' | 'view'

const enabled = ref(false)
const visible = ref(false)
const state = ref<CursorState>('default')
const label = ref('')
const dot = ref<HTMLElement | null>(null)
const ring = ref<HTMLElement | null>(null)

let cleanup: (() => void) | null = null

onMounted(() => {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
  enabled.value = true
  document.documentElement.classList.add('has-cursor')

  const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
  const pos = { ...mouse }

  const onMove = (e: PointerEvent) => {
    mouse.x = e.clientX
    mouse.y = e.clientY
    visible.value = true
  }
  const onLeave = () => { visible.value = false }
  const onOver = (e: Event) => {
    const el = (e.target as Element | null)?.closest?.('[data-cursor], a, button') as HTMLElement | null
    if (!el) {
      state.value = 'default'
      label.value = ''
      return
    }
    state.value = (el.dataset.cursor as CursorState) || 'link'
    label.value = el.dataset.cursorText || ''
  }

  const tick = (_t: number, dt: number) => {
    const k = 1 - Math.pow(0.82, dt / 16.67)
    pos.x += (mouse.x - pos.x) * k
    pos.y += (mouse.y - pos.y) * k
    if (dot.value) dot.value.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0)`
    if (ring.value) ring.value.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`
  }

  window.addEventListener('pointermove', onMove, { passive: true })
  document.addEventListener('pointerover', onOver, { passive: true })
  document.documentElement.addEventListener('pointerleave', onLeave)
  gsap.ticker.add(tick)

  cleanup = () => {
    window.removeEventListener('pointermove', onMove)
    document.removeEventListener('pointerover', onOver)
    document.documentElement.removeEventListener('pointerleave', onLeave)
    gsap.ticker.remove(tick)
    document.documentElement.classList.remove('has-cursor')
  }
})

onBeforeUnmount(() => cleanup?.())
</script>

<template>
  <div v-if="enabled" class="cursor" :class="[`is-${state}`, { 'is-visible': visible }]" aria-hidden="true">
    <div ref="ring" class="cursor-ring">
      <div class="cursor-ring-inner">
        <span class="cursor-label">{{ label }}</span>
      </div>
    </div>
    <div ref="dot" class="cursor-dot"><i /></div>
  </div>
</template>

<style scoped>
/* Blend musi być na elemencie tworzącym kontekst warstw (fixed),
   inaczej nie miesza się z treścią strony. */
.cursor {
  position: fixed;
  inset: 0;
  z-index: 1000;
  pointer-events: none;
  opacity: 0;
  mix-blend-mode: difference;
  transition: opacity 0.3s;
}

.cursor.is-visible {
  opacity: 1;
}

.cursor.is-view {
  mix-blend-mode: normal;
}

.cursor-ring,
.cursor-dot {
  position: fixed;
  top: 0;
  left: 0;
  will-change: transform;
}

.cursor-dot i {
  display: block;
  width: 6px;
  height: 6px;
  margin: -3px 0 0 -3px;
  border-radius: 50%;
  background: #fff;
  transition: transform 0.3s var(--ease-out);
}

.cursor-ring-inner {
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.85);
  transform: translate(-50%, -50%);
  transition:
    width 0.45s var(--ease-out),
    height 0.45s var(--ease-out),
    background-color 0.3s,
    border-color 0.3s;
}

.cursor-label {
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--ink);
  opacity: 0;
  transform: scale(0.6);
  transition: opacity 0.3s, transform 0.4s var(--ease-out);
}

.is-link .cursor-ring-inner {
  width: 64px;
  height: 64px;
  background: #fff;
  border-color: transparent;
}

.is-link .cursor-dot i {
  transform: scale(0);
}

.is-view .cursor-ring-inner {
  width: 108px;
  height: 108px;
  background: #fff;
  border-color: transparent;
  box-shadow: 0 16px 40px -12px rgba(0, 0, 0, 0.45);
}

.is-view .cursor-label {
  opacity: 1;
  transform: scale(1);
}

.is-view .cursor-dot i {
  transform: scale(0);
}
</style>
