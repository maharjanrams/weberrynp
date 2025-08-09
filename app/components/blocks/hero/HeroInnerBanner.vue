<template>
    <section
        class="hero-section relative flex flex-col items-center justify-center min-h-[400px] px-4 sm:px-6 lg:px-8 bg-gray-50 font-inter -mt-[90px]"
        :style="{
            backgroundImage: `url('${background}')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
        }"
    >
        <!-- Main Content -->
        <div class="relative group max-w-4xl w-full text-center rounded-xl px-8 py-1 transition-all duration-500 ease-in-out z[1]">
            <!-- Main Heading -->
            <h1 class="text-5xl uppercase sm:text-5xl lg:text-6xl font-bold text-white mt-10 mb-4 transition-colors duration-500 ease-in-out">
                {{ heading }}
            </h1>
        </div>
    </section>
</template>

<style scoped>
    .hero-section::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background-color: rgba(140, 109, 253, 0.5);
        z-index: 0;
    }
</style>

<script setup lang="ts">
    const props = defineProps<{
        heading: string
        background?: string
    }>()

    // Provide a default background if not passed as prop
    const background = props.background || '/hero-3.jpg'
</script>
