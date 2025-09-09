<template>
    <section class="py-20 pb-20 bg-midnight-950">
      <div class="mx_container flex md:lg:flex-row flex-col">
        <div class="w-full p-20">
          <h1 class="text-4xl font-semibold text-white">Odezwij się</h1>
          <p class="text-storm-dust-300 text-base pt-5">Serdecznie zapraszam do kontaktu mailowego, telefonicznego lub przez portale społecznościowe.</p>
          <p class="flex items-center gap-5 mb-3"><UIcon name="i-material-symbols-call" class="size-7 hidden sm:md:lg:inline-block" /> <ULink to="tel:+48509400482" class="text-melon-500">+48 509 400 400</ULink></p>
          <p class="flex items-center gap-5 mb-10"><UIcon name="i-material-symbols-mail" class="size-7 hidden sm:md:lg:inline-block" /> <ULink to="mailto:kontakt@marzenalukaszewicz.pl" class="text-melon-500">kontakt@marzenalukaszewicz.pl</ULink></p>
          <p class="text-base font-semibold text-white mb-3">Portale społecznościowe:</p>
          <p class="flex items-center gap-5 m-0">
            <UButton target="_blank" to="https://www.facebook.com/profile.php?id=61553789772126" size="md" class="text-storm-dust-900 bg-storm-dust-300 p-2"><UIcon name="i-basil-facebook-solid" class="size-5" /></UButton>
            <UButton target="_blank" to="https://www.instagram.com/marzena_mindfulness/" size="md" class="text-storm-dust-900 bg-storm-dust-300 p-2"><UIcon name="i-basil-instagram-solid" class="size-5" /></UButton>
            <UButton target="_blank" to="https://www.linkedin.com/in/marzena-%C5%82ukaszewicz-440749118/" size="md" class="text-storm-dust-900 bg-storm-dust-300 p-2"><UIcon name="i-basil-linkedin-solid" class="size-5" /></UButton>
          </p>
        </div>
        <div class="w-full">
          <div class="bg-white rounded-xl p-10">
            <h1 class="text-4xl font-semibold">Napisz do mnie</h1>
            <p class="pt-5 text-base text-storm-dust-400">Wypełnij formularz, a ja odezwę się do Ciebie najszybciej jak to możliwe.</p>
            <form action="" @submit="sendMQL" class="flex flex-wrap gap-5">
              <input type="text" name="name" placeholder="Imię i nazwisko" />
              <input type="email" name="email" placeholder="Adres email" />
              <textarea name="message" id="message" placeholder="Wiadomość" class="w-full p-3 border-0 border-b-1 text-storm-dust-500 text-sm h-[200px] resize-none focus:outline-none focus:border-melon-500"></textarea>
              <div class="w-full flex justify-end">
                <UButton type="submit" class="pt-3 px-20 text-center">Wyślij</UButton>
              </div>

            </form>
            <p class="pt-10 text-storm-dust-300 text-xs m-0">Twoje dane będą przetwarzane przez Mirati Marzena Łukaszewicz, więcej informacji znajdziesz <ULink to="/">tutaj</ULink></p>
          </div>
        </div>
      </div>
    </section>
</template>

<script setup lang="ts">
const state = reactive({
  name: undefined,
  email: undefined,
})

async function sendMQL(event: Event) {
  console.log('Sent: ')
}
</script>