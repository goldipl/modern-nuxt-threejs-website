import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

/** Smooth scroll (Lenis) zsynchronizowany z GSAP ScrollTrigger. */
export default defineNuxtPlugin(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const lenis = new Lenis({
    lerp: 0.09,
    smoothWheel: !reduce,
    wheelMultiplier: 1,
  })

  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add((time) => lenis.raf(time * 1000))
  gsap.ticker.lagSmoothing(0)

  return { provide: { lenis } }
})
