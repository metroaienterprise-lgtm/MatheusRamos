<script setup lang="ts">
import { gsap } from 'gsap'

const dot = ref<HTMLElement | null>(null)
const label = ref('')
const active = ref(false)

let quickX: gsap.QuickToFunc
let quickY: gsap.QuickToFunc

function onMove(e: MouseEvent) {
  quickX?.(e.clientX)
  quickY?.(e.clientY)

  const t = e.target as HTMLElement
  const interactive = t.closest('a, button, [data-cursor]')
  if (interactive) {
    active.value = true
    label.value = (interactive as HTMLElement).dataset.cursor || ''
  } else {
    active.value = false
    label.value = ''
  }
}

onMounted(() => {
  if (window.matchMedia('(hover: none)').matches) return
  quickX = gsap.quickTo(dot.value, 'x', { duration: 0.35, ease: 'power3' })
  quickY = gsap.quickTo(dot.value, 'y', { duration: 0.35, ease: 'power3' })
  window.addEventListener('mousemove', onMove, { passive: true })
})

onBeforeUnmount(() => window.removeEventListener('mousemove', onMove))
</script>

<template>
  <div
    ref="dot"
    class="site-cursor"
    :class="{ 'is-active': active, 'has-label': !!label }"
  >
    <span v-if="label" class="site-cursor__label">{{ label }}</span>
  </div>
</template>

<style scoped>
.site-cursor {
  position: fixed;
  top: 0;
  left: 0;
  width: 14px;
  height: 14px;
  margin: -7px 0 0 -7px;
  border-radius: 999px;
  background: var(--purple);
  pointer-events: none;
  z-index: 9998;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: width 0.3s var(--ease-out), height 0.3s var(--ease-out),
    background 0.3s var(--ease-out);
  mix-blend-mode: normal;
}
.site-cursor.is-active {
  width: 58px;
  height: 58px;
  margin: -29px 0 0 -29px;
  background: rgba(168, 85, 247, 0.22);
  border: 1px solid var(--purple);
}
.site-cursor__label {
  font-family: 'Poppins', sans-serif;
  font-size: 0.6rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--white-soft);
  font-weight: 500;
}
</style>
