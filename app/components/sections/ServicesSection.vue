<script setup lang="ts">
import gsap from 'gsap'

const c = useContent()
const scrollTo = useScrollTo()
const root = ref<HTMLElement | null>(null)
let mm: gsap.MatchMedia | null = null

onMounted(() => {
  mm = gsap.matchMedia()
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const q = gsap.utils.selector(root.value)

    gsap.from(q('.services-title .split-char'), {
      yPercent: 115,
      rotate: 6,
      duration: 1.3,
      ease: 'expo.out',
      stagger: 0.025,
      scrollTrigger: { trigger: q('.services-head')[0], start: 'top 80%' },
    })

    q('.service').forEach((row) => {
      gsap.from(row, {
        clipPath: 'inset(0% 0% 100% 0%)',
        y: 60,
        duration: 1.3,
        ease: 'expo.out',
        scrollTrigger: { trigger: row, start: 'top 92%' },
      })
    })

    gsap.from(q('.services-ring'), {
      rotateX: 90,
      opacity: 0,
      duration: 2,
      ease: 'expo.out',
      scrollTrigger: { trigger: q('.services-head')[0], start: 'top 75%' },
    })
  })
})

onBeforeUnmount(() => mm?.revert())
</script>

<template>
  <section id="services" ref="root" class="services section">
    <div class="container">
      <header class="services-head">
        <div class="services-head-text">
          <p class="section-label is-light">(03) — {{ c.services.label }}</p>
          <SplitText as="h2" class="display services-title" :text="c.services.title" />
          <p class="services-intro">{{ c.services.intro }}</p>
        </div>
        <div class="services-ring">
          <RingText :text="c.services.ring" :size="34" />
        </div>
      </header>

      <ul class="services-list">
        <li v-for="(s, i) in c.services.items" :key="s.title" class="service">
          <a href="#contact" class="service-link" @click.prevent="scrollTo('#contact')">
            <span class="service-num">0{{ i + 1 }}</span>
            <h3 class="service-title">{{ s.title }}</h3>
            <div class="service-body">
              <p class="service-desc">{{ s.desc }}</p>
              <ul class="service-tags">
                <li v-for="t in s.tags" :key="t">{{ t }}</li>
              </ul>
            </div>
            <span class="service-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" /></svg>
            </span>
          </a>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.services {
  background: var(--grad-hero);
  color: #fff;
  overflow: hidden;
}

.services-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 40px;
  margin-bottom: clamp(48px, 6vw, 96px);
}

.services-head-text {
  display: grid;
  gap: 26px;
}

.services-head .section-label {
  color: rgba(255, 255, 255, 0.8);
}

.services-intro {
  max-width: 42ch;
  font-size: clamp(16px, 1.25vw, 20px);
  color: rgba(255, 255, 255, 0.85);
}

.services-ring {
  flex-shrink: 0;
  margin-right: 4vw;
}

.services-list {
  border-top: 1px solid rgba(255, 255, 255, 0.3);
}

.service {
  border-bottom: 1px solid rgba(255, 255, 255, 0.3);
}

.service-link {
  position: relative;
  display: grid;
  grid-template-columns: 70px 1.1fr 1fr 56px;
  align-items: center;
  gap: 24px;
  padding: clamp(24px, 2.6vw, 44px) 12px;
  overflow: hidden;
  isolation: isolate;
  transition: color 0.5s;
}

.service-link::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background: var(--ink);
  transform: scaleY(0);
  transform-origin: bottom;
  transition: transform 0.7s var(--ease-out);
}

.service-link:hover::before {
  transform: scaleY(1);
}

.service-num {
  font-family: var(--font-mono);
  font-size: 13px;
  opacity: 0.8;
}

.service-title {
  font-size: clamp(28px, 3.6vw, 64px);
  font-weight: 300;
  letter-spacing: -0.04em;
  line-height: 1;
  transition: transform 0.7s var(--ease-out);
}

.service-link:hover .service-title {
  transform: translateX(20px);
}

.service-desc {
  max-width: 44ch;
  font-size: 15px;
  color: rgba(255, 255, 255, 0.88);
}

.service-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 12px;
}

.service-tags li {
  padding: 4px 10px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.4);
  font-family: var(--font-mono);
  font-size: 11px;
}

.service-icon {
  display: grid;
  place-items: center;
  width: 52px;
  height: 52px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.5);
  transition: transform 0.7s var(--ease-out), background-color 0.4s, border-color 0.4s;
}

.service-icon svg {
  width: 22px;
  height: 22px;
}

.service-link:hover .service-icon {
  transform: rotate(45deg);
  background: var(--orange);
  border-color: var(--orange);
}

@media (max-width: 960px) {
  .services-head {
    flex-direction: column;
    align-items: flex-start;
  }

  .services-ring {
    align-self: center;
    margin: 0;
  }

  .service-link {
    grid-template-columns: 44px 1fr 44px;
    gap: 14px 16px;
  }

  .service-body {
    grid-column: 2 / 3;
  }

  .service-icon {
    grid-row: 1;
    grid-column: 3;
    width: 44px;
    height: 44px;
  }
}
</style>
