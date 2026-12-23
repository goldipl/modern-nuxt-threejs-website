// https://nuxt.com/docs/api/configuration/nuxt-config

// Sub-path hosting (e.g. GitHub Pages): build with NUXT_APP_BASE_URL=/repo-name/
const rawBase = process.env.NUXT_APP_BASE_URL || '/'
const baseURL = rawBase.endsWith('/') ? rawBase : `${rawBase}/`

export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  devtools: { enabled: true },

  css: [
    '@fontsource-variable/inter-tight',
    '@fontsource-variable/jetbrains-mono',
    'lenis/dist/lenis.css',
    '~/assets/css/main.css',
  ],

  components: [{ path: '~/components', pathPrefix: false }],

  app: {
    baseURL,
    head: {
      htmlAttrs: { lang: 'pl' },
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
        { name: 'theme-color', content: '#ff5a14' },
      ],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: `${baseURL}favicon.svg` }],
    },
  },

  vite: {
    optimizeDeps: {
      include: ['three', 'gsap', 'gsap/ScrollTrigger', 'lenis'],
    },
  },
})
