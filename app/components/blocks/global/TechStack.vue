<template>
  <div class="py-16 md:py-24 bg-stone-100 dark:bg-gray-900 overflow-hidden relative">
    <div class="container mx-auto px-4 text-center">
      <!-- Updated Title -->
      <h2 class="text-xl md:text-2xl font-semibold mb-4 text-gray-800 dark:text-gray-200">
        Our Technology Stack
      </h2>
      <!-- Description -->
      <p class="mb-12 text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
        We leverage industry-leading platforms and frameworks to deliver robust, scalable, and innovative
        digital solutions for our clients.
      </p>

      <!-- Vue3 Carousel -->
      <Carousel :items-to-show="5" :wrap-around="true" :autoplay="2000" class="max-w-5xl mx-auto">
        <Slide v-for="(logo, index) in logos" :key="index">
          <div class="flex items-center justify-center h-24">
            <img
              :src="logo.src"
              :alt="logo.alt"
              class="max-h-16 w-full object-contain filter grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
            />
          </div>
        </Slide>
      </Carousel>
    </div>
  </div>
</template>

<script setup lang="ts">
    // Import Carousel components from vue3-carousel
    import { Carousel, Slide } from 'vue3-carousel'
    import 'vue3-carousel/dist/carousel.css'

    type Logo = {
    src: string;
    alt: string;
    };

    const logos: Logo[] = [
    { src: "/techstack/wordpress.png", alt: "WordPress" },
    { src: "/techstack/shopify.png", alt: "Shopify" },
    { src: "/techstack/wix.png", alt: "Wix" },
    { src: "/techstack/cloudflare.png", alt: "Cloudflare" },
    { src: "/techstack/aws.png", alt: "AWS" },
    { src: "/techstack/php.png", alt: "PHP" },
    { src: "/techstack/laravel.png", alt: "Laravel" },
    { src: "/techstack/python.png", alt: "Python" },
    { src: "/techstack/vuejs.png", alt: "Vue.js" },
    { src: "/techstack/nuxtjs.png", alt: "Nuxt.js" },
    { src: "/techstack/reactjs.png", alt: "React.js" },
    { src: "/techstack/nextjs.png", alt: "Next.js" },
    { src: "/techstack/reactnative.png", alt: "React Native" },
    { src: "/techstack/javascript.png", alt: "JavaScript" },
    { src: "/techstack/ai.png", alt: "AI" },
    ];
</script>

<style scoped>
/* You can add custom styles here if needed */
</style>
