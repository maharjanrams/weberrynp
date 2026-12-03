<template>
    <div>
        <HeaderMenu />
        <HeroInnerBanner
            heading="AI-Enhanced Personalization & UX"
            background="/hero-4.jpeg"
        />
        <section class="container mx-auto py-16 px-4 sm:px-6 lg:px-8 font-inter">
            <div class="text-center mb-4">
                <span class="text-indigo-600 uppercase text-sm font-semibold tracking-wide">Adaptive Experiences</span>
            </div>

            <div class="text-center max-w-3xl mx-auto mb-12">
                <h2 class="text-4xl sm:text-5xl font-bold text-berry leading-tight">
                    Static Sites Are Obsolete
                </h2>
            </div>

            <div class="md:flex md:space-x-12">
                <div class="md:w-1/2 mb-8 md:mb-0">
                    <img src="/personalization.jpg"
                        alt="AI-powered personalization"
                        class="rounded-xl shadow-lg w-full h-auto" />
                </div>

                <div class="md:w-1/2 space-y-12">
                    <div>
                        <div class="flex flex-col items-start gap-2">
                            <Icon name="heroicons:magnifying-glass" class="w-16 h-16 text-purple-berry" />
                            <h3 class="text-2xl font-bold text-gray-900 mb-2">Semantic Vector Search</h3>
                        </div>
                        <p class="text-gray-600 text-lg">
                            Replace clunky site search bars with AI-powered semantic search. Users find exactly what they need, even with vague queries. Powered by vector embeddings and understanding intent.
                        </p>
                    </div>

                    <div>
                        <div class="flex flex-col items-start gap-2">
                            <Icon name="heroicons:shopping-cart" class="w-16 h-16 text-purple-berry" />
                            <h3 class="text-2xl font-bold text-gray-900 mb-2">Conversational Shopping</h3>
                        </div>
                        <p class="text-gray-600 text-lg">
                            Deploy AI shopping concierges that ask clarifying questions, understand customer needs, and recommend the exact product they're looking for.
                        </p>
                    </div>

                    <div>
                        <div class="flex flex-col items-start gap-2">
                            <Icon name="heroicons:bolt" class="w-16 h-16 text-purple-berry" />
                            <h3 class="text-2xl font-bold text-gray-900 mb-2">Dynamic & Localized Content</h3>
                        </div>
                        <p class="text-gray-600 text-lg">
                            Real-time content adaptation based on user intent, referral source, and device. Automatic 50+ language translation without maintaining separate sites.
                        </p>
                    </div>
                </div>
            </div>
        </section>

        <hr class="border-gray-300 my-12" />

        <section id="use-cases" class="max-w-6xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
            <div class="text-center mb-12">
                <h2 class="text-4xl font-extrabold text-berry tracking-tight sm:text-5xl">
                    Real Impact, Real Numbers
                </h2>
            </div>

            <div class="grid md:grid-cols-3 gap-8 mt-16">
                <div class="bg-white p-8 rounded-lg shadow-md text-center">
                    <div class="text-4xl font-bold text-purple-berry mb-3">35%</div>
                    <p class="text-gray-600 text-lg">Average increase in conversion rates with personalized search</p>
                </div>

                <div class="bg-white p-8 rounded-lg shadow-md text-center">
                    <div class="text-4xl font-bold text-purple-berry mb-3">50%</div>
                    <p class="text-gray-600 text-lg">Reduction in cart abandonment with AI shopping assistants</p>
                </div>

                <div class="bg-white p-8 rounded-lg shadow-md text-center">
                    <div class="text-4xl font-bold text-purple-berry mb-3">3x</div>
                    <p class="text-gray-600 text-lg">Average order value boost from personalized recommendations</p>
                </div>
            </div>
        </section>

        <section class="bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
            <div class="max-w-6xl mx-auto">
                <h2 class="text-4xl font-extrabold text-berry mb-12 text-center">Use Cases by Industry</h2>
                <div class="grid md:grid-cols-2 gap-8">
                    <div class="bg-white p-8 rounded-lg shadow-md">
                        <h3 class="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                            <Icon name="heroicons:shopping-cart" class="w-8 h-8 text-purple-berry mr-3" />
                            E-Commerce
                        </h3>
                        <ul class="space-y-3 text-gray-600">
                            <li class="flex items-start">
                                <span class="text-purple-berry mr-3">•</span>
                                <span>Semantic product search replacing keyword-based filters</span>
                            </li>
                            <li class="flex items-start">
                                <span class="text-purple-berry mr-3">•</span>
                                <span>AI shopping assistants that understand customer style/needs</span>
                            </li>
                            <li class="flex items-start">
                                <span class="text-purple-berry mr-3">•</span>
                                <span>Intelligent product recommendations based on browse history</span>
                            </li>
                        </ul>
                    </div>

                    <div class="bg-white p-8 rounded-lg shadow-md">
                        <h3 class="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                            <Icon name="heroicons:book-open" class="w-8 h-8 text-purple-berry mr-3" />
                            SaaS & Services
                        </h3>
                        <ul class="space-y-3 text-gray-600">
                            <li class="flex items-start">
                                <span class="text-purple-berry mr-3">•</span>
                                <span>Documentation search powered by semantic understanding</span>
                            </li>
                            <li class="flex items-start">
                                <span class="text-purple-berry mr-3">•</span>
                                <span>Pricing & plan recommendations based on customer needs</span>
                            </li>
                            <li class="flex items-start">
                                <span class="text-purple-berry mr-3">•</span>
                                <span>Personalized onboarding flows for each user segment</span>
                            </li>
                        </ul>
                    </div>

                    <div class="bg-white p-8 rounded-lg shadow-md">
                        <h3 class="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                            <Icon name="heroicons:globe-alt" class="w-8 h-8 text-purple-berry mr-3" />
                            Content & Publishing
                        </h3>
                        <ul class="space-y-3 text-gray-600">
                            <li class="flex items-start">
                                <span class="text-purple-berry mr-3">•</span>
                                <span>AI-powered article recommendations & personalized feeds</span>
                            </li>
                            <li class="flex items-start">
                                <span class="text-purple-berry mr-3">•</span>
                                <span>Auto-translation into 50+ languages</span>
                            </li>
                            <li class="flex items-start">
                                <span class="text-purple-berry mr-3">•</span>
                                <span>Smart content summaries for different audience segments</span>
                            </li>
                        </ul>
                    </div>

                    <div class="bg-white p-8 rounded-lg shadow-md">
                        <h3 class="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                            <Icon name="heroicons:building-storefront" class="w-8 h-8 text-purple-berry mr-3" />
                            Local & Retail
                        </h3>
                        <ul class="space-y-3 text-gray-600">
                            <li class="flex items-start">
                                <span class="text-purple-berry mr-3">•</span>
                                <span>Location-aware personalization & inventory</span>
                            </li>
                            <li class="flex items-start">
                                <span class="text-purple-berry mr-3">•</span>
                                <span>Real-time translation for international visitors</span>
                            </li>
                            <li class="flex items-start">
                                <span class="text-purple-berry mr-3">•</span>
                                <span>Personalized promotions based on user behavior</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>

        <section class="max-w-4xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
            <div class="bg-gradient-to-r from-purple-berry to-indigo-600 text-white p-10 rounded-lg">
                <h2 class="text-3xl font-bold mb-6">Technology Stack</h2>
                <ul class="space-y-3">
                    <li class="flex items-start">
                        <Icon name="heroicons:check" class="w-5 h-5 text-green-300 mr-3 mt-1 flex-shrink-0" />
                        <span>Vector embeddings (OpenAI, Anthropic, or open-source)</span>
                    </li>
                    <li class="flex items-start">
                        <Icon name="heroicons:check" class="w-5 h-5 text-green-300 mr-3 mt-1 flex-shrink-0" />
                        <span>Real-time personalization engines (Segment, Optimizely)</span>
                    </li>
                    <li class="flex items-start">
                        <Icon name="heroicons:check" class="w-5 h-5 text-green-300 mr-3 mt-1 flex-shrink-0" />
                        <span>Multi-language AI translation (Google, Microsoft, Anthropic)</span>
                    </li>
                    <li class="flex items-start">
                        <Icon name="heroicons:check" class="w-5 h-5 text-green-300 mr-3 mt-1 flex-shrink-0" />
                        <span>Analytics & behavior tracking (Mixpanel, Amplitude)</span>
                    </li>
                </ul>
            </div>
        </section>

        <div class="text-center my-16">
            <NuxtLink to="/#contact"
                class="inline-block px-8 py-4 bg-gray-700 text-white font-bold text-lg rounded-full shadow-lg hover:bg-berry transition-colors duration-300">
                See Your Personalization Potential
            </NuxtLink>
        </div>
        <Footer />
    </div>
</template>

<script setup>
import HeaderMenu from '~/components/blocks/global/HeaderMenu.vue';
import HeroInnerBanner from "~/components/blocks/hero/HeroInnerBanner.vue";
import Footer from '~/components/blocks/global/Footer.vue';

usePageSeo({
    title: 'AI-Enhanced UX & Personalization — WeBerry Nepal',
    description: 'Transform static websites into adaptive experiences with semantic vector search, AI shopping assistants, dynamic content, and real-time personalization.',
    keywords: 'AI personalization, semantic search, conversational commerce, dynamic content, AI shopping assistant, adaptive UX, Nepal',
    path: '/services/ai-personalization',
    schema: {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'AI-Enhanced UX & Personalization',
        provider: { '@type': 'Organization', name: 'WeBerry', url: 'https://weberry.com.np' },
        areaServed: 'NP',
        url: 'https://weberry.com.np/services/ai-personalization',
    },
});
</script>
