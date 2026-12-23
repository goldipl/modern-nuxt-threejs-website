<script setup lang="ts">
import gsap from 'gsap'
import { profile } from '~/data/content'

const c = useContent()
const root = ref<HTMLElement | null>(null)
const time = ref('--:--')
let timer: number | undefined
let mm: gsap.MatchMedia | null = null

onMounted(() => {
  const fmt = new Intl.DateTimeFormat('pl-PL', { hour: '2-digit', minute: '2-digit', timeZone: profile.timezone })
  const update = () => { time.value = fmt.format(new Date()) }
  update()
  timer = window.setInterval(update, 15_000)

  mm = gsap.matchMedia()
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const q = gsap.utils.selector(root.value)
    gsap.from(q('.contact-line .split-char'), {
      yPercent: 120,
      rotateX: -90,
      duration: 1.6,
      ease: 'expo.out',
      stagger: 0.03,
      scrollTrigger: { trigger: q('.contact-title')[0], start: 'top 80%' },
    })
    gsap.from(q('.contact-cta, .contact-detail'), {
      y: 60,
      opacity: 0,
      duration: 1.3,
      ease: 'expo.out',
      stagger: 0.08,
      scrollTrigger: { trigger: q('.contact-row')[0], start: 'top 90%' },
    })
  })
})

onBeforeUnmount(() => {
  clearInterval(timer)
  mm?.revert()
})
</script>

<template>
  <section id="contact" ref="root" class="contact">
    <div class="contact-canvas">
      <ClientOnly>
        <LazyBlobScene variant="contact" />
      </ClientOnly>
    </div>

    <div class="container contact-inner">
      <p class="section-label is-light">(06) — {{ c.contact.label }}</p>

      <h2 class="contact-title">
        <SplitText
          v-for="(line, i) in c.contact.lines"
          :key="`${i}-${line}`"
          :text="line"
          class="contact-line"
          :class="{ 'is-light': i === 1 }"
        />
      </h2>

      <div class="contact-row">
        <MagneticButton :href="`mailto:${profile.email}`" class="contact-cta">
          {{ c.contact.button }}
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" /></svg>
        </MagneticButton>

        <dl class="contact-details">
          <div class="contact-detail">
            <dt>{{ c.contact.emailLabel }}</dt>
            <dd><a :href="`mailto:${profile.email}`" class="contact-email link-underline">{{ profile.email }}</a></dd>
          </div>
          <div class="contact-detail">
            <dt>{{ c.contact.socialsLabel }}</dt>
            <dd>
              <ul class="contact-socials">
                <li v-for="s in profile.socials" :key="s.label">
                  <a :href="s.href" target="_blank" rel="noopener noreferrer" class="link-underline">{{ s.label }}</a>
                </li>
              </ul>
            </dd>
          </div>
          <div class="contact-detail">
            <dt>{{ c.contact.timeLabel }}</dt>
            <dd>{{ time }} · {{ profile.location }}</dd>
          </div>
        </dl>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact {
  position: relative;
  min-height: 100vh;
  min-height: 100svh;
  display: flex;
  align-items: center;
  padding-block: clamp(120px, 14vw, 200px) clamp(64px, 8vw, 120px);
  overflow: hidden;
  background: var(--grad-hero);
  isolation: isolate;
}

.contact::before {
  content: '';
  position: absolute;
  right: -10vw;
  top: 50%;
  width: 70vw;
  aspect-ratio: 1;
  transform: translateY(-50%);
  border-radius: 50%;
  background: radial-gradient(closest-side, rgba(255, 190, 200, 0.45), transparent 70%);
  z-index: -1;
}

.contact-canvas {
  position: absolute;
  top: 0;
  bottom: 0;
  right: -6vw;
  width: 62vw;
  z-index: 0;
  pointer-events: none;
}

.contact-inner {
  position: relative;
  z-index: 1;
  display: grid;
  gap: clamp(28px, 4vw, 56px);
}

.contact-title {
  font-size: clamp(40px, 11vw, 210px);
  font-weight: 300;
  line-height: 0.9;
  letter-spacing: -0.055em;
  perspective: 1200px;
}

.contact-line.is-light {
  color: rgba(255, 255, 255, 0.62);
}

.contact-title :deep(.split-char) {
  transform-origin: 50% 100%;
}

.contact-row {
  display: flex;
  align-items: center;
  gap: clamp(32px, 5vw, 96px);
}

.contact-cta {
  flex-shrink: 0;
  width: clamp(150px, 13vw, 210px);
  aspect-ratio: 1;
  border-radius: 50%;
  background: #fff;
  color: var(--ink);
  font-size: 15px;
  font-weight: 600;
  text-align: center;
  overflow: hidden;
  box-shadow: 0 30px 60px -24px rgba(50, 2, 10, 0.6);
}

.contact-cta::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: var(--ink);
  transform: scale(0);
  transition: transform 0.6s var(--ease-out);
}

.contact-cta:hover::before {
  transform: scale(1);
}

.contact-cta {
  transition: color 0.4s;
}

.contact-cta:hover {
  color: #fff;
}

.contact-cta svg {
  width: 22px;
  height: 22px;
  margin: 8px auto 0;
}

.contact-details {
  display: grid;
  grid-template-columns: repeat(3, auto);
  gap: 24px clamp(24px, 4vw, 64px);
}

.contact-detail dt {
  margin-bottom: 8px;
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.7);
}

.contact-detail dd {
  font-size: 16px;
}

.contact-email {
  font-size: clamp(16px, 1.3vw, 22px);
}

.contact-socials {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 16px;
}

@media (max-width: 1100px) {
  .contact-details {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 760px) {
  .contact-canvas {
    width: 100vw;
    right: -30vw;
    opacity: 0.8;
  }

  .contact-row {
    flex-direction: column;
    align-items: flex-start;
  }

  .contact-details {
    grid-template-columns: 1fr;
  }
}
</style>
