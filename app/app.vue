<template>
  <UApp>
    <header class="flex items-center bg-white fixed justify-between z-50 top-0 left-0 right-0 m-auto max-w-7xl pl-10 pr-10 md:h-[100px]">
      <NuxtLink to="/" class="font-bold text-lg py-4 mr-15">
        <img src="/img/ml_logo_xl.svg" alt="Logo" class="h-10" />
      </NuxtLink>

      <UNavigationMenu :items="items" variant="link" class=" justify-center hidden md:flex" />

      <UButton to="/" size="xl" icon="i-heroicons-book-open" class="rounded-xl md:text-xs sm:text-xs hidden md:flex">Darmowy e-book</UButton>

      <USlideover v-model:open="isOpen" side="right" class="md:hidden">
        <UButton
          icon="i-heroicons-bars-3"
          variant="ghost"
          class="md:hidden"
          @click="isOpen = true"
          aria-label="Open menu"
        />

        <template #content>
          <NuxtLink to="/" class="font-bold text-lg p-4">
            <img src="/img/ml_logo_xl.svg" alt="Logo" class="h-10" />
          </NuxtLink>

          <div class="p-4 flex flex-col gap-2">
            <NuxtLink
              v-for="item in items"
              :key="item.to"
              :to="item.to"
              class="text-lg text-gray-800 font-medium py-2 px-4 rounded-lg hover:bg-gray-100 transition-colors"
              @click="isOpen = false"
              active-class="text-primary bg-primary/10"
            >
              {{ item.label }}
            </NuxtLink>
            <UButton to="/" size="xl" icon="i-heroicons-book-open" class="rounded-xl text-sm">Darmowy e-book</UButton>
          </div>
        </template>
      </USlideover>

    </header>
    <div class="page">
      <NuxtPage />
    </div>
    
  </UApp>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const isOpen = ref(false)
const links = [
  { label: 'Główna', to: '/' },
  { label: 'O mnie', to: '/test' },
  { label: 'Blog', to: '/ui' },
  { label: 'Terminarz', to: '/' },
  { label: 'Czym Jest Mindfulness', to: '/test' },
  { label: 'Oferta', to: '/ui' },
  { label: 'Kontakt', to: '/' },
]

const items = [
  { label: 'Główna', to: '/' },
  { label: 'O mnie', to: '/test' },
  { label: 'Blog', to: '/ui' },
  { label: 'Terminarz', to: '/' },
  { label: 'Czym Jest Mindfulness', to: '/test' },
  { label: 'Oferta', to: '/ui' },
  { label: 'Kontakt', to: '/' },
]

useHead({
  title: 'Main page',
})
</script>

<style scoped>
.main-navigation {
  height: 100px;
}

.page {
  margin-top: 100px;
}
</style>