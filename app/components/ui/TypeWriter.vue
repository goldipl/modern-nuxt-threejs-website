<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    words: string[]
    play?: boolean
    typeSpeed?: number
    deleteSpeed?: number
    hold?: number
  }>(),
  { play: true, typeSpeed: 75, deleteSpeed: 35, hold: 1900 },
)

const text = ref(props.words[0] ?? '')
let timer: number | undefined
let wordIdx = 0
let charIdx = 0
let deleting = false

function tick() {
  const word = props.words[wordIdx % props.words.length] ?? ''
  if (!deleting) {
    charIdx++
    text.value = word.slice(0, charIdx)
    if (charIdx >= word.length) {
      deleting = true
      timer = window.setTimeout(tick, props.hold)
      return
    }
    timer = window.setTimeout(tick, props.typeSpeed + Math.random() * 60)
  }
  else {
    charIdx--
    text.value = word.slice(0, charIdx)
    if (charIdx <= 0) {
      deleting = false
      wordIdx++
      timer = window.setTimeout(tick, 380)
      return
    }
    timer = window.setTimeout(tick, props.deleteSpeed)
  }
}

function start() {
  clearTimeout(timer)
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    text.value = props.words[0] ?? ''
    return
  }
  wordIdx = 0
  charIdx = 0
  deleting = false
  text.value = ''
  timer = window.setTimeout(tick, 700)
}

onMounted(() => {
  watch(
    () => [props.play, props.words.join('|')] as const,
    ([play]) => { if (play) start() },
    { immediate: true },
  )
})

onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <p class="typewriter">
    <span class="sr-only">{{ words.join(', ') }}</span>
    <span aria-hidden="true">{{ text }}</span><span class="caret" aria-hidden="true" />
  </p>
</template>

<style scoped>
.typewriter {
  display: flex;
  align-items: center;
  min-height: 1.4em;
  font-family: var(--font-mono);
  white-space: nowrap;
}

.caret {
  display: inline-block;
  width: 0.58em;
  height: 1.1em;
  margin-left: 0.25em;
  background: currentColor;
  animation: blink 1s steps(1) infinite;
}

@keyframes blink {
  50% { opacity: 0; }
}
</style>
