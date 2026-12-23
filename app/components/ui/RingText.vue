<script setup lang="ts">
/** Tekst ułożony na obracającym się walcu 3D (czysty CSS 3D). */
const props = withDefaults(defineProps<{ text: string; size?: number }>(), { size: 30 })

const chars = computed(() => Array.from(props.text))
const step = computed(() => 360 / chars.value.length)
// promień tak, by litery stykały się na obwodzie
const radius = computed(() => (chars.value.length * props.size * 0.7) / (2 * Math.PI))
</script>

<template>
  <div class="ring-text" :style="{ '--size': `${size}px`, '--r': `${radius}px` }" aria-hidden="true">
    <div class="ring-tilt">
      <div class="ring-spin">
        <span
          v-for="(ch, i) in chars"
          :key="i"
          class="ring-char"
          :style="{ transform: `rotateY(${i * step}deg) translateZ(${radius}px)` }"
        >
          <span class="face face--front">{{ ch }}</span>
          <span class="face face--back">{{ ch }}</span>
        </span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.ring-text {
  width: calc(var(--r) * 2.3);
  height: calc(var(--r) * 1.2);
  display: grid;
  place-items: center;
  perspective: 1000px;
}

.ring-tilt {
  transform-style: preserve-3d;
  transform: rotateX(-16deg) rotateZ(-7deg);
}

.ring-spin {
  position: relative;
  width: 0;
  height: 0;
  transform-style: preserve-3d;
  animation: ring-spin 18s linear infinite;
}

.ring-char {
  position: absolute;
  left: 0;
  top: 0;
  width: calc(var(--size) * 0.7);
  height: calc(var(--size) * 1.2);
  margin-left: calc(var(--size) * -0.35);
  margin-top: calc(var(--size) * -0.6);
  transform-style: preserve-3d;
  font-family: var(--font-mono);
  font-size: var(--size);
  font-weight: 600;
  line-height: 1.2;
}

.face {
  position: absolute;
  inset: 0;
  text-align: center;
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
}

.face--front {
  color: #fff;
}

/* Tył walca: przyciemniony i czytelny (nie lustrzany) */
.face--back {
  color: rgba(255, 255, 255, 0.2);
  transform: rotateY(180deg);
}

@keyframes ring-spin {
  from { transform: rotateY(0deg); }
  to { transform: rotateY(-360deg); }
}
</style>
