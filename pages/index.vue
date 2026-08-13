<script setup lang="ts">
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReveal } from '~/composables/useReveal'

const PAPER = '#efeee9'
const BLACK = '#0a0a0a'

const page = ref<HTMLElement | null>(null)
const heroTitle = ref<HTMLElement | null>(null)

const heroLetters = 'PORTFÓLIO'.split('')

const services = [
  {
    index: '04',
    tag: 'Escolas e faculdades',
    title: 'EDUCACIONAL',
    lead: 'Conteúdo que valoriza a sua instituição de ensino!',
    src: '/videos/educacional.mp4',
    label: 'educacional',
    paragraphs: [
      'Produzo vídeos institucionais, cobertura de eventos, formaturas e campanhas de captação de alunos para escolas e faculdades.',
      'Registro o dia a dia, projetos e conquistas da instituição, gerando Reels, Stories e vídeos que fortalecem a imagem e atraem novas matrículas.'
    ]
  },
  {
    index: '05',
    tag: 'Médicos e clínicas',
    title: 'SAÚDE',
    lead: 'Passe confiança e autoridade em cada vídeo!',
    src: '/videos/saude.mp4',
    label: 'saúde',
    paragraphs: [
      'Criação de conteúdo para médicos, dentistas e clínicas: vídeos institucionais, depoimentos e bastidores do atendimento, sempre com discrição e profissionalismo.',
      'Conteúdo estratégico que humaniza o atendimento, aproxima o público e fortalece a sua marca na área da saúde.'
    ]
  },
  {
    index: '06',
    title: 'INSTITUCIONAIS',
    lead: 'Transforme seu evento em conteúdo de impacto!',
    src: '/videos/institucional.mp4',
    label: 'institucional',
    paragraphs: [
      'Registro momentos com agilidade, discrição e olhar estratégico, captando o que o seu evento tem de melhor.',
      'Ideal para alimentar as redes sociais em tempo real, gerando Reels, Stories e vídeos que valorizam sua marca.'
    ]
  },
  {
    index: '07',
    title: 'EMPRESAS',
    lead: 'Seu produto merece ser visto com os olhos certos!',
    src: '/videos/empresas.mp4',
    label: 'empresas',
    paragraphs: [
      'Ideal para restaurantes, lojas e marcas. Faço a captação de produtos, ambientes e experiências de forma criativa e autêntica.',
      'Vídeos que encantam, geram conexão e destacam sua marca nas redes sociais.'
    ]
  }
]

const workBullets = [
  'Captação de fotos e vídeos',
  'Filmmaking de eventos e casamentos',
  'Criação de stories e reels',
  'Edição profissional de vídeos',
  'Roteirização de conteúdo',
  'Cobertura de eventos e estabelecimentos',
  'Vídeos institucionais e comerciais',
  'Conteúdo alinhado às tendências das redes sociais'
]

const generalInfo = [
  'A data será reservada mediante pagamento de 50% do valor do pacote.',
  'O valor restante deverá ser pago até a data do evento.',
  'O prazo de entrega dos materiais editados é de até 7 dias úteis após o evento.',
  'Para eventos com duração superior a 4 horas, solicita-se a disponibilização de alimentação para o prestador de serviço.',
  'Deslocamentos para cidades vizinhas ou outras localidades poderão ter taxa adicional.',
  'Alterações ou cancelamentos deverão ser comunicados com antecedência.'
]

const whatsappHref =
  'https://wa.me/5512988916550?text=' +
  encodeURIComponent('Olá Matheus! Vi seu portfólio e gostaria de um orçamento.')

let cleanupReveal: (() => void) | undefined

onMounted(() => {
  const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

  // Reveal system (all sections)
  if (page.value) cleanupReveal = useReveal(page.value)

  const ctx = gsap.context(() => {
    // ---- Background morph paper <-> black -----------------------------
    const bg = document.querySelector('.bg-layer') as HTMLElement | null
    const meta = document.querySelector('meta[name="theme-color"]')
    // reset to paper on (re)entry — the top of the page is the paper hero
    if (bg) gsap.set(bg, { backgroundColor: PAPER })
    page.value?.querySelectorAll<HTMLElement>('[data-bg]').forEach((sec) => {
      const color = sec.dataset.bg === 'dark' ? BLACK : PAPER
      ScrollTrigger.create({
        trigger: sec,
        start: 'top 62%',
        end: 'bottom 38%',
        onToggle: (self) => {
          if (self.isActive && bg) {
            gsap.to(bg, { backgroundColor: color, duration: 0.5, ease: 'power2.out' })
            meta?.setAttribute('content', color)
          }
        }
      })
    })

    if (reduce) return

    // ---- Hero intro (after preloader) ---------------------------------
    const heroSpans = heroTitle.value?.querySelectorAll('.hero__letter')
    const tl = gsap.timeline({ delay: 2.3 })
    if (heroSpans?.length) {
      tl.from(heroSpans, {
        yPercent: 120,
        duration: 1.1,
        ease: 'power4.out',
        stagger: 0.05
      })
    }
    tl.from(
      '.hero__meta > *, .hero__eyebrow',
      { y: 20, opacity: 0, duration: 0.8, ease: 'power3.out', stagger: 0.08 },
      '-=0.8'
    ).from(
      '.hero__photo',
      { opacity: 0, scale: 1.06, duration: 1.2, ease: 'power3.out' },
      '-=1'
    )

    // ---- Trabalhos: title parallax + photos ---------------------------
    gsap.to('.works__title', {
      xPercent: -6,
      ease: 'none',
      scrollTrigger: {
        trigger: '.works',
        start: 'top bottom',
        end: 'bottom top',
        scrub: true
      }
    })
  }, page.value!)

  onBeforeUnmount(() => {
    ctx.revert()
    cleanupReveal?.()
  })
})
</script>

<template>
  <div ref="page" class="page">
    <!-- ============================ § 1 — HERO ========================= -->
    <section class="section hero section--paper" data-bg="paper">
      <div class="hero__meta">
        <span class="hero__by">Por Matheus Ramos</span>
        <span class="hero__year">2026</span>
      </div>
      <p class="hero__eyebrow eyebrow">Videomaker | Filmmaker | Storymaker Mobile</p>

      <div class="hero__stage">
        <h1 ref="heroTitle" class="hero__title display">
          <span
            v-for="(l, i) in heroLetters"
            :key="i"
            class="hero__letter"
          >{{ l }}</span>
        </h1>
        <div class="hero__photo-wrap">
          <div class="hero__photo">
            <SmartPhoto src="/images/matheus-hero.webp" alt="Matheus Ramos" fit="cover" note="foto do matheus" />
          </div>
        </div>
      </div>

      <span class="section__index">01</span>
    </section>

    <!-- ============================ § 2 — SOBRE ======================== -->
    <section class="section sobre section--paper" data-bg="paper">
      <TornScrap text="cada quadro conta uma história" />
      <div class="sobre__grid">
        <div class="sobre__copy">
          <p class="sobre__lead body-text" data-reveal="fade-up">
            Meu nome é <strong>Matheus Ramos</strong>, tenho 18 anos e há 4 anos atuo
            como Videomaker e Filmmaker. Já atendi mais de 10 clientes, transformando
            momentos e ideias em vídeos que geram conexão e resultado. Com formação em
            edição de vídeo, cuido de todo o processo: captação, roteirização, cobertura
            de eventos e produção de conteúdos estratégicos para redes sociais.
          </p>
          <ul class="sobre__stats" data-reveal-group data-reveal="fade-up">
            <li data-reveal-item>
              <span class="sobre__num display">4+</span>
              <span class="sobre__label">anos de experiência</span>
            </li>
            <li data-reveal-item>
              <span class="sobre__num display">10+</span>
              <span class="sobre__label">clientes atendidos</span>
            </li>
            <li data-reveal-item>
              <span class="sobre__num display">18</span>
              <span class="sobre__label">anos · formação em edição</span>
            </li>
          </ul>
        </div>

        <div class="sobre__name-wrap">
          <div class="sobre__photo">
            <SmartPhoto src="/images/matheus-sobre.webp" alt="Matheus Ramos" fit="cover" note="foto do matheus" />
          </div>
          <h2 class="sobre__name display" data-reveal-mask>
            <span>MATHEUS</span>
            <span>RAMOS</span>
          </h2>
          <p class="sobre__sub eyebrow" data-reveal="fade-up">
            Videomaker | Filmmaker | Storymaker Mobile
          </p>
        </div>
      </div>
      <span class="section__index">02</span>
    </section>

    <MarqueeStrip />

    <!-- ========================== § 3 — TRABALHOS ===================== -->
    <section class="section works section--dark" data-bg="dark">
      <div class="works__stage">
        <h2 class="works__title display" data-reveal-mask>
          <span>TRABALHOS</span>
        </h2>
      </div>

      <div class="works__copy">
        <p class="works__intro body-text" data-reveal="fade-up">
          Como Videomaker e Filmmaker, produzo conteúdos criativos e estratégicos,
          transformando ideias e experiências em vídeos que geram conexão com o público.
        </p>
        <ul class="works__list" data-reveal-group data-reveal="fade-up">
          <li v-for="b in workBullets" :key="b" data-reveal-item>{{ b }}</li>
        </ul>
        <NuxtLink to="/projetos" class="btn works__cta" data-cursor="ver" data-reveal="fade-up">
          Ver projetos
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M5 12h14m-6-7 7 7-7 7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </NuxtLink>
      </div>
      <span class="section__index">03</span>
    </section>

    <!-- ===================== § 4–8 — CARDS DE SERVIÇO ================= -->
    <ServiceSection
      v-for="s in services"
      :key="s.title"
      :index="s.index"
      :title="s.title"
      :tag="s.tag"
      :lead="s.lead"
      :paragraphs="s.paragraphs"
      :src="s.src"
      :label="s.label"
    />

    <MarqueeStrip :words="['ORÇAMENTO', 'DIÁRIAS', 'DRONE']" />

    <!-- ======================= § 9 — INVESTIMENTO ===================== -->
    <section class="section invest section--dark" data-bg="dark">
      <TornScrap text="escolha o seu pacote" dark />
      <h2 class="invest__title display" data-reveal-mask>
        <span>INVESTIMENTO</span>
      </h2>
      <PricingTable />
      <span class="section__index">08</span>
    </section>

    <!-- ==================== § 10 — INFORMAÇÕES GERAIS ================= -->
    <section class="section info section--paper" data-bg="paper">
      <TornScrap text="tudo combinado com carinho" />
      <h2 class="info__title display" data-reveal-mask>
        <span>INFORMAÇÕES GERAIS</span>
      </h2>
      <ul class="info__list" data-reveal-group data-reveal="fade-up">
        <li v-for="i in generalInfo" :key="i" data-reveal-item>{{ i }}</li>
      </ul>
      <span class="section__index">09</span>
    </section>

    <!-- ========================= § 11 — FOOTER ======================== -->
    <footer class="section foot section--dark" data-bg="dark">
      <span class="foot__by">Por Matheus Ramos</span>
      <h2 class="foot__title display" data-reveal-mask>
        <span>OBRIGADO!</span>
      </h2>
      <p class="foot__sub body-text" data-reveal="fade-up">
        Dúvidas? Estou à disposição — vídeos no meu perfil ;)
      </p>

      <ul class="foot__contacts" data-reveal-group data-reveal="fade-up">
        <li data-reveal-item>
          <a :href="'tel:+5512988916550'" data-cursor="ligar">
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.4 0 .8-.3 1.1l-2.2 2.1z"/></svg>
            (12) 98891-6550
          </a>
        </li>
        <li data-reveal-item>
          <a
            href="https://instagram.com/eu.matheusfilmmaker"
            target="_blank"
            rel="noopener"
            data-cursor="seguir"
          >
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.7" d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4z"/><circle cx="12" cy="12" r="3.4" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="17.2" cy="6.8" r="1.1" fill="currentColor"/></svg>
            @eu.matheusfilmmaker
          </a>
        </li>
        <!-- TROCAR EMAIL (opcional): descomente e ajuste
        <li data-reveal-item>
          <a href="mailto:seu@email.com" data-cursor="e-mail">
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.7" d="M3 6h18v12H3z M3 7l9 6 9-6"/></svg>
            seu@email.com
          </a>
        </li>
        -->
      </ul>

      <a :href="whatsappHref" target="_blank" rel="noopener" class="btn foot__cta" data-cursor="chamar">
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15l-1.3 4.7 4.8-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2s-1.3.2-4.2-1.4c-2.9-1.7-4.6-4.7-4.7-4.9-.1-.2-1-1.4-1-2.6s.6-1.8.9-2c.2-.2.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .6l-.4.6c-.2.2-.3.4-.1.7.2.3.9 1.4 1.9 2.3 1.3 1.1 2.3 1.5 2.6 1.6.2.1.4.1.6-.1l.9-1c.2-.2.4-.2.6-.1l2 .9c.3.1.4.2.4.4.1.2.1.9-.2 1.4z"/></svg>
        Chamar no WhatsApp
      </a>

      <p class="foot__closing eyebrow" data-reveal="fade-up">
        Conte comigo para transformar ideias em vídeos que inspiram, engajam e conectam.
      </p>
    </footer>
  </div>
</template>

<style scoped>
/* ============================= HERO ============================= */
.hero {
  overflow: hidden;
}
.hero__meta {
  display: flex;
  justify-content: space-between;
  position: absolute;
  top: 2.4rem;
  left: var(--shell-x);
  right: var(--shell-x);
  font-size: 0.95rem;
}
.hero__eyebrow {
  text-align: center;
  font-size: clamp(0.9rem, 1.4vw, 1.15rem);
  margin-bottom: 1rem;
}
.hero__stage {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 46vh;
}
.hero__title {
  position: relative;
  z-index: 1;
  font-size: var(--display);
  color: var(--purple);
  display: flex;
  overflow: hidden;
  line-height: 0.82;
}
.hero__letter {
  display: inline-block;
  will-change: transform;
}
/* wrap centers the photo behind the title via flex (not transform),
   so GSAP is free to own the photo's own transform (scale) for the
   entrance animation without the two fighting over it */
.hero__photo-wrap {
  position: absolute;
  inset: 0;
  z-index: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
}
.hero__photo {
  position: relative;
  width: clamp(220px, 30vw, 460px);
  height: clamp(300px, 42vw, 580px);
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 40px 90px -30px rgba(20, 10, 40, 0.6);
}
.hero__photo::after {
  content: '';
  position: absolute;
  inset: 0;
  background: rgba(10, 8, 18, 0.18);
}
.hero__photo :deep(.smart-photo),
.hero__photo :deep(.smart-photo img) {
  height: 100%;
}

/* ============================ SOBRE ============================ */
.sobre__grid {
  display: grid;
  grid-template-columns: 1fr 1.1fr;
  gap: clamp(2rem, 6vw, 6rem);
  align-items: center;
  width: 100%;
  max-width: 1400px;
  margin: 0 auto;
}
.sobre__lead {
  font-size: clamp(1.05rem, 1.5vw, 1.35rem);
  max-width: 42ch;
  margin-bottom: 2.4rem;
}
.sobre__lead strong { font-weight: 600; }
.sobre__stats {
  list-style: none;
  display: flex;
  gap: clamp(1.4rem, 3vw, 2.8rem);
  flex-wrap: wrap;
}
.sobre__num {
  display: block;
  font-size: clamp(2.4rem, 4vw, 3.6rem);
  color: var(--purple);
  line-height: 1;
}
.sobre__label {
  font-size: 0.8rem;
  letter-spacing: 0.02em;
  color: rgba(26, 26, 26, 0.7);
}
.sobre__name-wrap {
  position: relative;
  text-align: right;
}
.sobre__photo {
  position: absolute;
  left: 50%;
  bottom: 24%;
  transform: translateX(-66%);
  z-index: 1;
  width: clamp(170px, 20vw, 300px);
  height: clamp(260px, 32vw, 420px);
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 40px 80px -30px rgba(20, 10, 40, 0.5);
  pointer-events: none;
}
.sobre__photo :deep(.smart-photo),
.sobre__photo :deep(.smart-photo img) {
  height: 100%;
}
/* darken the photo edge so the purple name stays legible where it overlaps */
.sobre__photo::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, rgba(10, 8, 20, 0) 40%, rgba(10, 8, 20, 0.35));
}
.sobre__name {
  position: relative;
  z-index: 2;
  font-size: clamp(3rem, 9vw, 9rem);
  color: var(--purple);
  line-height: 0.86;
}
.sobre__name span { display: block; }
.sobre__sub {
  position: relative;
  z-index: 2;
  margin-top: 0.6rem;
  font-size: clamp(0.85rem, 1.2vw, 1.05rem);
}

/* ========================== TRABALHOS ========================= */
.works {
  overflow: hidden;
}
.works__stage {
  position: relative;
  width: 100%;
  max-width: 1500px;
  margin: 0 auto clamp(2.5rem, 6vh, 5rem);
}
.works__title {
  position: relative;
  z-index: 2;
  font-size: clamp(3.4rem, 15vw, 15rem);
  color: var(--purple);
  text-align: center;
  line-height: 0.85;
  pointer-events: none;
}
.works__copy {
  width: 100%;
  max-width: 1500px;
  margin: 0 auto;
}
.works__intro {
  max-width: 68ch;
  margin-bottom: 1.6rem;
}
.works__list {
  list-style: none;
  columns: 2;
  column-gap: 3rem;
  max-width: 900px;
}
.works__list li {
  position: relative;
  padding: 0.35rem 0 0.35rem 1.4rem;
  break-inside: avoid;
  color: rgba(245, 245, 245, 0.86);
  font-weight: 300;
}
.works__list li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0.95rem;
  width: 8px;
  height: 8px;
  border-radius: 999px;
  background: var(--purple);
}
.works__cta {
  margin-top: 2.6rem;
}

/* ========================= INVESTIMENTO ======================= */
.invest__title {
  font-size: clamp(2.6rem, 8vw, 7rem);
  color: var(--purple);
  margin-bottom: 2.6rem;
}

/* ==================== INFORMAÇÕES GERAIS ====================== */
.info__title {
  font-size: clamp(2.2rem, 7vw, 6rem);
  color: var(--purple);
  margin-bottom: 2.4rem;
}
.info__list {
  list-style: none;
  max-width: 62ch;
}
.info__list li {
  position: relative;
  padding: 0.7rem 0 0.7rem 1.6rem;
  border-bottom: 1px solid rgba(26, 26, 26, 0.12);
  font-weight: 300;
  font-size: clamp(1rem, 1.3vw, 1.15rem);
  color: var(--ink);
}
.info__list li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 1.2rem;
  width: 8px;
  height: 8px;
  border-radius: 999px;
  background: var(--purple);
}

/* =========================== FOOTER =========================== */
.foot {
  overflow: hidden;
}
.foot__by {
  position: absolute;
  top: 2.4rem;
  left: var(--shell-x);
  font-size: 0.95rem;
  opacity: 0.85;
}
.foot__title {
  font-size: clamp(3.4rem, 15vw, 14rem);
  color: var(--purple);
  line-height: 0.85;
}
.foot__sub {
  margin: 0.6rem 0 2.6rem;
  font-style: normal;
  color: rgba(245, 245, 245, 0.8);
}
.foot__contacts {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 2.4rem;
}
.foot__contacts a {
  display: inline-flex;
  align-items: center;
  gap: 0.8rem;
  font-size: clamp(1.05rem, 1.6vw, 1.35rem);
  transition: color 0.3s var(--ease-out);
}
.foot__contacts a:hover { color: var(--purple-light); }
.foot__contacts svg { color: var(--purple); }
.foot__cta {
  align-self: flex-start;
}
.foot__closing {
  margin-top: 2.8rem;
  font-weight: 500;
  font-size: clamp(1rem, 1.6vw, 1.4rem);
  max-width: 40ch;
  color: var(--white-soft);
}

/* =========================== RESPONSIVE ======================= */
@media (max-width: 860px) {
  .sobre__grid {
    grid-template-columns: 1fr;
    gap: 4rem;
  }
  .sobre__name-wrap {
    text-align: left;
  }
  .sobre__photo {
    left: auto;
    right: 0;
    transform: none;
  }
  .works__list {
    columns: 1;
  }
  .hero__photo {
    width: clamp(160px, 46vw, 260px);
    height: clamp(220px, 60vw, 340px);
  }
  .sobre__photo {
    bottom: auto;
    top: -6%;
    left: auto;
    right: 0;
    transform: none;
    width: clamp(150px, 38vw, 220px);
    height: clamp(230px, 52vw, 320px);
  }
  .sobre__name {
    margin-top: clamp(2rem, 30vw, 8rem);
  }
}
@media (max-width: 560px) {
  .hero__title {
    font-size: clamp(3.2rem, 20vw, 6rem);
  }
  .hero__meta {
    font-size: 0.8rem;
  }
}
</style>
