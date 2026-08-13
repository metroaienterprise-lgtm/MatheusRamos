<script setup lang="ts">
import { gsap } from 'gsap'

const root = ref<HTMLElement | null>(null)
const done = ref(false)

onMounted(() => {
  const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  const tl = gsap.timeline({
    onComplete: () => {
      done.value = true
      document.documentElement.classList.remove('is-loading')
    }
  })

  if (reduce) {
    tl.set(root.value, { autoAlpha: 0 })
    return
  }

  tl.from('.preloader__mark span', {
    yPercent: 120,
    opacity: 0,
    duration: 0.8,
    ease: 'power4.out',
    stagger: 0.06
  })
    .to('.preloader__mark', { opacity: 1, duration: 0.4 }, '-=0.2')
    .to(root.value, {
      yPercent: -100,
      duration: 0.9,
      ease: 'power4.inOut',
      delay: 0.25
    })
})
</script>

<template>
  <div v-show="!done" ref="root" class="preloader">
    <div class="preloader__mark display">
      <span>M</span><span>A</span><span>T</span><span>H</span><span>E</span
      ><span>U</span><span>S</span>
      <span class="sp">&nbsp;</span>
      <span>R</span><span>A</span><span>M</span><span>O</span><span>S</span>
    </div>
  </div>
</template>

<style scoped>
.preloader {
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: var(--black);
  display: flex;
  align-items: center;
  justify-content: center;
  will-change: transform;
}
.preloader__mark {
  color: var(--purple);
  font-size: clamp(2.2rem, 8vw, 6rem);
  display: flex;
  overflow: hidden;
}
.preloader__mark span {
  display: inline-block;
  will-change: transform;
}
.preloader__mark .sp {
  width: 0.4ch;
}
@media (max-width: 640px) {
  .preloader__mark {
    font-size: 2rem;
  }
}
</style>
