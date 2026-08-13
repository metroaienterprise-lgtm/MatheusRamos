<script setup lang="ts">
import { gsap } from 'gsap'
import { useReveal } from '~/composables/useReveal'

useHead({ title: 'Projetos — Matheus Ramos' })

const projects = [
  { slug: 'barraca-sabor-caipira', title: 'Barraca Sabor Caipira', tag: 'Gastronomia' },
  { slug: 'hot-dog', title: 'Hot Dog', tag: 'Gastronomia' },
  { slug: 'padaria', title: 'Padaria', tag: 'Gastronomia' },
  { slug: 'delicias-da-tha', title: 'Delícias da Tha', tag: 'Gastronomia' },
  { slug: 'pao-de-queijo', title: 'Pão de Queijo', tag: 'Gastronomia' },
  { slug: 'jantinha', title: 'Jantinha', tag: 'Gastronomia' }
]

const whatsappHref =
  'https://wa.me/5512988916550?text=' +
  encodeURIComponent('Olá Matheus! Vi seus projetos e gostaria de um orçamento.')

const page = ref<HTMLElement | null>(null)
let cleanupReveal: (() => void) | undefined

onMounted(() => {
  const { $lenis } = useNuxtApp() as unknown as { $lenis: { scrollTo: Function } | null }
  $lenis?.scrollTo(0, { immediate: true })

  // this page is fully dark — set the persistent background layer
  const bg = document.querySelector('.bg-layer') as HTMLElement | null
  if (bg) gsap.set(bg, { backgroundColor: '#0a0a0a' })
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', '#0a0a0a')

  if (page.value) cleanupReveal = useReveal(page.value)
})

onBeforeUnmount(() => cleanupReveal?.())
</script>

<template>
  <div ref="page" class="proj section--dark">
    <header class="proj__top">
      <NuxtLink to="/" class="proj__back" data-cursor="voltar">
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
          <path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
        Matheus Ramos
      </NuxtLink>
      <span class="proj__year">2026</span>
    </header>

    <section class="proj__hero">
      <p class="proj__eyebrow eyebrow" data-reveal="fade-up">Portfólio em movimento</p>
      <h1 class="proj__title display" data-reveal-mask>
        <span>PROJETOS</span>
      </h1>
      <p class="proj__intro body-text" data-reveal="fade-up">
        Uma seleção de vídeos que produzi para marcas e negócios — captação e edição
        pensadas para gerar conexão e resultado nas redes sociais.
      </p>
    </section>

    <section class="proj__grid" data-reveal-group data-reveal="scale">
      <div v-for="p in projects" :key="p.slug" data-reveal-item>
        <ProjectCard :src="`/videos/projetos/${p.slug}.mp4`" :title="p.title" :tag="p.tag" />
      </div>
    </section>

    <section class="proj__cta">
      <h2 class="proj__cta-title display" data-reveal-mask>
        <span>Quer um vídeo assim?</span>
      </h2>
      <p class="proj__cta-sub body-text" data-reveal="fade-up">
        Vamos transformar a sua marca em conteúdo que engaja.
      </p>
      <div class="proj__cta-actions" data-reveal="fade-up">
        <a :href="whatsappHref" target="_blank" rel="noopener" class="btn" data-cursor="chamar">
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15l-1.3 4.7 4.8-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2s-1.3.2-4.2-1.4c-2.9-1.7-4.6-4.7-4.7-4.9-.1-.2-1-1.4-1-2.6s.6-1.8.9-2c.2-.2.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .6l-.4.6c-.2.2-.3.4-.1.7.2.3.9 1.4 1.9 2.3 1.3 1.1 2.3 1.5 2.6 1.6.2.1.4.1.6-.1l.9-1c.2-.2.4-.2.6-.1l2 .9c.3.1.4.2.4.4.1.2.1.9-.2 1.4z"/></svg>
          Chamar no WhatsApp
        </a>
        <NuxtLink to="/" class="proj__link" data-cursor="início">Voltar ao início</NuxtLink>
      </div>
    </section>
  </div>
</template>

<style scoped>
.proj {
  min-height: 100vh;
  padding: 2rem var(--shell-x) 5rem;
  color: var(--white-soft);
}
.proj__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 0.95rem;
  margin-bottom: clamp(3rem, 10vh, 7rem);
}
.proj__back {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  transition: color 0.3s var(--ease-out);
}
.proj__back:hover { color: var(--purple-light); }
.proj__year { opacity: 0.6; }

.proj__hero {
  max-width: 1400px;
  margin: 0 auto clamp(3rem, 8vh, 6rem);
  text-align: center;
}
.proj__eyebrow {
  font-size: clamp(0.9rem, 1.3vw, 1.1rem);
  color: var(--purple-light);
  margin-bottom: 1rem;
}
.proj__title {
  font-size: clamp(3.5rem, 16vw, 15rem);
  color: var(--purple);
  line-height: 0.85;
  margin-bottom: 1.5rem;
}
.proj__intro {
  max-width: 60ch;
  margin: 0 auto;
  color: rgba(245, 245, 245, 0.82);
}

.proj__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
  gap: clamp(1rem, 2vw, 1.6rem);
  max-width: 1400px;
  margin: 0 auto;
}

.proj__cta {
  max-width: 900px;
  margin: clamp(4rem, 12vh, 8rem) auto 0;
  text-align: center;
}
.proj__cta-title {
  font-size: clamp(2rem, 6vw, 4.5rem);
  color: var(--purple);
  line-height: 0.95;
  margin-bottom: 1rem;
}
.proj__cta-sub {
  color: rgba(245, 245, 245, 0.82);
  margin-bottom: 2rem;
}
.proj__cta-actions {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1.6rem;
  flex-wrap: wrap;
}
.proj__link {
  font-size: 0.9rem;
  letter-spacing: 0.02em;
  color: var(--white-soft);
  border-bottom: 1px solid rgba(168, 85, 247, 0.5);
  padding-bottom: 2px;
  transition: color 0.3s var(--ease-out);
}
.proj__link:hover { color: var(--purple-light); }

@media (max-width: 560px) {
  .proj__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
