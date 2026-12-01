<template>
    <section
        class="flex flex-col items-center justify-center min-h-screen py-8 px-4 sm:px-6 lg:px-8 bg-gray-50 font-inter -mt-[90px]"
        style="background-image: url('/hero-3.jpg'); background-size: cover; background-position: center;"
    >
        <div class="group max-w-6xl w-full text-center bg-black/45 rounded-xl px-6 py-10 sm:px-12 shadow-lg backdrop-blur-sm">
            <p class="text-sm sm:text-base font-semibold uppercase tracking-[0.25em] text-white/80 mb-5">
                AI engineering studio · Lalitpur, Nepal
            </p>

            <h1 class="text-4xl sm:text-5xl lg:text-7xl font-bold text-white leading-tight mb-6">
                AI that takes action,<br class="hidden sm:block" />
                <span class="text-purple-berry">not just conversation.</span>
            </h1>

            <p class="text-base sm:text-lg text-gray-200 mb-3 max-w-3xl mx-auto">
                We build action-taking support agents, voice AI and backend automation that run in production, and the web and mobile apps around them.
            </p>
            <p class="text-sm sm:text-base text-gray-300 mb-10 max-w-3xl mx-auto">
                Your local AI partner for startups, growing businesses and enterprises across Nepal.
            </p>

            <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
                <NuxtLink to="/#contact" class="bg-purple-berry text-white rounded-full shadow-md hover:bg-purple-berry-hover transition duration-300 text-lg font-semibold px-10 py-4">
                    Contact us
                </NuxtLink>
                <NuxtLink to="/#services" class="border-2 border-white text-white rounded-full hover:bg-white hover:text-gray-900 transition duration-300 text-lg font-semibold px-10 py-4">
                    See what we build
                </NuxtLink>
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
</script>
