<script setup lang="ts">
import type { ProjectBase } from '~/data/content'

const props = defineProps<{
  index: number
  project: ProjectBase & { title: string; category: string; desc: string; metric: string }
  viewLabel: string
}>()

const media = ref<HTMLElement | null>(null)
const tilt = ref<HTMLElement | null>(null)
useTilt(media, tilt, { max: 9 })

const num = computed(() => String(props.index + 1).padStart(2, '0'))
</script>

<template>
  <article class="project">
    <component
      :is="project.link ? 'a' : 'div'"
      ref="media"
      class="project-media"
      :href="project.link"
      :target="project.link ? '_blank' : undefined"
      :rel="project.link ? 'noopener noreferrer' : undefined"
      data-cursor="view"
      :data-cursor-text="viewLabel"
    >
      <div ref="tilt" class="project-tilt">
        <ProjectCover :project="project" />
        <div class="project-glare" aria-hidden="true" />
      </div>
    </component>

    <div class="project-meta">
      <span class="project-num">{{ num }}</span>
      <h3 class="project-title">{{ project.title }}</h3>
      <span class="project-year">{{ project.year }}</span>
    </div>
    <p class="project-category">{{ project.category }}</p>
    <p class="project-desc">{{ project.desc }}</p>
    <ul class="project-tags">
      <li v-for="t in project.tags" :key="t">{{ t }}</li>
    </ul>
  </article>
</template>

<style scoped>
.project {
  position: relative;
}

.project-media {
  display: block;
  position: relative;
  aspect-ratio: 5 / 4;
  perspective: 1400px;
  container-type: inline-size;
}

.project-tilt {
  position: absolute;
  inset: 0;
  transform-style: preserve-3d;
  will-change: transform;
}

.project-glare {
  position: absolute;
  inset: 0;
  border-radius: 12px;
  pointer-events: none;
  background: radial-gradient(circle at var(--gx, 50%) var(--gy, 50%), rgba(255, 255, 255, 0.35), transparent 45%);
  mix-blend-mode: overlay;
  opacity: 0;
  transform: translateZ(1px);
  transition: opacity 0.5s;
}

.project-media.is-hover .project-glare {
  opacity: 1;
}

.project-meta {
  display: flex;
  align-items: baseline;
  gap: 14px;
  margin-top: 26px;
  padding-top: 18px;
  border-top: 1px solid var(--line);
}

.project-num {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--accent);
}

.project-title {
  font-size: clamp(24px, 2.3vw, 40px);
  font-weight: 400;
  letter-spacing: -0.03em;
  line-height: 1.05;
}

.project-year {
  margin-left: auto;
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--muted);
}

.project-category {
  margin-top: 8px;
  padding-left: 34px;
  font-size: 13px;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--muted);
}

.project-desc {
  max-width: 46ch;
  margin-top: 14px;
  padding-left: 34px;
  color: rgba(255, 255, 255, 0.78);
}

.project-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 18px;
  padding-left: 34px;
}

.project-tags li {
  padding: 5px 12px;
  border-radius: 999px;
  border: 1px solid var(--line);
  font-family: var(--font-mono);
  font-size: 11px;
  color: rgba(255, 255, 255, 0.8);
}

@media (max-width: 640px) {
  .project-category,
  .project-desc,
  .project-tags {
    padding-left: 0;
  }
}
</style>
