<template>
  <div class="py-16 md:py-24 bg-stone-100 dark:bg-gray-900 overflow-hidden relative">
    <div class="container mx-auto px-4 text-center">
      <!-- Updated Title -->
      <h2 class="text-xl md:text-2xl font-semibold mb-4 text-gray-800 dark:text-gray-200">
        Our AI & Technology Stack
      </h2>
      <!-- Description -->
      <p class="mb-4 text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
        Cutting-edge AI technologies for RAG, voice agents, omnichannel automation, and intelligent backends
      </p>
      <p class="mb-12 text-sm text-gray-500 dark:text-gray-500 max-w-2xl mx-auto">
        Combined with industry-leading platforms and frameworks to deliver robust, scalable, and innovative digital solutions
      </p>

      <!-- Vue3 Carousel -->
      <Carousel :items-to-show="6" :wrap-around="true" :autoplay="2000" class="max-w-6xl mx-auto">
        <Slide v-for="(logo, index) in logos" :key="index">
          <div class="flex flex-col items-center justify-center h-28 px-2">
            <img
              :src="logo.src"
              :alt="logo.alt"
              class="w-16 h-16 object-contain transition-all duration-300"
            />
            <span class="mt-2 text-xs font-medium text-gray-600 dark:text-gray-400 truncate max-w-full">
              {{ logo.alt }}
            </span>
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
    // AI & LLM Providers
    { src: "/techstack/claude.svg", alt: "Anthropic Claude" },
    { src: "/techstack/openai.svg", alt: "OpenAI" },
    { src: "/techstack/gemini.svg", alt: "Google Gemini" },
    { src: "/techstack/langchain.svg", alt: "LangChain" },
    { src: "/techstack/llamaindex.svg", alt: "LlamaIndex" },

    // Vector & RAG Databases
    { src: "/techstack/pinecone.svg", alt: "Pinecone" },
    { src: "/techstack/weaviate.svg", alt: "Weaviate" },
    { src: "/techstack/supabase.svg", alt: "Supabase" },

    // Voice AI & Integration
    { src: "/techstack/elevenlabs.svg", alt: "ElevenLabs" },

    // Workflow & Automation
    { src: "/techstack/zapier.svg", alt: "Zapier" },
    { src: "/techstack/make.svg", alt: "Make" },
    { src: "/techstack/n8n.svg", alt: "n8n" },

    // Frontend Frameworks
    { src: "/techstack/vuejs.png", alt: "Vue.js" },
    { src: "/techstack/nuxtjs.png", alt: "Nuxt.js" },
    { src: "/techstack/react.png", alt: "React.js" },
    { src: "/techstack/nextjs.png", alt: "Next.js" },
    { src: "/techstack/typescript.svg", alt: "TypeScript" },

    // Backend & Languages
    { src: "/techstack/python.png", alt: "Python" },
    { src: "/techstack/nodejs.svg", alt: "Node.js" },
    { src: "/techstack/laravel.png", alt: "Laravel" },

    // Databases
    { src: "/techstack/postgresql.svg", alt: "PostgreSQL" },
    { src: "/techstack/mongodb.svg", alt: "MongoDB" },

    // E-Commerce & Platforms
    { src: "/techstack/shopify.png", alt: "Shopify" },
    { src: "/techstack/wordpress.png", alt: "WordPress" },

    // Infrastructure & Deployment
    { src: "/techstack/aws.png", alt: "AWS" },
    { src: "/techstack/vercel.svg", alt: "Vercel" },
    { src: "/techstack/cloudflare.png", alt: "Cloudflare" },
    { src: "/techstack/stripe.svg", alt: "Stripe" },
    { src: "/techstack/slack.svg", alt: "Slack" },
    ];
</script>

<style scoped>
/* You can add custom styles here if needed */
</style>
