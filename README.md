# Matheus Ramos — Videomaker & Filmmaker

Site one-page (Nuxt 3 + GSAP + Lenis) recriando a identidade do portfólio PDF
(tipografia display gigante, alternância papel↔preto, mockups de iPhone com
vídeo rodando), com o **rosa trocado por roxo** e posicionamento ampliado de
videomaker/filmmaker.

## Rodar

```bash
npm install
npm run dev      # http://localhost:5183
```

> Node não está no PATH do PowerShell nesta máquina — prefixe:
> `$env:Path = "C:\Program Files\nodejs;$env:Path"` antes de `npm`.

## Estrutura das seções (ordem)

1. **Hero** — “PORTFÓLIO” + foto do Matheus sobreposta
2. **Sobre** — bio (18 anos, 4 anos de experiência, +10 clientes, formação em edição) + “MATHEUS RAMOS”
3. **Trabalhos** — lista de serviços
4. **Educacional** (escolas e faculdades) · mockup com vídeo
5. **Saúde** (médicos e clínicas) · mockup com vídeo
6. **Institucionais** · mockup com vídeo
7. **Empresas** · mockup com vídeo
8. **Investimento** — pacotes (Essencial/Destaque/Profissional/Premium + Drone) + adicionais
9. **Informações gerais**
10. **Footer** — “OBRIGADO!” + contatos + CTA WhatsApp

## Assets (é só soltar os arquivos)

O site funciona sem os arquivos (placeholders elegantes). Para o conteúdo real:

**Fotos** — `public/images/`
- `matheus-hero.webp` ✅ (já incluída) — hero
- `matheus-sobre.webp` ✅ (já incluída) — seção Sobre

**Vídeos verticais (9:16, .mp4)** — `public/videos/`
- `educacional.mp4`, `saude.mp4`, `institucional.mp4`, `empresas.mp4`

Enquanto o vídeo não existe, o mockup mostra “vídeo em breve” com ícone de play.
Cada mockup dá play só quando entra na viewport e tem botão de som.

## Contatos (já configurados)

- Telefone / WhatsApp: **(12) 98891-6550** → `wa.me/5512988916550`
- Instagram: **@eu.matheusfilmmaker**
- E-mail: placeholder comentado no footer (`pages/index.vue`), é só descomentar.

## Editar preços

Arrays no topo de `components/PricingTable.vue` (`packages` e `extras`).

## Stack

Nuxt 3 · GSAP + ScrollTrigger · Lenis (smooth scroll) · Anton + Poppins (Google Fonts).
Fundo papel↔preto animado por scroll, reveals mascarados, cursor custom, marquee,
preloader, `prefers-reduced-motion` respeitado. Porta **5183**.
