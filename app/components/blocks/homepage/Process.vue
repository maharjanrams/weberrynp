<template>
    <section class="py-16 px-4 sm:px-6 lg:px-8 bg-dark-bg-header text-white">
        <div class="container mx-auto">
            <div class="max-w-3xl mb-12">
                <p class="text-sm font-semibold uppercase tracking-[0.25em] text-purple-berry mb-3">How we work</p>
                <h2 class="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4">From first call to a system that runs</h2>
                <p class="text-lg text-gray-300 leading-relaxed">
                    A simple path, so you always know what happens next.
                </p>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div v-for="(step, i) in steps" :key="step.title" class="p-6 rounded-xl bg-white/5 border border-white/10">
                    <p class="text-sm font-bold text-purple-berry tracking-widest mb-3">STEP {{ String(i + 1).padStart(2, '0') }}</p>
                    <h3 class="text-xl font-bold mb-2">{{ step.title }}</h3>
                    <p class="text-gray-300 leading-relaxed">{{ step.text }}</p>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
const steps = [
    { title: 'Discover', text: 'A free call to understand your goals, your customers and where AI can really help.' },
    { title: 'Plan', text: 'We agree on what to build first, how it connects to your tools and how we will measure it.' },
    { title: 'Build', text: 'We build in small steps you can see and try, not one big reveal at the end.' },
    { title: 'Launch and improve', text: 'We take it live, watch how it performs and keep improving it with you.' },
];
</script>
