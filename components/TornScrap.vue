<script setup lang="ts">
/**
 * Decorative "torn paper + handwriting" scrap, echoing the blue-ink note
 * in the top-right corner of several PDF pages. Re-tinted to the purple
 * palette and kept subtle. Purely ornamental (aria-hidden).
 */
withDefaults(
  defineProps<{
    text?: string
    dark?: boolean
  }>(),
  {
    text: 'ideias em movimento',
    dark: false
  }
)
</script>

<template>
  <div class="scrap" :class="{ 'scrap--dark': dark }" aria-hidden="true">
    <div class="scrap__paper">
      <span class="scrap__ink">{{ text }}</span>
    </div>
  </div>
</template>

<style scoped>
.scrap {
  position: absolute;
  top: -1.5rem;
  right: -1.5rem;
  transform: rotate(9deg);
  pointer-events: none;
  z-index: 3;
}
.scrap__paper {
  background: #f7f6f2;
  padding: 1.5rem 2.4rem 1.3rem;
  max-width: 260px;
  /* irregular torn edge */
  clip-path: polygon(
    0% 12%, 8% 4%, 20% 10%, 33% 2%, 46% 9%, 60% 3%, 74% 11%, 88% 4%,
    100% 13%, 96% 34%, 100% 56%, 95% 78%, 100% 92%, 82% 96%, 66% 90%,
    50% 97%, 34% 91%, 18% 98%, 4% 92%, 0% 74%, 3% 52%, 0% 30%
  );
  box-shadow: 0 22px 40px -20px rgba(0, 0, 0, 0.55);
}
.scrap__ink {
  font-family: 'Caveat', cursive;
  font-size: 1.35rem;
  line-height: 1.15;
  color: var(--purple-deep);
  transform: rotate(-3deg);
  display: block;
}
.scrap--dark .scrap__paper {
  background: #efeee9;
}
@media (max-width: 900px) {
  .scrap {
    display: none;
  }
}
</style>
