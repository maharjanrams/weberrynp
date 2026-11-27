<template>
    <section class="py-16 px-4 sm:px-6 lg:px-8 bg-gray-100 m-4 rounded-xl">
        <div class="container mx-auto">
            <div class="max-w-3xl mb-12">
                <p class="text-sm font-semibold uppercase tracking-[0.25em] text-berry mb-3">Who we build for</p>
                <h2 class="text-4xl sm:text-5xl font-extrabold text-gray-900 tracking-tight">Teams of every size</h2>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div v-for="group in groups" :key="group.title" class="p-8 rounded-xl bg-white shadow-md">
                    <h3 class="text-2xl font-bold text-gray-900 mb-3">{{ group.title }}</h3>
                    <p class="text-gray-600 leading-relaxed mb-5">{{ group.text }}</p>
                    <ul class="space-y-2">
                        <li v-for="point in group.points" :key="point" class="flex items-start gap-2 text-gray-700">
                            <Icon name="heroicons:check-circle" class="w-5 h-5 mt-0.5 text-purple-berry shrink-0" />
                            <span>{{ point }}</span>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
const groups = [
    {
        title: 'Startups',
        text: 'Get a first version in front of users fast, with AI that makes a small team feel bigger.',
        points: ['Product and app development', 'AI support from day one', 'A solid base that can grow'],
    },
    {
        title: 'Growing businesses',
        text: 'Answer more customers and handle more work without hiring at the same pace.',
        points: ['Support and voice agents', 'Workflow automation', 'Websites that get found by AI search'],
    },
    {
        title: 'Enterprises',
        text: 'Add AI to the systems you already run, with the privacy and control your team needs.',
        points: ['Private AI infrastructure', 'Backend triage and enrichment', 'Integration with existing tools'],
    },
];
</script>
