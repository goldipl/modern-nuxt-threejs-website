<script setup lang="ts">
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const c = useContent()
const scrollTo = useScrollTo()
const root = ref<HTMLElement | null>(null)
const open = ref(0)
let mm: gsap.MatchMedia | null = null
let refreshTimer: number | undefined

function toggle(i: number) {
  open.value = open.value === i ? -1 : i
  // Wysokość strony się zmienia — odświeżamy pozycje ScrollTriggerów
  clearTimeout(refreshTimer)
  refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 650)
}

onMounted(() => {
  mm = gsap.matchMedia()
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const q = gsap.utils.selector(root.value)
    gsap.from(q('.faq-title .split-char'), {
      yPercent: 115,
      rotate: 6,
      duration: 1.3,
      ease: 'expo.out',
      stagger: 0.025,
      scrollTrigger: { trigger: root.value, start: 'top 75%' },
    })
    gsap.from(q('.faq-item'), {
      y: 50,
      opacity: 0,
      duration: 1.2,
      ease: 'expo.out',
      stagger: 0.08,
      scrollTrigger: { trigger: q('.faq-list')[0], start: 'top 85%' },
    })
  })
})

onBeforeUnmount(() => {
  mm?.revert()
  clearTimeout(refreshTimer)
})
</script>

<template>
  <section id="faq" ref="root" class="faq section">
    <div class="container faq-grid">
      <div class="faq-aside">
        <p class="section-label is-dark">(05) — {{ c.faq.label }}</p>
        <SplitText as="h2" class="display faq-title" :text="c.faq.title" />
        <p class="faq-aside-text">{{ c.faq.aside }}</p>
        <a href="#contact" class="faq-cta" @click.prevent="scrollTo('#contact')">
          <span class="roll"><span>{{ c.faq.asideCta }} →</span><span aria-hidden="true">{{ c.faq.asideCta }} →</span></span>
        </a>
      </div>

      <div class="faq-list">
        <div v-for="(item, i) in c.faq.items" :key="i" class="faq-item" :class="{ 'is-open': open === i }">
          <h3>
            <button
              :id="`faq-q-${i}`"
              type="button"
              class="faq-q"
              :aria-expanded="open === i"
              :aria-controls="`faq-a-${i}`"
              @click="toggle(i)"
            >
              <span class="faq-num">0{{ i + 1 }}</span>
              <span class="faq-q-text">{{ item.q }}</span>
              <span class="faq-icon" aria-hidden="true"><i /><i /></span>
            </button>
          </h3>
          <div :id="`faq-a-${i}`" class="faq-a" role="region" :aria-labelledby="`faq-q-${i}`">
            <div class="faq-a-inner">
              <p>{{ item.a }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.faq {
  background: var(--paper);
  color: var(--ink);
}

.faq-grid {
  display: grid;
  grid-template-columns: 1fr 1.3fr;
  gap: clamp(40px, 6vw, 120px);
  align-items: start;
}

.faq-aside {
  position: sticky;
  top: calc(var(--header-h) + 40px);
  display: grid;
  gap: 26px;
  justify-items: start;
}

.faq-aside-text {
  max-width: 36ch;
  color: var(--muted-dark);
}

.faq-cta {
  padding: 14px 22px;
  border-radius: 8px;
  background: var(--ink);
  color: #fff;
  font-weight: 600;
  font-size: 14px;
  transition: background-color 0.4s;
}

.faq-cta:hover {
  background: var(--accent);
}

.faq-list {
  border-top: 1px solid var(--line-dark);
}

.faq-item {
  border-bottom: 1px solid var(--line-dark);
}

.faq-q {
  display: grid;
  grid-template-columns: 44px 1fr 40px;
  align-items: center;
  gap: 16px;
  width: 100%;
  padding: 28px 0;
  text-align: left;
}

.faq-num {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--accent);
}

.faq-q-text {
  font-size: clamp(20px, 1.8vw, 30px);
  font-weight: 400;
  letter-spacing: -0.025em;
  line-height: 1.15;
  transition: transform 0.6s var(--ease-out);
}

.faq-q:hover .faq-q-text {
  transform: translateX(10px);
}

.faq-icon {
  position: relative;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 1px solid var(--line-dark);
  transition: background-color 0.4s, border-color 0.4s, transform 0.6s var(--ease-out);
}

.faq-icon i {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 14px;
  height: 1.5px;
  margin: -0.75px 0 0 -7px;
  background: currentColor;
  transition: transform 0.6s var(--ease-out);
}

.faq-icon i:last-child {
  transform: rotate(90deg);
}

.is-open .faq-icon {
  background: var(--accent);
  border-color: var(--accent);
  color: #fff;
  transform: rotate(180deg);
}

.is-open .faq-icon i:last-child {
  transform: rotate(0deg);
}

.faq-a {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.6s var(--ease-out);
}

.is-open .faq-a {
  grid-template-rows: 1fr;
}

.faq-a-inner {
  overflow: hidden;
}

.faq-a p {
  max-width: 60ch;
  padding: 0 56px 30px 60px;
  color: var(--muted-dark);
  font-size: 16px;
  opacity: 0;
  transform: translateY(-10px);
  transition: opacity 0.5s, transform 0.6s var(--ease-out);
}

.is-open .faq-a p {
  opacity: 1;
  transform: none;
  transition-delay: 0.1s;
}

@media (max-width: 900px) {
  .faq-grid {
    grid-template-columns: 1fr;
  }

  .faq-aside {
    position: static;
  }

  .faq-a p {
    padding: 0 0 26px;
  }
}
</style>
