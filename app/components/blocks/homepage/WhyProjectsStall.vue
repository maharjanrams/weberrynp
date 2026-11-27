<template>
    <section class="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div class="container mx-auto">
            <div class="max-w-3xl mb-12">
                <p class="text-sm font-semibold uppercase tracking-[0.25em] text-berry mb-3">Why we do it differently</p>
                <h2 class="text-4xl sm:text-5xl font-extrabold text-gray-900 tracking-tight mb-4">
                    Most AI projects don&rsquo;t fail because of the model
                </h2>
                <p class="text-lg text-gray-600 leading-relaxed">
                    They stall because nobody planned for the real world. Here are the worries we hear most, and how we handle them.
                </p>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div v-for="item in worries" :key="item.question" class="p-8 rounded-xl bg-gray-50 border border-gray-200">
                    <h3 class="text-xl font-bold text-gray-900 mb-3">{{ item.question }}</h3>
                    <p class="text-gray-600 leading-relaxed">{{ item.answer }}</p>
                </div>
            </div>
            <div class="mt-12 flex flex-col sm:flex-row items-center gap-4">
                <p class="text-lg font-semibold text-gray-900">Sound familiar?</p>
                <NuxtLink to="/#contact" class="bg-gray-800 text-white rounded-full px-8 py-3 font-semibold hover:bg-berry transition-colors">
                    Let&rsquo;s talk it through
                </NuxtLink>
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
const worries = [
    { question: 'What if the demo never reaches production?', answer: 'We design for real traffic, real data and real edge cases from the first week, so what you see is what goes live.' },
    { question: 'What if the AI gets it wrong?', answer: 'Our agents know their limits. They hand over to a person when unsure, and every action is logged so you can review it.' },
    { question: 'What if it doesn’t fit our tools?', answer: 'We connect to the systems you already use (CRM, helpdesk, payments, WhatsApp) instead of asking you to start over.' },
    { question: 'What if we can’t maintain it?', answer: 'You get clear documentation and code you own. We stay on to support and improve it if you want us to.' },
];
</script>
