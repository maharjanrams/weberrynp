<template>
    <section class="py-10 px-4 sm:px-6 lg:px-8 bg-white">
        <div class="container mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div v-for="item in items" :key="item.title" class="flex flex-col items-center text-center p-6 rounded-xl bg-gray-50">
                <Icon :name="item.icon" class="w-10 h-10 text-purple-berry mb-3" />
                <p class="text-lg font-bold text-gray-900">{{ item.title }}</p>
                <p class="text-sm text-gray-600 mt-1">{{ item.text }}</p>
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
const items = [
    { icon: 'heroicons:map-pin', title: 'Based in Lalitpur', text: 'Our engineering team works from Nepal' },
    { icon: 'heroicons:building-office-2', title: 'Serving Nepal', text: 'Startups, businesses and enterprises across Nepal' },
    { icon: 'heroicons:sparkles', title: 'AI-first', text: 'Agents, voice, RAG and automation are our daily work' },
    { icon: 'heroicons:rocket-launch', title: 'Built for production', text: 'We ship systems that keep running after launch' },
];
</script>
