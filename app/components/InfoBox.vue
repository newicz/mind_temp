<template>
    <div class="group w-full">
        <div class="w-full h-full bg-white border-2 border-melon-500 rounded-md px-8 py-7 grid grid-cols-[80%_20%] gap-2 z-10">
            <div>
                <h3 class="text-xl font-semibold mb-2">{{ title }}</h3>
                <p class="p-0 m-0 text-sm text-storm-dust-400 leading-5.5"><slot /></p>
            </div>
            <div class="flex justify-end items-center" v-if="icon">
                <UIcon :name="icon" class="w-[70%] h-full text-melon-500 group-hover:animate-wiggle" />
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
defineProps({
    title: {
        type: String,
        required: true
    },
    icon: {
        type: String,
        required: false
    }
})
</script>