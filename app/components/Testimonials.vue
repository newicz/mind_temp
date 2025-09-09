<template>
    <div class="max-w-2xl mx-auto pb-10">
        <h5 class="text-[18px] font-semibold mb-0 text-center text-melon-500">Zdaj się na innych</h5>
        <h2 class="text-[40px] font-semibold mb-4 text-center">Sprawdź co o mnie mówią klienci</h2>
      </div>
      <div class="mx_container pb-10">
        <UCarousel dots loop :autoplay="{ delay: 3500 }" v-slot="{ item }" :items="testimonials" class="max-w-[800px] m-auto" :ui="{ dot: 'bg-melon-500' }">
          <div class="mt-15 w-full h-auto bg-white relative rounded-xl shadow-[0_0_40px_rgba(255,255,255,.25)]">
            <UAvatar :src="item.avatar" class="absolute w-[110px] h-[110px] z-10 top-[-10%] left-[50%] translate-x-[-50%] border-melon-500 border-5" />
            <div class="p-20 pb-0 relative">
              <UIcon class="text-melon-200 text-8xl absolute top-[5%] left-[5%]" name="i-material-symbols-format-quote-rounded" />
              <h1 class="pt-5 w-full text-center text-storm-dust-500 text-2xl font-bold">{{ item.name }}</h1>
              <h5 class="w-full text-center text-melon-500 text-xl font-bold">{{ item.organization }}</h5>
              <p class="p-10 w-full text-center text-storm-dust-500 text-base">{{ item.opinion }}</p>
            </div>
          </div>
        </UCarousel>
      </div>
</template>

<script setup lang="ts">
const testimonials = [
  {
    name: 'Natalia Kapitanowicz',
    organization: 'Clearcode S.A.',
    avatar: 'https://github.com/benjamincanac.png',
    opinion: 'Uczestnictwo w warsztatach mindfulness było dla mnie nowym i bardzo miłym doświadczeniem. Marzena stworzyła atmosferę pełną akceptacji i bezpieczeństwa, co pozwoliło mi całkowicie się zrelaksować i skoncentrować na praktyce.',
  },
  {
    name: 'Marcelina Kustra',
    organization: 'Clearcode S.A.',
    avatar: 'https://github.com/benjamincanac.png',
    opinion: 'Uczestnictwo w warsztatach mindfulness było dla mnie nowym i bardzo miłym doświadczeniem. Marzena stworzyła atmosferę pełną akceptacji i bezpieczeństwa, co pozwoliło mi całkowicie się zrelaksować i skoncentrować na praktyce.',
  },
  {
    name: 'Żaneta Jaskorzyńska',
    organization: 'Uczestniczka warsztatów',
    avatar: 'https://github.com/benjamincanac.png',
    opinion: 'Uczestnictwo w warsztatach mindfulness było dla mnie nowym i bardzo miłym doświadczeniem. Marzena stworzyła atmosferę pełną akceptacji i bezpieczeństwa, co pozwoliło mi całkowicie się zrelaksować i skoncentrować na praktyce.',
  }
]
</script>