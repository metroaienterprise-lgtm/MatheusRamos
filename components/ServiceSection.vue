<script setup lang="ts">
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const props = defineProps<{
  index: string
  title: string
  tag?: string
  lead?: string
  paragraphs: string[]
  src?: string
  label?: string
}>()

const root = ref<HTMLElement | null>(null)

onMounted(() => {
  const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  if (reduce || !root.value) return

  const ctx = gsap.context(() => {
    const title = root.value!.querySelector('.svc__title')
    const phone = root.value!.querySelector('.phone')
    const texts = root.value!.querySelectorAll('.svc__tag, .svc__lead, .svc__p')

    gsap.from(title, {
      x: -80,
      opacity: 0,
      duration: 1,
      ease: 'power4.out',
      scrollTrigger: { trigger: root.value, start: 'top 72%' }
    })

    gsap.from(texts, {
      y: 40,
      opacity: 0,
      duration: 0.9,
      ease: 'power3.out',
      stagger: 0.12,
      scrollTrigger: { trigger: root.value, start: 'top 62%' }
    })

    if (phone) {
      gsap.from(phone, {
        y: 110,
        rotate: 4,
        opacity: 0,
        duration: 1.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: root.value, start: 'top 70%' }
      })
      // gentle parallax while scrolling through
      gsap.to(phone, {
        yPercent: -12,
        ease: 'none',
        scrollTrigger: {
          trigger: root.value,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      })
    }
  }, root.value)

  onBeforeUnmount(() => ctx.revert())
})

// split multi-line titles on "\n"
const titleLines = computed(() => props.title.split('\n'))
</script>

<template>
  <section ref="root" class="section section--dark svc" data-bg="dark">
    <div class="svc__grid">
      <div class="svc__copy">
        <p v-if="tag" class="svc__tag tag-label">{{ tag }}</p>
        <h2 class="svc__title display">
          <span v-for="(l, i) in titleLines" :key="i" class="svc__title-line">{{ l }}</span>
        </h2>
        <p v-if="lead" class="svc__lead">{{ lead }}</p>
        <p v-for="(p, i) in paragraphs" :key="i" class="svc__p body-text">{{ p }}</p>
      </div>

      <div class="svc__media">
        <!-- SUBSTITUIR VÍDEO: solte o arquivo em public{{ src }} -->
        <PhoneVideoMockup :src="src" :label="label" />
      </div>
    </div>
    <span class="section__index">{{ index }}</span>
  </section>
</template>

<style scoped>
.svc__grid {
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  align-items: center;
  gap: clamp(2rem, 6vw, 6rem);
  width: 100%;
  max-width: 1400px;
  margin: 0 auto;
}
.svc__tag {
  color: var(--purple-light);
  margin-bottom: 0.9rem;
}
.svc__title {
  font-size: clamp(2.6rem, 6.5vw, 6rem);
  color: var(--purple);
  margin-bottom: 2rem;
}
.svc__title-line {
  display: block;
}
.svc__lead {
  font-size: clamp(1.1rem, 1.6vw, 1.4rem);
  font-weight: 400;
  margin-bottom: 1.4rem;
  color: var(--white-soft);
}
.svc__p {
  max-width: 46ch;
  margin-bottom: 1rem;
  color: rgba(245, 245, 245, 0.82);
}
.svc__media {
  display: flex;
  justify-content: center;
}

@media (max-width: 860px) {
  .svc__grid {
    grid-template-columns: 1fr;
    gap: 3rem;
  }
  .svc__media {
    order: 2;
  }
  .svc__copy {
    order: 1;
  }
  .svc__p {
    max-width: none;
  }
}
</style>
