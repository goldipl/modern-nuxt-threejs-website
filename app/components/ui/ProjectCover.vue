<script setup lang="ts">
import type { ProjectBase } from '~/data/content'

/** Stylizowana okładka projektu zbudowana z warstw 3D (bez obrazków). */
defineProps<{ project: ProjectBase & { title: string; metric: string } }>()

const bars = [42, 66, 50, 82, 58, 94, 72, 88, 64]
const booked = [9, 10, 11, 12, 13]
</script>

<template>
  <div
    class="cover"
    :class="`is-${project.theme}`"
    :style="{ '--c1': project.colors[0], '--c2': project.colors[1], '--c3': project.colors[2] }"
  >
    <!-- Warstwa tła (z przycięciem) -->
    <div class="cover-bg">
      <div class="cover-parallax">
        <span class="cover-word">{{ project.title.split(' ')[0] }}</span>
      </div>
      <div class="cover-orb" />
    </div>

    <!-- Okno aplikacji -->
    <div class="cover-window">
      <div class="win-bar"><i /><i /><i /><span class="win-url" /></div>

      <div v-if="project.layout === 'shop'" class="ui ui-shop">
        <div class="ui-row ui-between">
          <i class="ui-logo" /><i class="ui-line w30" /><i class="ui-pill" />
        </div>
        <div class="ui-hero">
          <i class="ui-line big w70" /><i class="ui-line big w50" /><i class="ui-line w40" /><i class="ui-btn" />
        </div>
        <div class="ui-grid3">
          <div v-for="n in 3" :key="n" class="ui-card">
            <i class="ui-img" /><i class="ui-line w70" /><i class="ui-line w30 accent" />
          </div>
        </div>
      </div>

      <div v-else-if="project.layout === 'dashboard'" class="ui ui-dash">
        <aside class="ui-side">
          <i class="ui-logo" /><i v-for="n in 5" :key="n" class="ui-line" :class="{ accent: n === 2 }" />
        </aside>
        <div class="ui-main">
          <div class="ui-kpis">
            <div v-for="n in 3" :key="n" class="ui-kpi"><i class="ui-line w40" /><b /></div>
          </div>
          <div class="ui-chart">
            <i v-for="(h, i) in bars" :key="i" :style="{ height: `${h}%` }" />
          </div>
        </div>
      </div>

      <div v-else-if="project.layout === '3d'" class="ui ui-3d">
        <div class="ui-stage">
          <div class="cube"><i v-for="n in 6" :key="n" /></div>
          <div class="cube-shadow" />
        </div>
        <div class="ui-panel">
          <i class="ui-line w60" />
          <div class="ui-swatches"><i v-for="n in 4" :key="n" /></div>
          <i class="ui-line w40" />
          <i class="ui-btn" />
        </div>
      </div>

      <div v-else class="ui ui-book">
        <div class="ui-row ui-between"><i class="ui-line w30" /><i class="ui-pill" /></div>
        <div class="ui-cal">
          <i v-for="n in 28" :key="n" :class="{ on: booked.includes(n), today: n === 19 }" />
        </div>
        <div class="ui-row ui-between"><i class="ui-line w40" /><i class="ui-btn" /></div>
      </div>
    </div>

    <!-- Unoszące się „chipy” -->
    <span class="cover-chip cover-chip--tag">{{ project.tags[0] }}</span>
    <span class="cover-chip cover-chip--metric">{{ project.metric }}</span>
  </div>
</template>

<style scoped>
.cover {
  --win-bg: #fff;
  --win-line: rgba(12, 10, 11, 0.1);
  --win-line-strong: rgba(12, 10, 11, 0.22);
  position: absolute;
  inset: 0;
  transform-style: preserve-3d;
}

.cover.is-dark {
  --win-bg: #121317;
  --win-line: rgba(255, 255, 255, 0.08);
  --win-line-strong: rgba(255, 255, 255, 0.2);
}

.cover-bg {
  position: absolute;
  inset: 0;
  border-radius: 12px;
  overflow: hidden;
  background: var(--c3);
}

.cover-parallax {
  position: absolute;
  inset: -12% 0;
  background:
    radial-gradient(60% 70% at 18% 18%, var(--c1), transparent 70%),
    radial-gradient(55% 60% at 88% 85%, var(--c2), transparent 70%),
    var(--c3);
}

.cover-word {
  position: absolute;
  left: 4%;
  bottom: 8%;
  font-size: 26cqi;
  font-weight: 600;
  line-height: 0.8;
  letter-spacing: -0.06em;
  color: transparent;
  -webkit-text-stroke: 1px rgba(255, 255, 255, 0.28);
  white-space: nowrap;
}

.cover-orb {
  position: absolute;
  right: -10%;
  top: -18%;
  width: 55%;
  aspect-ratio: 1;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 35%, rgba(255, 255, 255, 0.55), var(--c1) 40%, transparent 70%);
  filter: blur(8px);
  opacity: 0.6;
}

/* ---------- Okno ---------- */
.cover-window {
  position: absolute;
  left: 11%;
  right: 11%;
  top: 15%;
  bottom: 15%;
  border-radius: 1.6cqi;
  overflow: hidden;
  background: var(--win-bg);
  box-shadow: 0 40px 80px -30px rgba(0, 0, 0, 0.65), 0 0 0 1px rgba(255, 255, 255, 0.06);
  transform: translateZ(60px);
}

.win-bar {
  display: flex;
  align-items: center;
  gap: 1cqi;
  height: 5.4cqi;
  padding: 0 2cqi;
  border-bottom: 1px solid var(--win-line);
}

.win-bar > i {
  width: 1.3cqi;
  height: 1.3cqi;
  border-radius: 50%;
  background: var(--win-line-strong);
}

.win-bar > i:first-child {
  background: var(--c1);
}

.win-url {
  flex: 0 0 34%;
  height: 2cqi;
  margin-left: 4cqi;
  border-radius: 1cqi;
  background: var(--win-line);
}

.ui {
  position: absolute;
  inset: 5.4cqi 0 0;
  padding: 3.2cqi;
  display: flex;
  flex-direction: column;
  gap: 2.6cqi;
}

.ui i,
.ui b {
  display: block;
  border-radius: 0.6cqi;
  background: var(--win-line-strong);
}

.ui-row {
  display: flex;
  align-items: center;
  gap: 2cqi;
}

.ui-between {
  justify-content: space-between;
}

.ui-line {
  height: 1.1cqi;
}

.ui-line.big {
  height: 2.6cqi;
  background: var(--win-line-strong);
}

.ui .accent {
  background: var(--c1);
}

.w30 { width: 30%; }
.w40 { width: 40%; }
.w50 { width: 50%; }
.w60 { width: 60%; }
.w70 { width: 70%; }

.ui .ui-logo {
  width: 3.4cqi;
  height: 3.4cqi;
  border-radius: 50%;
  background: var(--c1);
}

.ui .ui-pill {
  width: 10cqi;
  height: 3cqi;
  border-radius: 3cqi;
  background: var(--c1);
}

.ui .ui-btn {
  width: 14cqi;
  height: 3.6cqi;
  border-radius: 0.8cqi;
  background: var(--c1);
}

/* shop */
.ui-hero {
  display: flex;
  flex-direction: column;
  gap: 1.3cqi;
}

.ui-grid3 {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2cqi;
  margin-top: auto;
}

.ui-card {
  display: flex;
  flex-direction: column;
  gap: 1cqi;
}

.ui .ui-img {
  aspect-ratio: 1.15;
  border-radius: 1cqi;
  background: linear-gradient(135deg, var(--c2), var(--c1));
}

.ui-card:nth-child(2) .ui-img {
  background: linear-gradient(135deg, var(--c1), var(--c3));
}

/* dashboard */
.ui-dash {
  flex-direction: row;
}

.ui-side {
  width: 18%;
  display: flex;
  flex-direction: column;
  gap: 2cqi;
  padding-right: 2cqi;
  border-right: 1px solid var(--win-line);
}

.ui-main {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2.4cqi;
}

.ui-kpis {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.6cqi;
}

.ui-kpi {
  display: flex;
  flex-direction: column;
  gap: 1.2cqi;
  padding: 1.6cqi;
  border-radius: 1cqi;
  border: 1px solid var(--win-line);
}

.ui-kpi b {
  width: 70%;
  height: 2.6cqi;
  background: var(--c2);
}

.ui-chart {
  flex: 1;
  display: flex;
  align-items: flex-end;
  gap: 1.4cqi;
  padding-top: 2cqi;
}

.ui-chart i {
  flex: 1;
  border-radius: 0.6cqi 0.6cqi 0 0;
  background: linear-gradient(to top, var(--c1), var(--c2));
  transform-origin: bottom;
  animation: bar-grow 3s var(--ease-in-out) infinite alternate;
}

.ui-chart i:nth-child(odd) {
  animation-delay: -1.2s;
  opacity: 0.75;
}

@keyframes bar-grow {
  from { transform: scaleY(0.55); }
  to { transform: scaleY(1); }
}

/* 3D configurator */
.ui-3d {
  flex-direction: row;
  align-items: stretch;
}

.ui-stage {
  position: relative;
  flex: 1;
  display: grid;
  place-items: center;
  border-radius: 1.2cqi;
  background: radial-gradient(circle at 50% 60%, rgba(255, 255, 255, 0.08), transparent 70%);
  perspective: 400px;
}

.cube {
  position: relative;
  width: 14cqi;
  height: 14cqi;
  transform-style: preserve-3d;
  animation: cube-spin 9s linear infinite;
}

.cube i {
  position: absolute;
  inset: 0;
  border-radius: 0.4cqi;
  border: 1px solid rgba(255, 255, 255, 0.5);
  background: linear-gradient(135deg, var(--c1), var(--c2));
  opacity: 0.85;
}

.cube i:nth-child(1) { transform: translateZ(7cqi); }
.cube i:nth-child(2) { transform: rotateY(180deg) translateZ(7cqi); }
.cube i:nth-child(3) { transform: rotateY(90deg) translateZ(7cqi); filter: brightness(0.8); }
.cube i:nth-child(4) { transform: rotateY(-90deg) translateZ(7cqi); filter: brightness(0.8); }
.cube i:nth-child(5) { transform: rotateX(90deg) translateZ(7cqi); filter: brightness(1.15); }
.cube i:nth-child(6) { transform: rotateX(-90deg) translateZ(7cqi); filter: brightness(0.6); }

@keyframes cube-spin {
  from { transform: rotateX(-24deg) rotateY(0deg); }
  to { transform: rotateX(-24deg) rotateY(360deg); }
}

.cube-shadow {
  position: absolute;
  bottom: 14%;
  width: 22cqi;
  height: 3cqi;
  border-radius: 50%;
  background: radial-gradient(closest-side, rgba(0, 0, 0, 0.55), transparent);
}

.ui-panel {
  width: 30%;
  display: flex;
  flex-direction: column;
  gap: 2cqi;
  padding-left: 2.4cqi;
}

.ui-swatches {
  display: flex;
  gap: 1.2cqi;
}

.ui-swatches i {
  width: 3.6cqi;
  height: 3.6cqi;
  border-radius: 50%;
  background: var(--c1);
}

.ui-swatches i:nth-child(2) { background: var(--c2); }
.ui-swatches i:nth-child(3) { background: #6c63ff; }
.ui-swatches i:nth-child(4) { background: #f3f0ef; }

.ui-panel .ui-btn {
  margin-top: auto;
  width: 100%;
}

/* booking */
.ui-cal {
  flex: 1;
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 1.1cqi;
}

.ui-cal i {
  border-radius: 0.8cqi;
  background: var(--win-line);
}

.ui-cal i.on {
  background: var(--c1);
}

.ui-cal i.today {
  background: transparent;
  box-shadow: inset 0 0 0 2px var(--c1);
}

/* ---------- Chipy ---------- */
.cover-chip {
  position: absolute;
  padding: 1.2cqi 2.2cqi;
  border-radius: 999px;
  font-family: var(--font-mono);
  font-size: clamp(10px, 2.1cqi, 14px);
  font-weight: 500;
  white-space: nowrap;
  box-shadow: 0 20px 40px -14px rgba(0, 0, 0, 0.55);
}

.cover-chip--tag {
  top: 8%;
  right: 6%;
  background: #fff;
  color: var(--ink);
  transform: translateZ(110px);
}

.cover-chip--metric {
  left: 5%;
  bottom: 8%;
  background: var(--c1);
  color: #fff;
  transform: translateZ(140px);
}

@media (prefers-reduced-motion: reduce) {
  .cube,
  .ui-chart i {
    animation: none;
  }
}
</style>
