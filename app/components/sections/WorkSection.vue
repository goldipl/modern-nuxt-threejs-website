<script setup lang="ts">
import gsap from 'gsap'
import { projects } from '~/data/content'

const c = useContent()
const root = ref<HTMLElement | null>(null)

const items = computed(() =>
  projects.map((p, i) => ({ ...p, ...c.value.work.projects[i]! })),
)

let mm: gsap.MatchMedia | null = null

onMounted(() => {
  mm = gsap.matchMedia()
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const q = gsap.utils.selector(root.value)

    gsap.from(q('.work-title .split-char'), {
      yPercent: 115,
      rotate: 6,
      duration: 1.3,
      ease: 'expo.out',
      stagger: 0.025,
      scrollTrigger: { trigger: q('.work-head')[0], start: 'top 82%' },
    })
    gsap.from(q('.work-intro, .work-count'), {
      y: 30,
      opacity: 0,
      duration: 1.2,
      ease: 'expo.out',
      stagger: 0.1,
      scrollTrigger: { trigger: q('.work-head')[0], start: 'top 75%' },
    })

    q('.project').forEach((el) => {
      gsap.from(el, {
        y: 160,
        rotateX: 22,
        opacity: 0,
        duration: 1.5,
        ease: 'expo.out',
        transformOrigin: '50% 0%',
        scrollTrigger: { trigger: el, start: 'top 92%' },
      })
      const layer = el.querySelector('.cover-parallax')
      if (layer) {
        gsap.fromTo(layer, { yPercent: -9 }, {
          yPercent: 9,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
        })
      }
    })
  })
})

onBeforeUnmount(() => mm?.revert())
</script>

<template>
  <section id="work" ref="root" class="work section">
    <div class="container">
      <header class="work-head">
        <p class="section-label">(01) — {{ c.work.label }}</p>
        <div class="work-head-row">
          <SplitText as="h2" class="display work-title" :text="c.work.title" />
          <span class="work-count">({{ String(items.length).padStart(2, '0') }})</span>
        </div>
        <p class="work-intro">{{ c.work.intro }}</p>
      </header>

      <div class="work-grid">
        <ProjectCard
          v-for="(p, i) in items"
          :key="p.id"
          :index="i"
          :project="p"
          :view-label="c.work.view"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.work {
  background: var(--ink);
}

.work-head {
  display: grid;
  gap: 28px;
  margin-bottom: clamp(56px, 8vw, 120px);
}

.work-head-row {
  display: flex;
  align-items: flex-start;
  gap: 16px;
}

.work-count {
  font-family: var(--font-mono);
  font-size: clamp(14px, 1.2vw, 20px);
  color: var(--orange);
}

.work-intro {
  max-width: 40ch;
  font-size: clamp(16px, 1.25vw, 20px);
  color: var(--muted);
}

.work-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(64px, 7vw, 120px) clamp(24px, 4vw, 72px);
  perspective: 1800px;
}

.work-grid > :nth-child(even) {
  margin-top: clamp(80px, 12vw, 220px);
}

@media (max-width: 860px) {
  .work-grid {
    grid-template-columns: 1fr;
  }

  .work-grid > :nth-child(even) {
    margin-top: 0;
  }
}
</style>
