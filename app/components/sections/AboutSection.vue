<script setup lang="ts">
import gsap from 'gsap'
import { techStack } from '~/data/content'

const c = useContent()
const root = ref<HTMLElement | null>(null)
let mm: gsap.MatchMedia | null = null

onMounted(() => {
  mm = gsap.matchMedia()
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const q = gsap.utils.selector(root.value)

    // Słowa „zapalają się” wraz ze scrollem
    gsap.fromTo(
      q('.about-statement .split-word-inner'),
      { opacity: 0.14 },
      {
        opacity: 1,
        ease: 'none',
        stagger: 0.1,
        scrollTrigger: { trigger: q('.about-statement')[0], start: 'top 80%', end: 'bottom 45%', scrub: true },
      },
    )

    gsap.from(q('.about-fact'), {
      y: 40,
      opacity: 0,
      duration: 1.2,
      ease: 'expo.out',
      stagger: 0.1,
      scrollTrigger: { trigger: q('.about-facts')[0], start: 'top 88%' },
    })

    gsap.from(q('.about-visual'), {
      scale: 0.7,
      rotate: -12,
      opacity: 0,
      duration: 1.8,
      ease: 'expo.out',
      scrollTrigger: { trigger: q('.about-visual')[0], start: 'top 85%' },
    })
  })
})

onBeforeUnmount(() => mm?.revert())
</script>

<template>
  <section id="about" ref="root" class="about section">
    <div class="container about-grid">
      <div class="about-text">
        <p class="section-label">(02) — {{ c.about.label }}</p>
        <SplitText as="p" mode="words" class="about-statement" :text="c.about.statement" />
        <dl class="about-facts">
          <div v-for="f in c.about.facts" :key="f.k" class="about-fact">
            <dt>{{ f.k }}</dt>
            <dd>{{ f.v }}</dd>
          </div>
        </dl>
      </div>

      <div class="about-visual">
        <p class="about-visual-title">{{ c.about.sphereTitle }}</p>
        <TechSphere :items="techStack" />
        <p class="about-hint">↻ {{ c.about.sphereHint }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about {
  background: var(--ink);
  border-top: 1px solid var(--line);
}

.about-grid {
  display: grid;
  grid-template-columns: 1.15fr 1fr;
  align-items: center;
  gap: clamp(40px, 6vw, 120px);
}

.about-text {
  display: grid;
  gap: clamp(28px, 3vw, 48px);
}

.about-statement {
  font-size: clamp(26px, 3vw, 54px);
  font-weight: 350;
  line-height: 1.12;
  letter-spacing: -0.03em;
}

.about-facts {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  padding-top: 28px;
  border-top: 1px solid var(--line);
}

.about-fact dt {
  margin-bottom: 6px;
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--orange);
}

.about-fact dd {
  font-size: 15px;
  color: rgba(255, 255, 255, 0.85);
}

.about-visual {
  position: relative;
  text-align: center;
}

.about-visual-title {
  font-family: var(--font-mono);
  font-size: 12px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--muted);
}

.about-hint {
  margin-top: 6px;
  font-size: 13px;
  color: var(--muted);
}

@media (max-width: 960px) {
  .about-grid {
    grid-template-columns: 1fr;
  }

  .about-visual {
    max-width: 520px;
    width: 100%;
    margin-inline: auto;
  }
}

@media (max-width: 560px) {
  .about-facts {
    grid-template-columns: 1fr;
  }
}
</style>
