<script setup lang="ts">
import gsap from 'gsap'

const props = withDefaults(
  defineProps<{
    value: number
    label: string
    suffix?: string
    variant?: 'solid' | 'glass'
    play?: boolean
    delay?: number
  }>(),
  { suffix: '+', variant: 'solid', play: false, delay: 0 },
)

const display = ref(props.value)

onMounted(() => {
  const run = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const o = { v: 0 }
    display.value = 0
    gsap.to(o, {
      v: props.value,
      duration: 2,
      delay: props.delay,
      ease: 'power3.out',
      onUpdate: () => { display.value = Math.round(o.v) },
    })
  }
  if (!props.play) {
    const stop = watch(() => props.play, (p) => {
      if (p) {
        run()
        stop()
      }
    })
  }
})
</script>

<template>
  <div class="stat-card" :class="`stat-card--${variant}`">
    <div class="stat-value">
      <span>{{ display }}</span><span class="stat-suffix">{{ suffix }}</span>
    </div>
    <div class="stat-label">{{ label }}</div>
  </div>
</template>

<style scoped>
.stat-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  width: clamp(132px, 13.6vw, 240px);
  aspect-ratio: 1.38;
  padding: clamp(10px, 0.9vw, 16px);
  border-radius: 6px;
  transition: transform 0.6s var(--ease-out), box-shadow 0.6s var(--ease-out);
}

.stat-card:hover {
  transform: translateY(-6px);
}

.stat-card--solid {
  background: #fff;
  color: var(--ink);
  box-shadow: 0 20px 50px -20px rgba(80, 10, 0, 0.5);
}

.stat-card--glass {
  background: rgba(255, 255, 255, 0.16);
  border: 1px solid rgba(255, 255, 255, 0.28);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  color: #fff;
}

.stat-value {
  font-size: clamp(32px, 3.3vw, 60px);
  font-weight: 400;
  line-height: 1;
  letter-spacing: -0.04em;
  font-variant-numeric: tabular-nums;
}

.stat-card--solid .stat-value {
  color: var(--orange);
}

.stat-suffix {
  margin-left: 0.04em;
}

.stat-label {
  font-size: clamp(11px, 0.78vw, 14px);
  font-weight: 500;
  line-height: 1.2;
}
</style>
