<template>
    <div>
        <HeaderMenu />
        <HeroInnerBanner
            heading="AI Discoverability (GEO)"
            background="/hero-4.jpeg"
        />
        <section class="container mx-auto py-16 px-4 sm:px-6 lg:px-8 font-inter">
            <div class="text-center mb-4">
                <span class="text-indigo-600 uppercase text-sm font-semibold tracking-wide">The Next Search Frontier</span>
            </div>

            <div class="text-center max-w-3xl mx-auto mb-12">
                <h2 class="text-4xl sm:text-5xl font-bold text-berry leading-tight">
                    Get Found by AI Search Engines
                </h2>
            </div>

            <div class="md:flex md:space-x-12">
                <div class="md:w-1/2 mb-8 md:mb-0">
                    <img src="/ai-search.jpg"
                        alt="AI search optimization"
                        class="rounded-xl shadow-lg w-full h-auto" />
                </div>

                <div class="md:w-1/2 space-y-12">
                    <div>
                        <div class="flex flex-col items-start gap-2">
                            <Icon name="heroicons:document-text" class="w-16 h-16 text-purple-berry" />
                            <h3 class="text-2xl font-bold text-gray-900 mb-2">llms.txt Architecture</h3>
                        </div>
                        <p class="text-gray-600 text-lg">
                            Purpose-built files and structured markup that make it effortless for AI crawlers to understand your products, pricing, and policies accurately. No hallucinations, just facts.
                        </p>
                    </div>

                    <div>
                        <div class="flex flex-col items-start gap-2">
                            <Icon name="heroicons:sparkles" class="w-16 h-16 text-purple-berry" />
                            <h3 class="text-2xl font-bold text-gray-900 mb-2">Strategic Content Architecture</h3>
                        </div>
                        <p class="text-gray-600 text-lg">
                            Semantic HTML, Schema.org markup, and deep structured data ensure your content is indexed correctly and cited prominently in AI-generated summaries.
                        </p>
                    </div>

                    <div>
                        <div class="flex flex-col items-start gap-2">
                            <Icon name="heroicons:chart-bar" class="w-16 h-16 text-purple-berry" />
                            <h3 class="text-2xl font-bold text-gray-900 mb-2">AI Citation & Visibility Audits</h3>
                        </div>
                        <p class="text-gray-600 text-lg">
                            We test how ChatGPT, Perplexity, Google AI Overviews, and Claude describe your brand vs. competitors. Then we restructure your site to capture AI-referred traffic.
                        </p>
                    </div>
                </div>
            </div>
        </section>

        <hr class="border-gray-300 my-12" />

        <section id="why-geo" class="max-w-6xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
            <div class="text-center mb-12">
                <h2 class="text-4xl font-extrabold text-berry tracking-tight sm:text-5xl">
                    Why AI Discoverability Matters
                </h2>
                <p class="mt-4 text-xl text-gray-600 max-w-2xl mx-auto">
                    Traditional SEO is becoming commoditized. AI search is the new frontier.
                </p>
            </div>

            <div class="grid md:grid-cols-2 gap-12 mt-16">
                <div class="flex flex-col items-center space-y-8 bg-white p-10 rounded-lg shadow-md transition-shadow hover:shadow-lg">
                    <Icon name="heroicons:trending-up" class="flex-shrink-0 w-16 h-16 text-purple-berry" />
                    <div class="text-center">
                        <h3 class="text-2xl font-semibold text-gray-900">The Shift is Happening Now</h3>
                        <p class="mt-2 text-gray-600">
                            ChatGPT, Perplexity, Google AI Overviews, and Claude are becoming primary search interfaces for millions. If your brand isn't optimized for AI, you're invisible to them.
                        </p>
                    </div>
                </div>

                <div class="flex flex-col items-center space-y-8 bg-white p-10 rounded-lg shadow-md transition-shadow hover:shadow-lg">
                    <Icon name="heroicons:shield-check" class="flex-shrink-0 w-16 h-16 text-purple-berry" />
                    <div class="text-center">
                        <h3 class="text-2xl font-semibold text-gray-900">Accuracy Matters</h3>
                        <p class="mt-2 text-gray-600">
                            Poorly optimized sites get hallucinated or misrepresented in AI summaries. Our GEO strategy ensures accurate representation and direct citations to your site.
                        </p>
                    </div>
                </div>

                <div class="flex flex-col items-center space-y-8 bg-white p-10 rounded-lg shadow-md transition-shadow hover:shadow-lg">
                    <Icon name="heroicons:bolt" class="flex-shrink-0 w-16 h-16 text-purple-berry" />
                    <div class="text-center">
                        <h3 class="text-2xl font-semibold text-gray-900">First-Mover Advantage</h3>
                        <p class="mt-2 text-gray-600">
                            Most businesses haven't even heard of GEO yet. Early adoption positions you as the authority in your space within AI search results.
                        </p>
                    </div>
                </div>

                <div class="flex flex-col items-center space-y-8 bg-white p-10 rounded-lg shadow-md transition-shadow hover:shadow-lg">
                    <Icon name="heroicons:arrow-up-right" class="flex-shrink-0 w-16 h-16 text-purple-berry" />
                    <div class="text-center">
                        <h3 class="text-2xl font-semibold text-gray-900">Direct Traffic Generation</h3>
                        <p class="mt-2 text-gray-600">
                            When an AI mentions your brand and links to your site within its response, you get high-intent, qualified traffic with zero ad spend.
                        </p>
                    </div>
                </div>
            </div>
        </section>

        <section class="bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
            <div class="max-w-4xl mx-auto text-center">
                <h2 class="text-4xl font-extrabold text-berry mb-6">Our GEO Service Process</h2>
                <div class="grid md:grid-cols-3 gap-8 mt-12">
                    <div class="bg-white p-8 rounded-lg shadow-md">
                        <div class="text-purple-berry font-bold text-3xl mb-4">1</div>
                        <h3 class="text-xl font-bold text-gray-900 mb-4">AI Citation Audit</h3>
                        <p class="text-gray-600">
                            We test how ChatGPT, Perplexity, Google, and Claude currently describe your brand, products, and services.
                        </p>
                    </div>

                    <div class="bg-white p-8 rounded-lg shadow-md">
                        <div class="text-purple-berry font-bold text-3xl mb-4">2</div>
                        <h3 class="text-xl font-bold text-gray-900 mb-4">Content Architecture</h3>
                        <p class="text-gray-600">
                            We restructure your site's content, metadata, and schema markup to be AI-friendly and accurate.
                        </p>
                    </div>

                    <div class="bg-white p-8 rounded-lg shadow-md border-2 border-purple-berry">
                        <div class="text-purple-berry font-bold text-3xl mb-4">3</div>
                        <h3 class="text-xl font-bold text-gray-900 mb-4">Ongoing Optimization</h3>
                        <p class="text-gray-600">
                            Continuous monitoring and testing as AI search engines evolve, ensuring your position strengthens over time.
                        </p>
                    </div>
                </div>
            </div>
        </section>

        <section class="max-w-4xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
            <div class="bg-blue-50 border-l-4 border-purple-berry p-8 rounded">
                <h3 class="text-2xl font-bold text-gray-900 mb-4">Included in GEO Audit</h3>
                <ul class="space-y-3 text-gray-700">
                    <li class="flex items-start">
                        <Icon name="heroicons:check" class="w-5 h-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
                        <span>llms.txt file creation & optimization</span>
                    </li>
                    <li class="flex items-start">
                        <Icon name="heroicons:check" class="w-5 h-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
                        <span>Schema.org markup audit & implementation</span>
                    </li>
                    <li class="flex items-start">
                        <Icon name="heroicons:check" class="w-5 h-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
                        <span>AI brand perception testing (5 major LLMs)</span>
                    </li>
                    <li class="flex items-start">
                        <Icon name="heroicons:check" class="w-5 h-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
                        <span>Competitor analysis in AI search</span>
                    </li>
                    <li class="flex items-start">
                        <Icon name="heroicons:check" class="w-5 h-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
                        <span>Content restructuring recommendations</span>
                    </li>
                </ul>
                <p class="text-purple-berry font-bold text-lg mt-6">$2,000 – $5,000</p>
            </div>
        </section>

        <div class="text-center my-16">
            <NuxtLink to="/#contact"
                class="inline-block px-8 py-4 bg-gray-700 text-white font-bold text-lg rounded-full shadow-lg hover:bg-berry transition-colors duration-300">
                Get Your AI Discoverability Audit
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
    title: 'AI Discoverability (GEO) & LLM Optimization — WeBerry Nepal',
    description: 'Optimize your brand for AI search engines with structured data, Schema.org markup, and llms.txt architecture so ChatGPT, Perplexity, and Google AI Overviews cite your business.',
    keywords: 'AI discoverability, GEO, generative engine optimization, llms.txt, schema.org, ChatGPT optimization, Perplexity AI, Google AI Overviews, Nepal',
    path: '/services/ai-discoverability',
    schema: {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'AI Discoverability (GEO) & LLM Optimization',
        provider: { '@type': 'Organization', name: 'WeBerry', url: 'https://weberry.com.np' },
        areaServed: 'NP',
        url: 'https://weberry.com.np/services/ai-discoverability',
    },
});
</script>
