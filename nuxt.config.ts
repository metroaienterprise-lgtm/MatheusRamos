export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',
  devtools: { enabled: false },
  css: ['~/assets/css/main.css'],
  devServer: { port: 5183 },
  app: {
    pageTransition: { name: 'page', mode: 'out-in' },
    head: {
      htmlAttrs: { lang: 'pt-BR' },
      title: 'Matheus Ramos — Videomaker & Filmmaker',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            'Matheus Ramos — Videomaker e Filmmaker. Captação e edição cinematográfica de casamentos, aniversários, eventos, institucionais e conteúdo para redes sociais.'
        },
        { name: 'theme-color', content: '#0A0A0A' },
        { property: 'og:title', content: 'Matheus Ramos — Videomaker & Filmmaker' },
        {
          property: 'og:description',
          content:
            'Transformando momentos e ideias em vídeos que inspiram, engajam e conectam.'
        },
        { property: 'og:type', content: 'website' }
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Anton&family=Caveat:wght@600&family=Poppins:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,500&display=swap'
        }
      ]
    }
  }
})
