<template>
    <section class="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div class="container mx-auto">
            <div class="max-w-3xl mb-12">
                <p class="text-sm font-semibold uppercase tracking-[0.25em] text-berry mb-3">Honest fit</p>
                <h2 class="text-4xl sm:text-5xl font-extrabold text-gray-900 tracking-tight mb-4">
                    WeBerry isn&rsquo;t right for everyone
                </h2>
                <p class="text-lg text-gray-600 leading-relaxed">
                    We would rather tell you early. A quick check helps us both.
                </p>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div class="p-8 rounded-xl bg-green3/40 border border-green7/40">
                    <h3 class="text-xl font-bold text-gray-900 mb-4">We&rsquo;re a good fit if</h3>
                    <ul class="space-y-3">
                        <li v-for="item in good" :key="item" class="flex items-start gap-2 text-gray-800">
                            <Icon name="heroicons:check-circle" class="w-5 h-5 mt-0.5 text-green10 shrink-0" />
                            <span>{{ item }}</span>
                        </li>
                    </ul>
                </div>
                <div class="p-8 rounded-xl bg-gray-50 border border-gray-200">
                    <h3 class="text-xl font-bold text-gray-900 mb-4">Probably not a fit if</h3>
                    <ul class="space-y-3">
                        <li v-for="item in notGood" :key="item" class="flex items-start gap-2 text-gray-800">
                            <Icon name="heroicons:x-circle" class="w-5 h-5 mt-0.5 text-gray-400 shrink-0" />
                            <span>{{ item }}</span>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
const good = [
    'You have a real problem that AI or automation can help with',
    'You want a long-term partner, not a one-off hand-off',
    'You value clear communication and steady progress',
    'You are ready to share access to your tools and data',
];
const notGood = [
    'You want AI added just to say you have AI',
    'You need the cheapest possible quote above everything else',
    'You are not ready to name someone who can make decisions',
];
</script>
