<script setup lang="ts">
/* ⚠️ Valores e descrições — edite livremente aqui. */
interface Pkg {
  name: string
  coverage: string
  includes: string
  price: string
  tag?: string
  featured?: boolean
  drone?: boolean
}

const packages: Pkg[] = [
  {
    name: 'Essencial',
    coverage: 'Meia diária · até 4h',
    includes: 'Captação profissional, material bruto e edição de todos os vídeos captados',
    price: 'R$ 300'
  },
  {
    name: 'Destaque',
    coverage: 'Meia diária · até 4h',
    includes:
      'Captação profissional, material bruto, edição de todos os vídeos captados + stories em tempo real',
    price: 'R$ 350'
  },
  {
    name: 'Profissional',
    coverage: 'Diária completa · até 8h',
    includes:
      'Captação profissional, material bruto, edição de todos os vídeos captados + stories em tempo real',
    price: 'R$ 500',
    tag: 'mais escolhido',
    featured: true
  },
  {
    name: 'Premium + Drone',
    coverage: 'Diária completa · até 8h',
    includes:
      'Tudo do Profissional + imagens aéreas com drone e vídeo highlight cinematográfico',
    price: 'R$ 800',
    tag: 'experiência completa',
    drone: true
  }
]

const extras: { service: string; price: string }[] = [
  { service: 'Hora extra', price: 'R$ 80/h' },
  { service: 'Vídeo adicional editado', price: 'R$ 50' },
  { service: 'Deslocamento para outra cidade', price: 'A combinar' },
  { service: 'Cobertura com segundo profissional', price: 'A combinar' }
]
</script>

<template>
  <div class="pricing">
    <div class="pricing__cards" data-reveal-group data-reveal="fade-up">
      <article
        v-for="pkg in packages"
        :key="pkg.name"
        class="pcard"
        :class="{ 'pcard--featured': pkg.featured, 'pcard--drone': pkg.drone }"
        data-reveal-item
        data-cursor="orçar"
      >
        <div class="pcard__top">
          <span v-if="pkg.tag" class="pcard__tag">{{ pkg.tag }}</span>
          <svg
            v-if="pkg.drone"
            class="pcard__drone"
            viewBox="0 0 24 24"
            width="22"
            height="22"
            aria-hidden="true"
          >
            <path
              d="M3 5l4 3m14-3l-4 3M3 19l4-3m14 3l-4-3M8 8h8v8H8z M12 16v3"
              fill="none"
              stroke="currentColor"
              stroke-width="1.4"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <circle cx="5" cy="5" r="2" fill="none" stroke="currentColor" stroke-width="1.4" />
            <circle cx="19" cy="5" r="2" fill="none" stroke="currentColor" stroke-width="1.4" />
          </svg>
        </div>
        <h3 class="pcard__name display">{{ pkg.name }}</h3>
        <p class="pcard__coverage">{{ pkg.coverage }}</p>
        <p class="pcard__includes">{{ pkg.includes }}</p>
        <div class="pcard__price">{{ pkg.price }}</div>
      </article>
    </div>

    <div class="pricing__extras">
      <h4 class="pricing__extras-title">Serviços adicionais</h4>
      <ul class="pricing__extras-list" data-reveal-group data-reveal="fade-up">
        <li v-for="x in extras" :key="x.service" class="xrow" data-reveal-item>
          <span>{{ x.service }}</span>
          <strong>{{ x.price }}</strong>
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.pricing {
  width: 100%;
  max-width: 1300px;
  margin: 0 auto;
}
.pricing__cards {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.1rem;
}
.pcard {
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 1.8rem 1.5rem 1.7rem;
  border: 1px solid rgba(245, 245, 245, 0.16);
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.02);
  transition: transform 0.4s var(--ease-out), box-shadow 0.4s var(--ease-out),
    border-color 0.4s var(--ease-out);
  min-height: 300px;
}
.pcard:hover {
  transform: translateY(-8px);
  border-color: rgba(168, 85, 247, 0.5);
  box-shadow: 0 26px 50px -24px rgba(168, 85, 247, 0.55);
}
.pcard--featured {
  border-color: rgba(168, 85, 247, 0.4);
}
.pcard--drone {
  border-color: var(--purple);
  background: linear-gradient(180deg, rgba(168, 85, 247, 0.1), rgba(255, 255, 255, 0.02));
}
.pcard__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 26px;
  margin-bottom: 0.8rem;
  color: var(--purple-light);
}
.pcard__tag {
  font-size: 0.62rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  font-weight: 600;
  color: var(--purple-light);
  border: 1px solid rgba(168, 85, 247, 0.5);
  padding: 0.3rem 0.7rem;
  border-radius: 999px;
}
.pcard__name {
  font-size: clamp(1.5rem, 2vw, 1.9rem);
  color: var(--white-soft);
  line-height: 1;
  margin-bottom: 0.9rem;
}
.pcard__coverage {
  font-size: 0.82rem;
  letter-spacing: 0.04em;
  color: var(--purple-light);
  margin-bottom: 1rem;
  text-transform: uppercase;
}
.pcard__includes {
  font-size: 0.92rem;
  line-height: 1.55;
  font-weight: 300;
  color: rgba(245, 245, 245, 0.78);
  margin-bottom: 1.4rem;
  flex: 1;
}
.pcard__price {
  font-family: 'Anton', sans-serif;
  font-size: 2.1rem;
  color: var(--purple);
  letter-spacing: 0.01em;
}

/* Extras */
.pricing__extras {
  margin-top: 2.6rem;
  max-width: 640px;
}
.pricing__extras-title {
  font-size: 0.72rem;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  font-weight: 600;
  color: var(--purple-light);
  margin-bottom: 1rem;
}
.pricing__extras-list {
  list-style: none;
}
.xrow {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.85rem 0;
  border-bottom: 1px solid rgba(245, 245, 245, 0.12);
  font-weight: 300;
  gap: 1rem;
}
.xrow strong {
  font-weight: 500;
  color: var(--white-soft);
  white-space: nowrap;
}

@media (max-width: 1040px) {
  .pricing__cards {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (max-width: 560px) {
  .pricing__cards {
    grid-template-columns: 1fr;
  }
}
</style>
