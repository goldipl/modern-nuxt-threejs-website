<script setup lang="ts">
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { profile } from '~/data/content'

const c = useContent()
const ready = useAppReady()
const scrollTo = useScrollTo()

const root = ref<HTMLElement | null>(null)
const measure = ref<HTMLElement | null>(null)
const progress = ref(0)
const chars = Array.from(profile.lastName)

let mm: gsap.MatchMedia | null = null
let ro: ResizeObserver | null = null
let st: ScrollTrigger | null = null

/** Dopasowuje rozmiar nazwiska do pełnej szerokości ekranu. */
function fitName() {
  const wrap = root.value
  const m = measure.value
  if (!wrap || !m) return
  const w = m.getBoundingClientRect().width
  if (!w) return
  wrap.style.setProperty('--name-size', `${(100 * wrap.clientWidth * 0.96) / w}px`)
}

function playIntro() {
  if (!root.value || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const q = gsap.utils.selector(root.value)
  gsap.timeline({ defaults: { ease: 'expo.out' } })
    .from(q('.hero-name--solid .ch'), { yPercent: 120, rotateX: -110, duration: 1.9, stagger: 0.06 }, 0)
    .from(q('.hero-name--outline .ch'), { yPercent: 120, rotateX: -110, duration: 1.9, stagger: 0.06 }, 0)
    .from(q('.hero-tagline .line-inner, .hero-role .line-inner'), { yPercent: 115, duration: 1.4, stagger: 0.07 }, 0.25)
    .from(q('.hero-stats'), { y: 60, rotateX: -50, transformPerspective: 900, opacity: 0, duration: 1.5, transformOrigin: '50% 100%', clearProps: 'transform,opacity' }, 0.4)
    .from(q('.dial-svg'), { rotate: -140, scale: 0.55, opacity: 0, duration: 1.8, stagger: 0.15, clearProps: 'transform,opacity' }, 0.55)
    .from(q('.hero-typing, .hero-meta, .hero-scroll'), { y: 16, opacity: 0, duration: 1.1, stagger: 0.08 }, 0.8)
}

onMounted(() => {
  fitName()
  document.fonts?.ready.then(fitName)
  ro = new ResizeObserver(() => fitName())
  if (root.value) ro.observe(root.value)

  st = ScrollTrigger.create({
    trigger: root.value,
    start: 'top top',
    end: 'bottom top',
    onUpdate: (self) => { progress.value = self.progress },
  })

  mm = gsap.matchMedia()
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const q = gsap.utils.selector(root.value)
    gsap.to(q('.hero-name'), {
      yPercent: 30,
      ease: 'none',
      scrollTrigger: { trigger: root.value, start: 'top top', end: 'bottom top', scrub: true },
    })
    gsap.to(q('.hero-content'), {
      y: -110,
      opacity: 0,
      ease: 'none',
      scrollTrigger: { trigger: root.value, start: 'top top', end: '65% top', scrub: true },
    })
  })

  if (!ready.value) {
    const stop = watch(ready, (v) => {
      if (v) {
        playIntro()
        stop()
      }
    })
  }
})

onBeforeUnmount(() => {
  ro?.disconnect()
  st?.kill()
  mm?.revert()
})
</script>

<template>
  <section id="top" ref="root" class="hero">
    <h1 class="sr-only">{{ profile.firstName }} {{ profile.lastName }} — {{ c.hero.roleTop }} {{ c.hero.roleBottom }}</h1>

    <div class="hero-bg" aria-hidden="true">
      <div class="hero-glow hero-glow--center" />
      <div class="hero-glow hero-glow--right" />
      <div class="hero-glow hero-glow--left" />
      <div class="hero-grid" />
    </div>

    <!-- Nazwisko (pełne) — pod obiektem 3D -->
    <div class="hero-name hero-name--solid" aria-hidden="true">
      <span v-for="(ch, i) in chars" :key="i" class="ch">{{ ch }}</span>
    </div>

    <!-- Scena WebGL -->
    <div class="hero-canvas">
      <ClientOnly>
        <LazyBlobScene variant="hero" :progress="progress" />
      </ClientOnly>
    </div>

    <!-- Nazwisko (kontur) — nad obiektem 3D -->
    <div class="hero-name hero-name--outline" aria-hidden="true">
      <span v-for="(ch, i) in chars" :key="i" class="ch">{{ ch }}</span>
    </div>

    <div class="hero-content">
      <div class="hero-headline">
        <p class="hero-role">
          <span class="line"><span class="line-inner"><span class="slashes">//</span> {{ c.hero.roleTop }}</span></span>
          <span class="line"><span class="line-inner role-light">{{ c.hero.roleBottom }}</span></span>
        </p>
        <TypeWriter class="hero-typing" :words="c.hero.typing" :play="ready" />
        <p class="hero-meta"><span class="pulse-dot" />{{ c.hero.available }}</p>
      </div>

      <div class="hero-pitch">
        <p class="hero-tagline">
          <span v-for="(line, i) in c.hero.tagline" :key="`${i}-${line}`" class="line"><span class="line-inner">{{ line }}</span></span>
        </p>
        <div class="hero-stats">
          <template v-for="(s, i) in profile.stats" :key="s.id">
            <span v-if="i > 0" class="hero-stats-divider" aria-hidden="true" />
            <StatDial
              :value="s.value"
              :suffix="s.suffix"
              :label="c.hero.statLabels[s.id] ?? ''"
              :index="i + 1"
              :play="ready"
              :delay="0.6 + i * 0.15"
              :reverse="i % 2 === 1"
            />
          </template>
        </div>
      </div>
    </div>

    <button type="button" class="hero-scroll" @click="scrollTo('#work')">
      <span class="hero-scroll-line"><i /></span>
      <span>{{ c.hero.scroll }}</span>
    </button>

    <span ref="measure" class="hero-name-measure" aria-hidden="true">{{ profile.lastName }}</span>
  </section>
</template>

<style scoped>
.hero {
  --name-size: 24vw;
  position: relative;
  height: 100vh;
  height: 100svh;
  min-height: 620px;
  overflow: hidden;
  background: var(--grad-hero);
  color: #fff;
  isolation: isolate;
}

/* ---------- Tło ---------- */
.hero-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
}

.hero-glow {
  position: absolute;
  border-radius: 50%;
}

.hero-glow--center {
  left: 50%;
  top: 56%;
  width: min(78vw, 1200px);
  aspect-ratio: 1;
  transform: translate(-50%, -50%);
  background: radial-gradient(closest-side, rgba(255, 190, 200, 0.55), rgba(255, 60, 95, 0.22) 45%, transparent 75%);
}

.hero-glow--right {
  right: -18vw;
  top: -25vh;
  width: 70vw;
  height: 150vh;
  background: radial-gradient(closest-side, rgba(70, 2, 14, 0.55), transparent);
}

.hero-glow--left {
  left: -22vw;
  bottom: -40vh;
  width: 60vw;
  aspect-ratio: 1;
  background: radial-gradient(closest-side, rgba(255, 105, 135, 0.35), transparent);
}

.hero-grid {
  position: absolute;
  inset: 0;
  background-image: linear-gradient(90deg, rgba(255, 255, 255, 0.07) 1px, transparent 1px);
  background-size: calc(100% / 6) 100%;
  mask-image: linear-gradient(to bottom, transparent, #000 25%, #000 70%, transparent);
  -webkit-mask-image: linear-gradient(to bottom, transparent, #000 25%, #000 70%, transparent);
}

/* ---------- Nazwisko ---------- */
.hero-name {
  position: absolute;
  left: 0;
  right: 0;
  bottom: calc(var(--name-size) * -0.07);
  display: flex;
  justify-content: center;
  font-size: var(--name-size);
  font-weight: 300;
  line-height: 0.8;
  letter-spacing: -0.05em;
  white-space: nowrap;
  pointer-events: none;
  user-select: none;
  perspective: 1600px;
}

.hero-name .ch {
  display: inline-block;
  transform-origin: 50% 100%;
}

.hero-name--solid {
  z-index: 1;
  color: #fff;
}

.hero-name--outline {
  z-index: 3;
  color: transparent;
  -webkit-text-stroke: 1.2px rgba(255, 255, 255, 0.6);
}

.hero-name-measure {
  position: absolute;
  left: 0;
  top: 0;
  visibility: hidden;
  font-size: 100px;
  font-weight: 300;
  letter-spacing: -0.05em;
  white-space: nowrap;
  pointer-events: none;
}

.hero-canvas {
  position: absolute;
  inset: 0;
  z-index: 2;
  pointer-events: none;
}

/* ---------- Treść ---------- */
.hero-content {
  position: absolute;
  inset: 0;
  z-index: 4;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: calc(var(--header-h) + 11vh) var(--pad) 0;
  pointer-events: none;
}

.hero-content > * {
  pointer-events: auto;
}

/* Lewa kolumna: rola + typing; prawa: tagline + statystyki */
.hero-headline {
  width: 33vw;
}

.hero-pitch {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  max-width: 36vw;
}

.hero-tagline {
  text-align: right;
  font-size: clamp(15px, 1.62vw, 30px);
  font-weight: 500;
  line-height: 1.02;
  letter-spacing: -0.015em;
  text-transform: uppercase;
}

.line {
  display: block;
  overflow: hidden;
  padding-bottom: 0.06em;
}

.line-inner {
  display: block;
}

/* Szklana kapsuła z dwiema tarczami */
.hero-stats {
  --dial: clamp(56px, 4.96vw, 88px);
  display: flex;
  align-items: center;
  gap: clamp(11px, 1.2vw, 21px);
  width: fit-content;
  max-width: 100%;
  margin-top: clamp(20px, 4vh, 44px);
  padding: clamp(6px, 0.48vw, 9px) clamp(14px, 1.44vw, 26px) clamp(6px, 0.48vw, 9px) clamp(6px, 0.48vw, 9px);
  border: 1px solid rgba(255, 255, 255, 0.26);
  border-radius: 999px;
  background: linear-gradient(120deg, rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.07));
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.28), 0 30px 60px -30px rgba(50, 2, 10, 0.6);
}

.hero-stats-divider {
  flex: none;
  align-self: stretch;
  width: 1px;
  margin: 8px 0;
  background: linear-gradient(transparent, rgba(255, 255, 255, 0.5), transparent);
}

.hero-role {
  font-size: clamp(36px, 4.5vw, 84px);
  font-weight: 300;
  line-height: 0.98;
  letter-spacing: -0.035em;
}

.slashes {
  margin-right: 0.05em;
}

.role-light {
  color: rgba(255, 255, 255, 0.68);
}

.hero-typing {
  margin-top: clamp(16px, 3vh, 34px);
  font-size: clamp(14px, 1.35vw, 22px);
}

.hero-meta {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 14px;
  font-size: 13px;
  color: rgba(255, 255, 255, 0.85);
}

.pulse-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--green);
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0% { box-shadow: 0 0 0 0 rgba(60, 255, 143, 0.6); }
  70% { box-shadow: 0 0 0 10px rgba(60, 255, 143, 0); }
  100% { box-shadow: 0 0 0 0 rgba(60, 255, 143, 0); }
}

/* ---------- Scroll ---------- */
.hero-scroll {
  position: absolute;
  z-index: 4;
  right: var(--pad);
  bottom: calc(var(--name-size) * 0.74 + 18px);
  display: flex;
  align-items: center;
  gap: 12px;
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.hero-scroll-line {
  position: relative;
  width: 56px;
  height: 1px;
  overflow: hidden;
  background: rgba(255, 255, 255, 0.3);
}

.hero-scroll-line i {
  position: absolute;
  inset: 0;
  background: #fff;
  animation: scroll-line 2.2s var(--ease-in-out) infinite;
}

@keyframes scroll-line {
  0% { transform: translateX(-100%); }
  50% { transform: translateX(0); }
  100% { transform: translateX(100%); }
}

/* ---------- Responsywność ---------- */
@media (max-width: 1100px) {
  .hero-headline {
    width: 40vw;
  }

  .hero-pitch {
    max-width: 44vw;
  }
}

@media (max-width: 820px) {
  .hero-content {
    flex-direction: column;
    justify-content: flex-start;
    gap: 26px;
    padding-top: calc(var(--header-h) + 22px);
  }

  .hero-headline {
    width: auto;
  }

  .hero-pitch {
    align-items: flex-start;
    max-width: none;
  }

  .hero-tagline {
    text-align: left;
  }

  .hero-role {
    font-size: clamp(40px, 12vw, 64px);
  }

  .hero-typing {
    margin-top: 12px;
    font-size: 15px;
  }

  .hero-tagline {
    font-size: 15px;
  }

  .hero-stats {
    --dial: 48px;
    gap: 10px;
    margin-top: 18px;
    padding-right: 13px;
  }

  .hero-scroll {
    display: none;
  }
}

@media (max-height: 720px) and (min-width: 821px) {
  .hero-content {
    padding-top: calc(var(--header-h) + 6vh);
  }

  .hero-stats {
    --dial: 50px;
  }
}
</style>
