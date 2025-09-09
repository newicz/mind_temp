export default defineAppConfig({
  modules: ['@nuxt/fonts'],
  fonts: {
    defaults: {
      weights: [100, 200, 300, 400, 500, 600, 700, 800, 900],
    },
  },
  ui: {
    colors: {
      primary: 'melon',
      neutral: 'storm-dust',
    },
    button: {
      defaultVariants: {
        color: 'primary',
        size: 'xl',
        variant: 'solid',
      }
    },
    container: {
      base: 'w-full max-w-(--ui-container) mx-auto px-4 sm:px-6 lg:px-8'
    },
  }
})
