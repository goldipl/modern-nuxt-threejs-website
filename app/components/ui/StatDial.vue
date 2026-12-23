<script setup lang="ts">
import gsap from 'gsap'

const props = withDefaults(
  defineProps<{
    value: number
    label: string
    index?: number
    suffix?: string
    play?: boolean
    delay?: number
    /** Kierunek obiegu księżyca wokół tarczy. */
    reverse?: boolean
  }>(),
  { index: 1, suffix: '+', play: false, delay: 0, reverse: false },
)

const R = 41
const MAX_SEGMENTS = 24

const display = ref(props.value)

/** Jeden segment pierścienia na jednostkę (np. rok), maksymalnie 24. */
const segments = computed(() => Math.min(Math.max(Math.round(props.value), 1), MAX_SEGMENTS))
/** Przerwa między segmentami jako ułamek segmentu: ~5 jednostek viewBoxa. */
const gap = computed(() => Math.min(0.5, (5 * segments.value) / (2 * Math.PI * R)))
const lit = computed(() => (props.value > 0 ? Math.round((display.value / props.value) * segments.value) : 0))
const idx = computed(() => String(props.index).padStart(2, '0'))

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
  <div class="stat-dial" :class="{ 'is-reverse': reverse }" :style="{ '--n': segments }">
    <div class="dial">
      <svg class="dial-svg" viewBox="0 0 100 100" aria-hidden="true">
        <g class="dial-orbit">
          <circle class="dial-orbit-path" cx="50" cy="50" r="48.5" />
          <circle class="dial-moon" cx="50" cy="1.5" r="2.6" />
        </g>
        <circle class="dial-core" cx="50" cy="50" r="35" />
        <g class="dial-ring">
          <circle
            v-for="i in segments"
            :key="i"
            class="dial-seg"
            :class="{ 'is-on': i <= lit }"
            cx="50"
            cy="50"
            :r="R"
            :pathLength="segments"
            :stroke-dasharray="`${1 - gap} ${segments}`"
            :stroke-dashoffset="-(i - 1) - gap / 2"
          />
        </g>
      </svg>
      <span class="dial-value"><span>{{ display }}</span><span class="dial-suffix">{{ suffix }}</span></span>
    </div>
    <p class="stat-text">
      <span class="stat-index" aria-hidden="true">({{ idx }})</span>
      <span class="stat-label">{{ label }}</span>
    </p>
  </div>
</template>

<style scoped>
/* Wszystkie wymiary liczone od --dial (średnica tarczy), więc rodzic skaluje całość jedną zmienną. */
.stat-dial {
  display: flex;
  align-items: center;
  gap: calc(var(--dial, 80px) * 0.15);
  min-width: 0;
}

.dial {
  position: relative;
  display: grid;
  flex: none;
  place-items: center;
  width: var(--dial, 80px);
  aspect-ratio: 1;
}

.dial-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
}

/* ---------- Tarcza ---------- */
.dial-core {
  fill: rgba(255, 255, 255, 0.12);
  stroke: rgba(255, 255, 255, 0.22);
  stroke-width: 0.6;
  transition: fill 0.5s ease;
}

.stat-dial:hover .dial-core {
  fill: rgba(255, 255, 255, 0.2);
}

/* ---------- Pierścień z segmentami ---------- */
.dial-ring {
  transform-box: view-box;
  transform-origin: 50% 50%;
  transform: rotate(-90deg);
  transition: transform 0.9s var(--ease-out);
}

.stat-dial:hover .dial-ring {
  transform: rotate(calc(-90deg + 360deg / var(--n)));
}

.dial-seg {
  fill: none;
  stroke: rgba(255, 255, 255, 0.22);
  stroke-width: 4.5;
  transition: stroke 0.35s ease;
}

.dial-seg.is-on {
  stroke: #fff;
}

/* ---------- Orbita z księżycem ---------- */
.dial-orbit {
  transform-box: view-box;
  transform-origin: 50% 50%;
  animation: dial-orbit 9s linear infinite;
}

.is-reverse .dial-orbit {
  animation-direction: reverse;
  animation-duration: 12s;
}

.dial-orbit-path {
  fill: none;
  stroke: rgba(255, 255, 255, 0.3);
  stroke-width: 0.6;
}

.dial-moon {
  fill: #fff;
}

@keyframes dial-orbit {
  to { transform: rotate(360deg); }
}

/* ---------- Liczba ---------- */
.dial-value {
  position: relative;
  font-size: calc(var(--dial, 80px) * 0.3);
  font-weight: 400;
  line-height: 1;
  letter-spacing: -0.05em;
  font-variant-numeric: tabular-nums;
  transition: transform 0.6s var(--ease-out);
}

.stat-dial:hover .dial-value {
  transform: scale(1.08);
}

.dial-suffix {
  margin-left: 0.02em;
  color: rgba(255, 255, 255, 0.62);
}

/* ---------- Opis ---------- */
.stat-text {
  display: flex;
  flex-direction: column;
  gap: calc(var(--dial, 80px) * 0.06);
  min-width: 0;
}

.stat-index {
  font-family: var(--font-mono);
  font-size: max(9px, calc(var(--dial, 80px) * 0.118));
  letter-spacing: 0.08em;
  color: rgba(255, 255, 255, 0.62);
}

.stat-label {
  font-size: max(11px, calc(var(--dial, 80px) * 0.165));
  font-weight: 500;
  line-height: 1.16;
  white-space: pre-line;
}

@media (prefers-reduced-motion: reduce) {
  .dial-orbit {
    animation: none;
  }
}
</style>
