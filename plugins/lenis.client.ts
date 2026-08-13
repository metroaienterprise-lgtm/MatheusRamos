import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default defineNuxtPlugin((nuxtApp) => {
  const reduce =
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false

  if (reduce) {
    return { provide: { lenis: null } }
  }

  const lenis = new Lenis({
    duration: 1.1,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    touchMultiplier: 1.6
  })

  lenis.on('scroll', ScrollTrigger.update)

  gsap.ticker.add((time: number) => {
    lenis.raf(time * 1000)
  })
  gsap.ticker.lagSmoothing(0)

  // dev-only handle for debugging / programmatic scroll
  if (import.meta.dev) (window as unknown as { lenis: Lenis }).lenis = lenis

  // Recalculate after route transitions / dynamic content
  nuxtApp.hook('page:finish', () => {
    requestAnimationFrame(() => ScrollTrigger.refresh())
  })

  return {
    provide: { lenis }
  }
})
