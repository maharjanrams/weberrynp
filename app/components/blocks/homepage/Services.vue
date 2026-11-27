<template>
    <section id="services" class="py-16 bg-gray-100 m-4 rounded-xl">
        <div class="container mx-auto px-4 sm:px-6 lg:px-8">
            <div class="max-w-3xl mb-12">
                <p class="text-sm font-semibold uppercase tracking-[0.25em] text-berry mb-3">What we build</p>
                <h2 class="text-4xl sm:text-5xl font-extrabold text-gray-900 tracking-tight mb-4">
                    <span class="block text-8xl sm:text-9xl lg:text-[11rem] font-black leading-none text-purple-berry">6</span>
                    service lines, one team
                </h2>
                <p class="text-lg text-gray-600 leading-relaxed">
                    From a first idea to a system running in production. Start with one service or bring us in across the whole product.
                </p>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div
                    v-for="(service, i) in services"
                    :key="service.title"
                    class="flex flex-col p-8 bg-white rounded-xl shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                    <div class="flex items-start justify-between mb-4">
                        <span class="text-7xl sm:text-8xl font-black leading-none text-purple-berry">{{ String(i + 1).padStart(2, '0') }}</span>
                        <Icon :name="service.icon" class="w-9 h-9 text-purple-berry" />
                    </div>
                    <h3 class="text-xl font-bold text-gray-900 mb-3">{{ service.title }}</h3>
                    <p class="text-gray-600 leading-relaxed mb-5">{{ service.text }}</p>

                    <ul v-if="service.links" class="mb-6 space-y-1.5 grow">
                        <li v-for="link in service.links" :key="link.to">
                            <NuxtLink :to="link.to" class="text-sm font-semibold text-gray-700 hover:text-berry transition-colors">
                                {{ link.label }} &rarr;
                            </NuxtLink>
                        </li>
                    </ul>
                    <div v-else class="grow" />

                    <NuxtLink :to="service.cta.to" class="font-semibold text-gray-900 hover:text-berry transition-colors">
                        {{ service.cta.label }} &rarr;
                    </NuxtLink>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
import { serviceLines as services } from '~/data/serviceLines';
</script>
