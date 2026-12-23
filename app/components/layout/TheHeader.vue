<script setup lang="ts">
import gsap from 'gsap'
import { profile, type Lang } from '~/data/content'

const c = useContent()
const lang = useLang()
const ready = useAppReady()
const scrollTo = useScrollTo()
const langCookie = useCookie<Lang>('lang', { maxAge: 60 * 60 * 24 * 365, sameSite: 'lax' })
const { $lenis } = useNuxtApp()

const root = ref<HTMLElement | null>(null)
const scrolled = ref(false)
const hidden = ref(false)
const menuOpen = ref(false)

function go(target: string) {
  menuOpen.value = false
  scrollTo(target)
}

function setLang(l: Lang) {
  lang.value = l
  langCookie.value = l
}

watch(menuOpen, (open) => {
  if (open) $lenis?.stop()
  else $lenis?.start()
})

let offScroll: (() => void) | undefined

onMounted(() => {
  offScroll = $lenis?.on('scroll', (l: { scroll: number; direction: number }) => {
    scrolled.value = l.scroll > 40
    hidden.value = l.direction === 1 && l.scroll > window.innerHeight * 0.8
  })

  const intro = () => {
    if (!root.value || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    gsap.from(root.value.querySelectorAll('[data-intro]'), {
      y: -40,
      opacity: 0,
      duration: 1.2,
      ease: 'expo.out',
      stagger: 0.05,
      delay: 0.35,
      clearProps: 'transform,opacity',
    })
  }
  if (!ready.value) {
    const stop = watch(ready, (v) => {
      if (v) {
        intro()
        stop()
      }
    })
  }
})

onBeforeUnmount(() => offScroll?.())
</script>

<template>
  <header ref="root" class="header" :class="{ 'is-scrolled': scrolled, 'is-hidden': hidden && !menuOpen, 'is-open': menuOpen }">
    <div class="header-inner">
      <a href="#top" class="logo" data-intro @click.prevent="go('#top')">
        <svg class="logo-mark" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="10.5" fill="none" stroke="currentColor" stroke-width="1.5" />
          <path d="M15.2 9.3a4 4 0 1 0 0 5.4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
        </svg>
        <span>{{ profile.brand }}</span>
      </a>

      <nav class="nav" :aria-label="c.navLabel">
        <a
          v-for="item in c.nav"
          :key="item.id"
          :href="`#${item.id}`"
          class="nav-link"
          data-intro
          @click.prevent="go(`#${item.id}`)"
        >
          <span class="roll"><span>{{ item.label }}</span><span aria-hidden="true">{{ item.label }}</span></span>
        </a>
      </nav>

      <div class="actions">
        <div class="lang" role="group" aria-label="Language" data-intro>
          <button type="button" :class="{ active: lang === 'pl' }" :aria-pressed="lang === 'pl'" @click="setLang('pl')">PL</button>
          <span aria-hidden="true">/</span>
          <button type="button" :class="{ active: lang === 'en' }" :aria-pressed="lang === 'en'" @click="setLang('en')">EN</button>
        </div>

        <a href="#contact" class="btn-talk" data-intro @click.prevent="go('#contact')">
          <span class="roll"><span>{{ c.cta }}</span><span aria-hidden="true">{{ c.cta }}</span></span>
        </a>

        <button
          type="button"
          class="burger"
          data-intro
          :aria-expanded="menuOpen"
          aria-controls="mobile-menu"
          :aria-label="menuOpen ? c.close : c.menu"
          @click="menuOpen = !menuOpen"
        >
          <span /><span />
        </button>
      </div>
    </div>
  </header>

  <div id="mobile-menu" class="menu" :class="{ 'is-open': menuOpen }" :aria-hidden="!menuOpen">
    <nav class="menu-nav" :aria-label="c.navLabel">
      <a
        v-for="(item, i) in [...c.nav, { id: 'contact', label: c.cta }]"
        :key="item.id"
        :href="`#${item.id}`"
        class="menu-link"
        :style="{ '--i': i }"
        :tabindex="menuOpen ? 0 : -1"
        @click.prevent="go(`#${item.id}`)"
      >
        <span class="menu-num">0{{ i + 1 }}</span>
        <span class="menu-text">{{ item.label }}</span>
      </a>
    </nav>
    <div class="menu-foot">
      <a :href="`mailto:${profile.email}`" :tabindex="menuOpen ? 0 : -1">{{ profile.email }}</a>
    </div>
  </div>
</template>

<style scoped>
.header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  padding: 14px var(--pad) 0;
  transition: transform 0.6s var(--ease-out);
}

.header.is-hidden {
  transform: translateY(-120%);
}

.header-inner {
  display: flex;
  align-items: center;
  gap: 28px;
  height: 52px;
  padding: 0 6px 0 4px;
  border-radius: 14px;
  border: 1px solid transparent;
  transition: background-color 0.5s, border-color 0.5s, padding 0.5s var(--ease-out), backdrop-filter 0.5s;
}

.is-scrolled .header-inner {
  padding: 0 6px 0 16px;
  background: rgba(12, 10, 11, 0.55);
  border-color: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(14px) saturate(140%);
  -webkit-backdrop-filter: blur(14px) saturate(140%);
}

.is-open .header-inner {
  background: transparent;
  border-color: transparent;
  backdrop-filter: none;
}

.logo {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 15px;
  font-weight: 500;
  letter-spacing: -0.01em;
  white-space: nowrap;
}

.logo-mark {
  width: 20px;
  height: 20px;
  transition: transform 0.8s var(--ease-out);
}

.logo:hover .logo-mark {
  transform: rotate(-180deg);
}

.nav {
  display: flex;
  gap: 26px;
  margin-left: auto;
}

.nav-link {
  font-size: 13px;
  font-weight: 450;
  opacity: 0.92;
}

.actions {
  display: flex;
  align-items: center;
  gap: 14px;
}

.lang {
  display: flex;
  align-items: center;
  gap: 4px;
  font-family: var(--font-mono);
  font-size: 11px;
  color: rgba(255, 255, 255, 0.55);
}

.lang button {
  padding: 4px 2px;
  transition: color 0.3s;
}

.lang button.active,
.lang button:hover {
  color: #fff;
}

.btn-talk {
  display: inline-flex;
  align-items: center;
  height: 38px;
  padding: 0 18px;
  border-radius: 6px;
  background: #fff;
  color: var(--ink);
  font-size: 13px;
  font-weight: 600;
  box-shadow: 0 6px 24px -8px rgba(0, 0, 0, 0.35);
  transition: background-color 0.4s, color 0.4s;
}

.btn-talk:hover {
  background: var(--ink);
  color: #fff;
}

.burger {
  display: none;
  position: relative;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.14);
}

.burger span {
  position: absolute;
  left: 12px;
  right: 12px;
  height: 1.5px;
  background: #fff;
  transition: transform 0.5s var(--ease-out), top 0.5s var(--ease-out);
}

.burger span:first-child { top: 16px; }
.burger span:last-child { top: 23px; }

.is-open .burger span:first-child {
  top: 19.5px;
  transform: rotate(45deg);
}

.is-open .burger span:last-child {
  top: 19.5px;
  transform: rotate(-45deg);
}

/* ---------- Mobile menu ---------- */
.menu {
  position: fixed;
  inset: 0;
  z-index: 99;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: calc(var(--header-h) + 40px) var(--pad) 40px;
  background: var(--grad-hero);
  clip-path: circle(0% at calc(100% - 40px) 40px);
  visibility: hidden;
  transition: clip-path 0.9s var(--ease-in-out), visibility 0s 0.9s;
}

.menu.is-open {
  clip-path: circle(150% at calc(100% - 40px) 40px);
  visibility: visible;
  transition: clip-path 0.9s var(--ease-in-out), visibility 0s;
}

.menu-nav {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.menu-link {
  display: flex;
  align-items: baseline;
  gap: 14px;
  font-size: clamp(40px, 11vw, 72px);
  font-weight: 300;
  letter-spacing: -0.04em;
  line-height: 1.05;
  opacity: 0;
  transform: translateY(40px);
  transition: opacity 0.5s, transform 0.8s var(--ease-out);
}

.menu.is-open .menu-link {
  opacity: 1;
  transform: none;
  transition-delay: calc(0.25s + var(--i) * 0.06s);
}

.menu-num {
  font-family: var(--font-mono);
  font-size: 12px;
  letter-spacing: 0;
  opacity: 0.7;
}

.menu-foot {
  font-size: 15px;
  opacity: 0.85;
}

@media (max-width: 960px) {
  .nav,
  .lang {
    display: none;
  }

  .burger {
    display: block;
  }

  .header-inner {
    gap: 12px;
  }

  .actions {
    margin-left: auto;
  }
}

@media (max-width: 420px) {
  .btn-talk {
    display: none;
  }
}
</style>
