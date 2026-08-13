<script setup lang="ts">
withDefaults(
  defineProps<{
    words?: string[]
    dark?: boolean
    outline?: boolean
  }>(),
  {
    words: () => ['VIDEOMAKER', 'FILMMAKER', 'STORYMAKER'],
    dark: false,
    outline: true
  }
)
</script>

<template>
  <div class="marquee" :class="{ 'marquee--dark': dark, 'marquee--outline': outline }">
    <div class="marquee__track">
      <template v-for="n in 2" :key="n">
        <span v-for="(w, i) in words" :key="n + '-' + i" class="marquee__item display">
          {{ w }}<em class="marquee__dot">•</em>
        </span>
      </template>
    </div>
  </div>
</template>

<style scoped>
.marquee {
  overflow: hidden;
  white-space: nowrap;
  padding: clamp(1.2rem, 3vw, 2.4rem) 0;
  border-top: 1px solid rgba(168, 85, 247, 0.28);
  border-bottom: 1px solid rgba(168, 85, 247, 0.28);
}
.marquee__track {
  display: inline-flex;
  align-items: center;
  animation: marquee 26s linear infinite;
  will-change: transform;
}
.marquee__item {
  font-size: clamp(2.2rem, 6vw, 5rem);
  letter-spacing: -0.01em;
  padding-right: 0.4em;
  color: var(--purple);
}
.marquee--outline .marquee__item {
  color: transparent;
  -webkit-text-stroke: 1.5px var(--purple);
}
.marquee__dot {
  font-style: normal;
  margin: 0 0.35em 0 0.5em;
  color: var(--purple);
  -webkit-text-stroke: 0;
}
@keyframes marquee {
  to {
    transform: translateX(-50%);
  }
}
@media (prefers-reduced-motion: reduce) {
  .marquee__track {
    animation: none;
  }
}
</style>
