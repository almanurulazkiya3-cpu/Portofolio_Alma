import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',

  dir: {
    pages: '../pages'
  },

  devtools: {
    enabled: true
  },

  css: ['~/assets/main.css'],

  vite: {
    plugins: [tailwindcss()]
  },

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
