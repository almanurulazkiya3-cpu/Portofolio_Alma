
export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',

  devtools: {
    enabled: true
  },

  modules: ['@nuxtjs/tailwindcss'],

  css: ['~/assets/css/main.css'],

  app: {
    head: {
      title: 'Alma | Student Portfolio',
      meta: [
        {
          name: 'description',
          content: 'Portofolio siswa Rekayasa Perangkat Lunak.'
        }
      ]
    }
  }
})
