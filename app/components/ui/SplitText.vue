<script setup lang="ts">
/**
 * Dzieli tekst na słowa/litery (dla animacji GSAP), zachowując dostępność:
 * czytniki ekranu dostają pełny tekst z `.sr-only`.
 */
const props = withDefaults(
  defineProps<{
    text: string
    as?: string
    mode?: 'chars' | 'words'
  }>(),
  { as: 'span', mode: 'chars' },
)

const words = computed(() => props.text.split(/\s+/).filter(Boolean))
</script>

<template>
  <component :is="as" class="split">
    <span class="sr-only">{{ text }}</span>
    <span class="split-inner" aria-hidden="true">
      <template v-for="(word, wi) in words" :key="`${wi}-${word}`">
        <span class="split-word">
          <template v-if="mode === 'chars'">
            <span v-for="(ch, ci) in Array.from(word)" :key="ci" class="split-char">{{ ch }}</span>
          </template>
          <span v-else class="split-word-inner">{{ word }}</span>
        </span>{{ ' ' }}
      </template>
    </span>
  </component>
</template>
