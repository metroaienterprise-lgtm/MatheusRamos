<script setup lang="ts">
/**
 * Renders a cutout/photo. Defaults to an elegant silhouette placeholder and
 * only swaps to the real file once it actually loads — so a missing asset
 * (404 / pending) always shows the placeholder, never a broken image.
 * Drop the real PNG at the given path later and it appears automatically.
 */
const props = withDefaults(
  defineProps<{
    src: string
    alt?: string
    note?: string
    fit?: 'cover' | 'contain'
  }>(),
  { alt: '', note: 'sua foto aqui', fit: 'contain' }
)

const loaded = ref(false)
const imgRef = ref<HTMLImageElement | null>(null)

function onLoad() {
  if ((imgRef.value?.naturalWidth ?? 0) > 0) loaded.value = true
}

onMounted(() => {
  // image may already be cached/complete before the handler attaches
  if (imgRef.value?.complete && (imgRef.value.naturalWidth ?? 0) > 0) {
    loaded.value = true
  }
})
</script>

<template>
  <div class="smart-photo" :class="{ 'is-loaded': loaded }">
    <img
      ref="imgRef"
      v-show="loaded"
      :src="src"
      :alt="alt"
      :style="{ objectFit: fit, objectPosition: fit === 'cover' ? 'center' : 'bottom center' }"
      @load="onLoad"
    />
    <div v-show="!loaded" class="smart-photo__ph" role="img" :aria-label="alt || note">
      <svg viewBox="0 0 300 440" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
        <defs>
          <linearGradient id="sg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#2a2350" />
            <stop offset="1" stop-color="#120f22" />
          </linearGradient>
        </defs>
        <path
          fill="url(#sg)"
          d="M150 60c33 0 55 26 55 62 0 27-13 47-31 57 34 9 58 30 72 62 9 20 14 45 16 77H88c2-32 7-57 16-77 14-32 38-53 72-62-18-10-31-30-31-57 0-36 22-62 55-62z"
          opacity="0.9"
        />
      </svg>
      <span class="smart-photo__note">{{ note }}</span>
    </div>
  </div>
</template>

<style scoped>
.smart-photo,
.smart-photo img {
  width: 100%;
  height: 100%;
}
.smart-photo img {
  object-fit: contain;
  object-position: bottom center;
}
.smart-photo__ph {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: flex-end;
  justify-content: center;
}
.smart-photo__ph svg {
  width: 100%;
  height: 100%;
}
.smart-photo__note {
  position: absolute;
  bottom: 1rem;
  left: 50%;
  transform: translateX(-50%);
  font-size: 0.6rem;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  color: rgba(196, 161, 247, 0.75);
  white-space: nowrap;
}
</style>
