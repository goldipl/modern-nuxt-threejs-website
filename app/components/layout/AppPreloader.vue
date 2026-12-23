<script setup lang="ts">
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { profile } from '~/data/content'

const c = useContent()
const ready = useAppReady()
const { $lenis } = useNuxtApp()

const root = ref<HTMLElement | null>(null)
const count = ref(0)
const wordIndex = ref(0)
const done = ref(false)
const year = new Date().getFullYear()

let wordTimer: number | undefined
let tl: gsap.core.Timeline | null = null

onMounted(async () => {
  if (ready.value) {
    done.value = true
    return
  }
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
  window.scrollTo(0, 0)
  $lenis?.stop()

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const q = gsap.utils.selector(root.value)
  const counter = { v: 0 }
  const duration = reduce ? 0.4 : 2.1

  wordTimer = window.setInterval(() => {
    wordIndex.value = (wordIndex.value + 1) % c.value.preloader.length
  }, 380)

  tl = gsap.timeline({ paused: true })
  tl.to(counter, {
    v: 100,
    duration,
    ease: 'power3.inOut',
    onUpdate: () => { count.value = Math.round(counter.v) },
  })
    .to(q('.pl-bar i'), { scaleX: 1, duration, ease: 'power3.inOut' }, 0)
    .call(() => clearInterval(wordTimer))
    .to(q('.pl-inner > *'), { yPercent: -60, opacity: 0, duration: 0.6, ease: 'power3.in', stagger: 0.05 })
    .to(q('.pl-layer--ink'), { clipPath: 'inset(0% 0% 100% 0%)', duration: 1.1, ease: 'expo.inOut' }, '-=0.2')
    .to(q('.pl-layer--accent'), { clipPath: 'inset(0% 0% 100% 0%)', duration: 1.1, ease: 'expo.inOut' }, '-=0.92')
    .call(() => {
      ready.value = true
      $lenis?.start()
    }, [], '-=0.8')
    .call(() => {
      done.value = true
      ScrollTrigger.refresh()
    })

  // Czekamy na fonty (maks. 2,5 s), żeby pomiary tekstu były poprawne
  await Promise.race([document.fonts?.ready, new Promise(r => setTimeout(r, 2500))])
  tl.play()
})

onBeforeUnmount(() => {
  clearInterval(wordTimer)
  tl?.kill()
})
</script>

<template>
  <div v-if="!done" ref="root" class="preloader" aria-hidden="true">
    <div class="pl-layer pl-layer--accent" />
    <div class="pl-layer pl-layer--ink">
      <div class="pl-inner">
        <div class="pl-top">
          <span>© {{ profile.brand }}</span>
          <span>Portfolio — {{ year }}</span>
        </div>

        <div class="pl-word">
          <Transition name="pl-word">
            <span :key="wordIndex">{{ c.preloader[wordIndex] }}</span>
          </Transition>
        </div>

        <div class="pl-bottom">
          <div class="pl-bar"><i /></div>
          <div class="pl-count">
            {{ String(count).padStart(3, '0') }}<sup>%</sup>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.preloader {
  position: fixed;
  inset: 0;
  z-index: 999;
  pointer-events: all;
  /* Awaryjne ukrycie, gdyby JS się nie załadował */
  animation: pl-fallback 0s 9s forwards;
}

@keyframes pl-fallback {
  to { visibility: hidden; }
}

.pl-layer {
  position: absolute;
  inset: 0;
  clip-path: inset(0% 0% 0% 0%);
}

.pl-layer--accent {
  background: var(--grad-hero);
}

.pl-layer--ink {
  background: var(--ink);
}

.pl-inner {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: calc(var(--pad) + 6px) var(--pad);
}

.pl-top {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  color: var(--muted);
}

.pl-word {
  position: relative;
  height: 1.1em;
  overflow: hidden;
  font-size: clamp(40px, 7vw, 120px);
  font-weight: 300;
  letter-spacing: -0.04em;
  line-height: 1.1;
}

.pl-word span {
  position: absolute;
  left: 0;
  top: 0;
  background: linear-gradient(90deg, #ff5a70, #d10f2c);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.pl-word-enter-active,
.pl-word-leave-active {
  transition: transform 0.35s var(--ease-out), opacity 0.35s;
}

.pl-word-enter-from {
  transform: translateY(100%);
}

.pl-word-leave-to {
  transform: translateY(-100%);
  opacity: 0;
}

.pl-bottom {
  display: flex;
  align-items: flex-end;
  gap: 4vw;
}

.pl-bar {
  flex: 1;
  height: 2px;
  margin-bottom: 3vw;
  background: rgba(255, 255, 255, 0.12);
  overflow: hidden;
}

.pl-bar i {
  display: block;
  height: 100%;
  background: linear-gradient(90deg, var(--accent), var(--accent-deep));
  transform: scaleX(0);
  transform-origin: left;
}

.pl-count {
  font-size: clamp(80px, 18vw, 300px);
  font-weight: 200;
  line-height: 0.8;
  letter-spacing: -0.06em;
  font-variant-numeric: tabular-nums;
}

.pl-count sup {
  font-size: 0.22em;
  vertical-align: top;
  margin-left: 0.1em;
  color: var(--accent);
}
</style>
