<script setup lang="ts">
import type { Lang } from '~/data/content'

const lang = useLang()
const c = useContent()
const langCookie = useCookie<Lang | undefined>('lang')

useHead(() => ({
  htmlAttrs: { lang: lang.value },
  title: c.value.meta.title,
  meta: [
    { name: 'description', content: c.value.meta.description },
    { property: 'og:title', content: c.value.meta.title },
    { property: 'og:description', content: c.value.meta.description },
    { property: 'og:type', content: 'website' },
  ],
}))

// Przywrócenie zapamiętanego języka po hydratacji (działa też przy `nuxt generate`)
onMounted(() => {
  const saved = langCookie.value
  if ((saved === 'pl' || saved === 'en') && saved !== lang.value) lang.value = saved
})
</script>

<template>
  <div class="app">
    <AppPreloader />
    <CustomCursor />
    <TheHeader />

    <main>
      <HeroSection />
      <TechMarquee />
      <WorkSection />
      <AboutSection />
      <ServicesSection />
      <ProcessSection />
      <FaqSection />
      <ContactSection />
    </main>

    <TheFooter />
    <div class="grain" aria-hidden="true" />
  </div>
</template>
