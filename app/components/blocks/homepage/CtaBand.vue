<template>
    <section class="py-16 px-4 sm:px-6 lg:px-8 bg-purple-berry text-white text-center">
        <div class="container mx-auto max-w-3xl">
            <h2 class="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4">Ready to put AI to work?</h2>
            <p class="text-lg text-white/90 mb-8">
                Tell us what you want to improve and we will tell you honestly what we would do.
            </p>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left mb-10">
                <div v-for="(step, i) in steps" :key="step" class="p-4 rounded-lg bg-white/10">
                    <p class="text-sm font-bold tracking-widest mb-1">{{ i + 1 }}</p>
                    <p>{{ step }}</p>
                </div>
            </div>
            <NuxtLink to="/#contact" class="inline-block bg-white text-gray-900 rounded-full px-10 py-4 text-lg font-semibold hover:bg-gray-100 transition-colors">
                Contact us
            </NuxtLink>
        </div>
    </section>
</template>

<script setup lang="ts">
const steps = ['Tell us about your project below', 'We reply and set up a call', 'We share ideas and next steps, with no obligation'];
</script>
