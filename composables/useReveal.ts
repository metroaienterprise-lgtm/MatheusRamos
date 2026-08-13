import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

type FromVars = gsap.TweenVars

const PRESETS: Record<string, FromVars> = {
  'fade-up': { y: 44, opacity: 0 },
  up: { y: 44, opacity: 0 },
  left: { x: -80, opacity: 0 },
  right: { x: 80, opacity: 0 },
  scale: { y: 60, scale: 0.94, opacity: 0 },
  fade: { opacity: 0 }
}

/**
 * Wire up every element carrying a data-reveal attribute inside `root`.
 *
 *  data-reveal="fade-up|left|right|scale|fade"   single element
 *  data-reveal-mask                              inner element rises from a clip
 *  data-reveal-group + data-reveal-item          staggered children
 *
 * Returns a cleanup function (kills the created triggers/tweens).
 */
export function useReveal(root: HTMLElement) {
  const prefersReduce =
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false

  const ctx = gsap.context(() => {
    if (prefersReduce) {
      gsap.set('[data-reveal],[data-reveal-item],[data-reveal-mask] > *', {
        clearProps: 'all',
        opacity: 1
      })
      return
    }

    // --- Masked line reveals (titles) -------------------------------------
    root.querySelectorAll<HTMLElement>('[data-reveal-mask]').forEach((el) => {
      const targets = el.children.length ? Array.from(el.children) : [el]
      gsap.from(targets, {
        yPercent: 115,
        duration: 1,
        ease: 'power4.out',
        stagger: 0.09,
        scrollTrigger: { trigger: el, start: 'top 88%' }
      })
    })

    // --- Grouped staggers -------------------------------------------------
    root.querySelectorAll<HTMLElement>('[data-reveal-group]').forEach((group) => {
      const items = group.querySelectorAll<HTMLElement>('[data-reveal-item]')
      if (!items.length) return
      const preset = PRESETS[group.dataset.reveal || 'fade-up']
      gsap.set(items, { opacity: 1 })
      gsap.from(items, {
        ...preset,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.1,
        scrollTrigger: { trigger: group, start: 'top 82%' }
      })
    })

    // --- Single element reveals ------------------------------------------
    root.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
      // group containers, group items and masks are handled above
      if (el.hasAttribute('data-reveal-group')) return
      if (el.hasAttribute('data-reveal-item')) return
      if (el.hasAttribute('data-reveal-mask')) return
      if (el.closest('[data-reveal-group]')) return
      const preset = PRESETS[el.dataset.reveal || 'fade-up'] || PRESETS['fade-up']
      gsap.set(el, { opacity: 1 })
      gsap.from(el, {
        ...preset,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 86%' }
      })
    })
  }, root)

  return () => ctx.revert()
}

export { ScrollTrigger }
