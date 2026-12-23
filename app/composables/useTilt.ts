import gsap from 'gsap'
import type { Ref } from 'vue'

interface TiltOptions {
  /** Maksymalny kąt obrotu w stopniach. */
  max?: number
}

/**
 * Efekt 3D tilt: `hoverEl` nasłuchuje kursora, `tiltEl` się obraca.
 * Rozdzielenie elementów eliminuje drgania przy krawędziach.
 * Ustawia też zmienne CSS `--gx` / `--gy` (pozycja kursora) do efektu odblasku.
 */
export function useTilt(hoverEl: Ref<HTMLElement | null>, tiltEl: Ref<HTMLElement | null>, options: TiltOptions = {}) {
  const max = options.max ?? 10
  let cleanup: (() => void) | null = null

  onMounted(() => {
    const host = hoverEl.value
    const target = tiltEl.value
    if (!host || !target) return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const rx = gsap.quickTo(target, 'rotationX', { duration: 0.7, ease: 'power3.out' })
    const ry = gsap.quickTo(target, 'rotationY', { duration: 0.7, ease: 'power3.out' })

    const onMove = (e: PointerEvent) => {
      const r = host.getBoundingClientRect()
      const px = (e.clientX - r.left) / r.width
      const py = (e.clientY - r.top) / r.height
      ry((px - 0.5) * 2 * max)
      rx(-(py - 0.5) * 2 * max)
      target.style.setProperty('--gx', `${px * 100}%`)
      target.style.setProperty('--gy', `${py * 100}%`)
    }
    const onEnter = () => host.classList.add('is-hover')
    const onLeave = () => {
      host.classList.remove('is-hover')
      rx(0)
      ry(0)
    }

    host.addEventListener('pointerenter', onEnter)
    host.addEventListener('pointermove', onMove)
    host.addEventListener('pointerleave', onLeave)

    cleanup = () => {
      host.removeEventListener('pointerenter', onEnter)
      host.removeEventListener('pointermove', onMove)
      host.removeEventListener('pointerleave', onLeave)
    }
  })

  onBeforeUnmount(() => cleanup?.())
}
