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
            <template v-for="item in items" :key="item.to || item.label">
              <!-- Parent item with children -->
              <div v-if="item.children" class="flex flex-col">
                <div class="text-lg text-gray-800 font-medium py-2 px-4 rounded-lg">
                  {{ item.label }}
                </div>
                <!-- Children items -->
                <div class="ml-4 flex flex-col gap-1">
                  <NuxtLink
                    v-for="child in item.children"
                    :key="child.to"
                    :to="child.to"
                    class="text-lg text-gray-600 font-medium py-1 px-4 rounded-lg hover:bg-gray-100 transition-colors"
                    @click="isOpen = false"
                    active-class="text-primary bg-primary/10"
                  >
                    {{ child.label }}
                  </NuxtLink>
                </div>
              </div>
              <!-- Regular item without children -->
              <NuxtLink
                v-else
                :to="item.to"
                class="text-lg text-gray-800 font-medium py-2 px-4 rounded-lg hover:bg-gray-100 transition-colors"
                @click="isOpen = false"
                active-class="text-primary bg-primary/10"
              >
                {{ item.label }}
              </NuxtLink>
            </template>
            <UButton to="/" size="xl" icon="i-heroicons-book-open" class="rounded-xl text-sm">Darmowy e-book</UButton>
          </div>
        </template>
      </USlideover>

    </header>
    <div class="page">
      <NuxtPage />
    </div>

    <footer class="bg-[url('/img/footer-bg.png')] bg-cover bg-center bg-blend-luminosity bg-midnight-950 relative after:content-[''] after:absolute after:top-0 after:left-0 after:w-full after:h-full after:bg-midnight-950 after:opacity-80">
      <div class="mx_container relative z-10">
        <div class="absolute top-0 left-[50%] translate-x-[-40%] z-100 p-7 bg-storm-dust-100 rounded-b-xl">
          <img src="/img/logo-center_mlm.svg" alt="Logo" class="h-30" />
        </div>
        <div class="flex flex-col md:flex-row pt-30 pb-20 border-b-1 border-storm-dust-100/10">
          <div class="w-full md:w-1/3">
            <h5 class="text-storm-dust-100 text-xl font-semibold pb-3">Zapisz się do newslettera</h5>
            <form action="">
              <span class="relative">
                <input type="email" name="email" placeholder="Adres email" class="w-[80%] p-5 border-0 bg-white/10 border-storm-dust-300 rounded-xl text-storm-dust-100 text-sm focus:outline-none" />
                <UButton type="submit" class="m-0 p-3 text-center absolute right-[2%] top-[-25%]"><UIcon name="i-material-symbols-arrow-forward" class="size-5" /></UButton>
              </span>
            </form>
          </div>
          <div class="text-right w-full md:w-2/3">
            <h5 class="text-storm-dust-100 text-xl font-semibold">Zostańmy w kontakcie</h5>
            <p class="flex justify-end gap-5 m-0 pt-3">
              <UButton target="_blank" to="https://www.facebook.com/profile.php?id=61553789772126" size="md" class="text-storm-dust-900 bg-storm-dust-300 p-2"><UIcon name="i-basil-facebook-solid" class="size-5" /></UButton>
              <UButton target="_blank" to="https://www.instagram.com/marzena_mindfulness/" size="md" class="text-storm-dust-900 bg-storm-dust-300 p-2"><UIcon name="i-basil-instagram-solid" class="size-5" /></UButton>
              <UButton target="_blank" to="https://www.linkedin.com/in/marzena-%C5%82ukaszewicz-440749118/" size="md" class="text-storm-dust-900 bg-storm-dust-300 p-2"><UIcon name="i-basil-linkedin-solid" class="size-5" /></UButton>
            </p>
          </div>
        </div>
        <div class="flex justify-between m-0 p-5">
          <p class="p-0 m-0 text-storm-dust-400 text-sm">Copyright © 2024 <span class="text-melon-500">Marzena Łukaszewicz</span>. Wszystkie prawa zastrzeżone.</p>
          <p class="p-0 m-0 text-storm-dust-400 text-sm"><ULink to="/polityka-prywatnosci" class="text-storm-dust-400 hover:text-melon-500 transition-all duration-500">Polityka prywatności</ULink></p>
        </div>
      </div>
    </footer>
    
  </UApp>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const isOpen = ref(false)

const items = [
  { label: 'Główna', to: '/' },
  { label: 'O mnie', to: '/o-mnie' },
  { label: 'Blog', to: '/blog' },
  { label: 'Terminarz', to: '/terminarz' },
  { label: 'Czym Jest Mindfulness', to: '/czym-jest-mindfulness' },
  { label: 'Oferta', children: [
    { label: 'Oferta biznesowa', to: '/oferta-biznesowa', description: 'Oferta skierowana dla firm i organizacji, które chcą pomóc swoim pracownikom w zdrowiu i równowadze.' },
    { label: 'Oferta indywidualna', to: '/oferta-indywidualna', description: 'Oferta skierowana dla osób, które chcą zmienić swoje życie i osiągnąć równowagę.' },
  ]},
  { label: 'Kontakt', to: '/kontakt' },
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