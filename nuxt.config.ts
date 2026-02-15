export default defineNuxtConfig({
  modules: ['@pinia/nuxt'],
  
  app: {
    head: {
      link: [
        { rel: 'stylesheet', href: 'https://cdn.jsdelivr.net/npm/bulma@0.9.4/css/bulma.min.css' },
        { rel: 'stylesheet', href: 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css' }
      ]
    }
  },
  
  typescript: {
    strict: true,
  },

  devtools: { enabled: true },
})
