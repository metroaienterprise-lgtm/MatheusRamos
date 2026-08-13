<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    src?: string
    poster?: string
    label?: string
  }>(),
  { src: '', poster: '', label: '' }
)

const videoEl = ref<HTMLVideoElement | null>(null)
const wrap = ref<HTMLElement | null>(null)
// Default to the placeholder; only reveal the video once it can actually play,
// so a missing / 404 / pending file never leaves a black frame.
const ready = ref(false)
const muted = ref(true)

let io: IntersectionObserver | null = null

function onReady() {
  ready.value = true
}

function toggleSound() {
  if (!ready.value || !videoEl.value) return
  muted.value = !muted.value
  videoEl.value.muted = muted.value
  if (!muted.value) videoEl.value.play().catch(() => {})
}

onMounted(() => {
  // If the file loaded before the @loadeddata/@canplay listener attached
  // (fast/cached files), the event never fires — check the state directly.
  if (videoEl.value && videoEl.value.readyState >= 2) ready.value = true

  if (!wrap.value) return
  io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const v = videoEl.value
        if (!v) return
        if (entry.isIntersecting) v.play().catch(() => {})
        else v.pause()
      })
    },
    { threshold: 0.35 }
  )
  io.observe(wrap.value)
})

onBeforeUnmount(() => io?.disconnect())
</script>

<template>
  <div ref="wrap" class="phone" data-cursor="play">
    <div class="phone__body">
      <span class="phone__btn phone__btn--silence" />
      <span class="phone__btn phone__btn--vol-up" />
      <span class="phone__btn phone__btn--vol-down" />
      <span class="phone__btn phone__btn--power" />

      <div class="phone__screen">
        <div class="phone__notch" />

        <video
          v-if="src"
          v-show="ready"
          ref="videoEl"
          class="phone__video"
          :poster="poster || undefined"
          muted
          loop
          playsinline
          preload="metadata"
          @loadeddata="onReady"
          @canplay="onReady"
        >
          <source :src="src" type="video/mp4" />
        </video>

        <!-- Elegant placeholder shown until a real video can play -->
        <div v-show="!ready" class="phone__placeholder">
          <div class="phone__play">
            <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
              <path d="M8 5v14l11-7z" fill="currentColor" />
            </svg>
          </div>
          <p class="phone__soon">vídeo em breve</p>
          <p v-if="label" class="phone__soon-label">{{ label }}</p>
        </div>

        <!-- Sound toggle -->
        <button
          v-if="ready"
          class="phone__sound"
          type="button"
          :aria-label="muted ? 'Ativar som' : 'Silenciar'"
          @click="toggleSound"
        >
          <svg v-if="muted" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path
              d="M4 9v6h4l5 4V5L8 9H4zm13.5 3a4 4 0 00-2-3.46v6.92A4 4 0 0017.5 12z"
              fill="currentColor"
            />
            <path d="M19 5L5 19" stroke="currentColor" stroke-width="1.6" fill="none" />
          </svg>
          <svg v-else viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path
              d="M4 9v6h4l5 4V5L8 9H4zm11.5 3a4 4 0 00-2-3.46v6.92A4 4 0 0015.5 12zM14 3.23v2.06a7 7 0 010 13.42v2.06a9 9 0 000-17.54z"
              fill="currentColor"
            />
          </svg>
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.phone {
  --w: clamp(230px, 26vw, 320px);
  width: var(--w);
  margin: 0 auto;
  will-change: transform;
}
.phone__body {
  position: relative;
  aspect-ratio: 9 / 19.5;
  background: linear-gradient(145deg, #2a2a2e, #0e0e11 55%, #202024);
  border-radius: 13% / 6.2%;
  padding: 3.2%;
  box-shadow: 0 40px 80px -30px rgba(0, 0, 0, 0.85),
    inset 0 0 0 2px rgba(255, 255, 255, 0.06);
}
.phone__screen {
  position: relative;
  height: 100%;
  width: 100%;
  border-radius: 10.5% / 5.2%;
  overflow: hidden;
  background: #000;
}
.phone__notch {
  position: absolute;
  top: 2.2%;
  left: 50%;
  transform: translateX(-50%);
  width: 42%;
  height: 3.4%;
  min-height: 16px;
  background: #050505;
  border-radius: 999px;
  z-index: 3;
}
.phone__video,
.phone__placeholder {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.phone__placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.9rem;
  background: radial-gradient(120% 90% at 50% 40%, #191622, #0a0a0a 72%);
  color: var(--white-soft);
  text-align: center;
  padding: 1.5rem;
}
.phone__play {
  width: 62px;
  height: 62px;
  border-radius: 999px;
  display: grid;
  place-items: center;
  color: #fff;
  background: rgba(168, 85, 247, 0.9);
  box-shadow: 0 0 0 8px rgba(168, 85, 247, 0.16);
}
.phone__soon {
  font-size: 0.78rem;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  color: rgba(245, 245, 245, 0.75);
}
.phone__soon-label {
  font-family: 'Anton', sans-serif;
  text-transform: uppercase;
  font-size: 1rem;
  letter-spacing: 0.02em;
  color: var(--purple-light);
}
.phone__sound {
  position: absolute;
  right: 6%;
  bottom: 5%;
  z-index: 4;
  width: 38px;
  height: 38px;
  border-radius: 999px;
  border: none;
  display: grid;
  place-items: center;
  color: #fff;
  background: rgba(10, 10, 10, 0.55);
  backdrop-filter: blur(6px);
  transition: background 0.3s var(--ease-out);
}
.phone__sound:hover {
  background: var(--purple-deep);
}

/* Physical side buttons */
.phone__btn {
  position: absolute;
  background: #17171a;
  border-radius: 2px;
}
.phone__btn--silence {
  left: -2px;
  top: 17%;
  width: 3px;
  height: 4%;
}
.phone__btn--vol-up {
  left: -2px;
  top: 25%;
  width: 3px;
  height: 7%;
}
.phone__btn--vol-down {
  left: -2px;
  top: 34%;
  width: 3px;
  height: 7%;
}
.phone__btn--power {
  right: -2px;
  top: 27%;
  width: 3px;
  height: 9%;
}
</style>
