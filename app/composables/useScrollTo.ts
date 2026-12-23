/** Płynne przewijanie do sekcji / pozycji przez Lenis (z fallbackiem na natywny scroll). */
export const useScrollTo = () => {
  const nuxtApp = useNuxtApp()

  return (target: string | number) => {
    const lenis = nuxtApp.$lenis
    const dest = target === '#top' ? 0 : target

    if (lenis) {
      lenis.scrollTo(dest, { duration: 1.6, easing: (t: number) => 1 - Math.pow(1 - t, 4) })
      return
    }
    if (typeof dest === 'number') window.scrollTo({ top: dest, behavior: 'smooth' })
    else document.querySelector(dest)?.scrollIntoView({ behavior: 'smooth' })
  }
}
