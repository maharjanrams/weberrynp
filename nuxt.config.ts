// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  nitro: {
    prerender: { failOnError: false },
  },

  devServer: {
    host: 'localhost', // Or '0.0.0.0' to allow external access
  },

  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxt/content',
    '@nuxt/eslint',
    '@nuxt/fonts',
    '@nuxt/icon',
    '@nuxt/image',
    '@nuxt/scripts',
    '@nuxt/test-utils'
  ],
  runtimeConfig: {
    public: {
      // Cloudflare Turnstile site key (public, safe to commit). NUXT_PUBLIC_TURNSTILE_SITE_KEY overrides it.
      // For local testing without hostnames set up, Cloudflare's always-pass test key is 1x00000000000000000000AA.
      turnstileSiteKey: '0x4AAAAAAGAdVp4iNOhIkdlS',
    },
  },
  ssr: true
})
