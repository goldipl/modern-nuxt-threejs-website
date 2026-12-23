<script setup lang="ts">
import gsap from 'gsap'

const c = useContent()
const scrollTo = useScrollTo()
const root = ref<HTMLElement | null>(null)
const track = ref<HTMLElement | null>(null)
const bar = ref<HTMLElement | null>(null)
const current = ref(1)
const total = computed(() => c.value.process.steps.length)

let mm: gsap.MatchMedia | null = null

onMounted(() => {
  mm = gsap.matchMedia()
  const q = gsap.utils.selector(root.value)

  // Desktop: poziomy scroll w przypiętej sekcji + karty obracające się w 3D
  mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
    const el = track.value!
    const distance = () => el.scrollWidth - window.innerWidth

    const tween = gsap.to(el, {
      x: () => -distance(),
      ease: 'none',
      scrollTrigger: {
        trigger: root.value,
        start: 'top top',
        end: () => `+=${distance()}`,
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          if (bar.value) bar.value.style.transform = `scaleX(${self.progress})`
          current.value = Math.min(total.value, Math.floor(self.progress * total.value) + 1)
        },
      },
    })

    q('.step').forEach((step) => {
      gsap.fromTo(
        step.querySelector('.step-inner'),
        { rotateY: -48, rotateZ: -3, z: -260, opacity: 0.3 },
        {
          rotateY: 0,
          rotateZ: 0,
          z: 0,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: step,
            containerAnimation: tween,
            start: 'left 105%',
            end: 'left 50%',
            scrub: true,
          },
        },
      )
    })

    gsap.from(q('.process-title .split-char'), {
      yPercent: 115,
      rotate: 6,
      duration: 1.3,
      ease: 'expo.out',
      stagger: 0.025,
      scrollTrigger: { trigger: root.value, start: 'top 70%' },
    })
  })

  // Mobile: zwykły pionowy układ z animacją wejścia
  mm.add('(max-width: 899px) and (prefers-reduced-motion: no-preference)', () => {
    q('.step').forEach((step) => {
      gsap.from(step, {
        y: 80,
        rotateX: -25,
        opacity: 0,
        duration: 1.2,
        ease: 'expo.out',
        scrollTrigger: { trigger: step, start: 'top 90%' },
      })
    })
  })
})

onBeforeUnmount(() => mm?.revert())
</script>

<template>
  <section id="process" ref="root" class="process">
    <div class="process-pin">
      <div class="container process-head">
        <div>
          <p class="section-label">(04) — {{ c.process.label }}</p>
          <SplitText as="h2" class="display process-title" :text="c.process.title" />
        </div>
        <p class="process-intro">{{ c.process.intro }}</p>
      </div>

      <div class="process-viewport">
        <div ref="track" class="process-track">
          <article v-for="(s, i) in c.process.steps" :key="i" class="step">
            <div class="step-inner">
              <div class="step-top">
                <span class="step-num">0{{ i + 1 }}</span>
                <span class="step-duration">{{ s.duration }}</span>
              </div>
              <div>
                <h3 class="step-title">{{ s.title }}</h3>
                <p class="step-desc">{{ s.desc }}</p>
              </div>
            </div>
          </article>

          <article class="step step--cta">
            <div class="step-inner">
              <div class="step-top">
                <span class="step-num">→</span>
              </div>
              <div>
                <h3 class="step-title">{{ c.process.ctaTitle }}</h3>
                <p class="step-desc">{{ c.process.ctaText }}</p>
                <a href="#contact" class="step-btn" @click.prevent="scrollTo('#contact')">{{ c.process.ctaButton }}</a>
              </div>
            </div>
          </article>
        </div>
      </div>

      <div class="container process-progress" aria-hidden="true">
        <div class="progress-bar"><i ref="bar" /></div>
        <span>{{ String(current).padStart(2, '0') }} / {{ String(total).padStart(2, '0') }}</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.process {
  position: relative;
  background: var(--ink);
  border-top: 1px solid var(--line);
}

.process-pin {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: clamp(28px, 5vh, 64px);
  min-height: 100vh;
  min-height: 100svh;
  padding-block: clamp(80px, 12vh, 140px) clamp(40px, 6vh, 80px);
}

.process-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 32px;
}

.process-head .display {
  margin-top: 22px;
}

.process-intro {
  max-width: 34ch;
  font-size: clamp(16px, 1.2vw, 19px);
  color: var(--muted);
}

.process-track {
  display: flex;
  gap: clamp(16px, 2vw, 32px);
  width: max-content;
  padding-inline: var(--pad);
  will-change: transform;
}

.step {
  width: clamp(300px, 29vw, 460px);
  height: clamp(340px, 50vh, 500px);
  perspective: 1200px;
}

.step-inner {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 100%;
  padding: clamp(22px, 2vw, 36px);
  border-radius: 14px;
  border: 1px solid var(--line);
  background:
    radial-gradient(120% 80% at 100% 0%, rgba(255, 43, 68, 0.18), transparent 55%),
    var(--ink-2);
  transform-origin: 0% 50%;
  transition: border-color 0.5s;
}

.step-inner:hover {
  border-color: rgba(255, 43, 68, 0.6);
}

.step-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.step-num {
  font-size: clamp(64px, 7vw, 120px);
  font-weight: 200;
  line-height: 0.8;
  letter-spacing: -0.06em;
  color: transparent;
  -webkit-text-stroke: 1px rgba(255, 255, 255, 0.5);
}

.step-duration {
  padding: 5px 12px;
  border-radius: 999px;
  background: rgba(255, 43, 68, 0.15);
  color: var(--accent-soft);
  font-family: var(--font-mono);
  font-size: 11px;
  white-space: nowrap;
}

.step-title {
  font-size: clamp(28px, 2.6vw, 44px);
  font-weight: 400;
  letter-spacing: -0.035em;
  line-height: 1;
}

.step-desc {
  margin-top: 14px;
  color: var(--muted);
}

.step--cta .step-inner {
  background: var(--grad-hero);
  border-color: transparent;
}

.step--cta .step-num {
  -webkit-text-stroke: 0;
  color: #fff;
}

.step--cta .step-desc {
  color: rgba(255, 255, 255, 0.9);
}

.step-btn {
  display: inline-flex;
  margin-top: 22px;
  padding: 12px 20px;
  border-radius: 8px;
  background: #fff;
  color: var(--ink);
  font-weight: 600;
  font-size: 14px;
  transition: background-color 0.4s, color 0.4s;
}

.step-btn:hover {
  background: var(--ink);
  color: #fff;
}

.process-progress {
  display: flex;
  align-items: center;
  gap: 20px;
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--muted);
}

.progress-bar {
  flex: 1;
  height: 1px;
  background: var(--line);
}

.progress-bar i {
  display: block;
  height: 100%;
  background: var(--accent);
  transform: scaleX(0);
  transform-origin: left;
}

@media (max-width: 899px) {
  .process-pin {
    min-height: 0;
    padding-block: clamp(96px, 13vw, 160px);
  }

  .process-head {
    flex-direction: column;
    align-items: flex-start;
  }

  .process-track {
    flex-direction: column;
    width: auto;
  }

  .step {
    width: 100%;
    height: auto;
    min-height: 300px;
  }

  .process-progress {
    display: none;
  }
}

@media (min-width: 900px) and (prefers-reduced-motion: reduce) {
  .process-viewport {
    overflow-x: auto;
  }
}
</style>
