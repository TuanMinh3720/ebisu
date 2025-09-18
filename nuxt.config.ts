// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: [
    '@nuxt/content',
    '@nuxt/eslint',
    '@nuxt/image',
    '@nuxt/scripts',
    '@nuxt/test-utils',
     "@unocss/nuxt",
    '@nuxt/ui'
  ],
  unocss: {
    // cấu hình tuỳ chọn
    presets: [
      require('unocss').presetUno(),
      require('unocss').presetAttributify(),
      require('unocss').presetIcons(),
    ],
  },
})