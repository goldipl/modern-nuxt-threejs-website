<script setup lang="ts">
import gsap from 'gsap'

const props = withDefaults(defineProps<{ href?: string; strength?: number }>(), { strength: 0.4 })

const el = ref<HTMLElement | null>(null)
const inner = ref<HTMLElement | null>(null)
let cleanup: (() => void) | null = null

onMounted(() => {
  const node = el.value
  const label = inner.value
  if (!node || !label) return
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

  const ease = 'elastic.out(1, 0.35)'
  const xTo = gsap.quickTo(node, 'x', { duration: 1.1, ease })
  const yTo = gsap.quickTo(node, 'y', { duration: 1.1, ease })
  const ixTo = gsap.quickTo(label, 'x', { duration: 1.1, ease })
  const iyTo = gsap.quickTo(label, 'y', { duration: 1.1, ease })

  const onMove = (e: PointerEvent) => {
    const r = node.getBoundingClientRect()
    const dx = e.clientX - (r.left + r.width / 2)
    const dy = e.clientY - (r.top + r.height / 2)
    xTo(dx * props.strength)
    yTo(dy * props.strength)
    ixTo(dx * props.strength * 0.45)
    iyTo(dy * props.strength * 0.45)
  }
  const onLeave = () => {
    xTo(0)
    yTo(0)
    ixTo(0)
    iyTo(0)
  }

  node.addEventListener('pointermove', onMove)
  node.addEventListener('pointerleave', onLeave)
  cleanup = () => {
    node.removeEventListener('pointermove', onMove)
    node.removeEventListener('pointerleave', onLeave)
  }
})

onBeforeUnmount(() => cleanup?.())
</script>

<template>
  <component :is="href ? 'a' : 'button'" ref="el" :href="href" class="magnetic" :type="href ? undefined : 'button'">
    <span ref="inner" class="magnetic-inner"><slot /></span>
  </component>
</template>

<style scoped>
.magnetic {
  position: relative;
  display: inline-grid;
  place-items: center;
  will-change: transform;
}

.magnetic-inner {
  position: relative;
  z-index: 1;
  display: inline-block;
  pointer-events: none;
}
</style>
