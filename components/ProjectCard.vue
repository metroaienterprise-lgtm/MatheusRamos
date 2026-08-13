<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    src: string
    title: string
    tag?: string
  }>(),
  { tag: '' }
)

const videoEl = ref<HTMLVideoElement | null>(null)
const wrap = ref<HTMLElement | null>(null)
// default to placeholder; reveal video only once it can actually play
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
    { threshold: 0.3 }
  )
  io.observe(wrap.value)
})

onBeforeUnmount(() => io?.disconnect())
</script>

<template>
  <article ref="wrap" class="pcard" data-cursor="play">
    <div class="pcard__screen">
      <video
        v-show="ready"
        ref="videoEl"
        class="pcard__video"
        muted
        loop
        playsinline
        preload="metadata"
        @loadeddata="onReady"
        @canplay="onReady"
      >
        <source :src="src" type="video/mp4" />
      </video>

      <div v-show="!ready" class="pcard__placeholder">
        <div class="pcard__play">
          <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
            <path d="M8 5v14l11-7z" fill="currentColor" />
          </svg>
        </div>
        <span class="pcard__soon">carregando…</span>
      </div>

      <div class="pcard__overlay">
        <div class="pcard__meta">
          <span v-if="tag" class="pcard__tag">{{ tag }}</span>
          <h3 class="pcard__title display">{{ title }}</h3>
        </div>
        <button
          v-if="ready"
          class="pcard__sound"
          type="button"
          :aria-label="muted ? 'Ativar som' : 'Silenciar'"
          @click.stop="toggleSound"
        >
          <svg v-if="muted" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" />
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
  </article>
</template>

<style scoped>
.pcard {
  position: relative;
  border-radius: 20px;
  overflow: hidden;
  background: #101014;
  box-shadow: 0 30px 60px -30px rgba(0, 0, 0, 0.8);
  transition: transform 0.5s var(--ease-out), box-shadow 0.5s var(--ease-out);
  will-change: transform;
}
.pcard:hover {
  transform: translateY(-8px);
  box-shadow: 0 40px 70px -30px rgba(168, 85, 247, 0.5);
}
.pcard__screen {
  position: relative;
  aspect-ratio: 9 / 16;
  width: 100%;
}
.pcard__video {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.pcard__placeholder {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.8rem;
  background: radial-gradient(120% 90% at 50% 40%, #191622, #0a0a0a 72%);
}
.pcard__play {
  width: 58px;
  height: 58px;
  border-radius: 999px;
  display: grid;
  place-items: center;
  color: #fff;
  background: rgba(168, 85, 247, 0.9);
  box-shadow: 0 0 0 8px rgba(168, 85, 247, 0.16);
}
.pcard__soon {
  font-size: 0.68rem;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: rgba(245, 245, 245, 0.6);
}
.pcard__overlay {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 0.8rem;
  padding: 1.2rem;
  background: linear-gradient(180deg, transparent 55%, rgba(6, 5, 12, 0.85));
  pointer-events: none;
}
.pcard__meta {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}
.pcard__tag {
  font-size: 0.6rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  font-weight: 600;
  color: var(--purple-light);
}
.pcard__title {
  font-size: clamp(1.2rem, 1.6vw, 1.6rem);
  color: var(--white-soft);
  line-height: 1;
}
.pcard__sound {
  pointer-events: auto;
  flex: 0 0 auto;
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
.pcard__sound:hover {
  background: var(--purple-deep);
}
</style>
