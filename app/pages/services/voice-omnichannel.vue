<template>
    <div>
        <HeaderMenu />
        <HeroInnerBanner
            heading="Voice AI & Omnichannel Integration"
            background="/hero-4.jpeg"
        />
        <section class="container mx-auto py-16 px-4 sm:px-6 lg:px-8 font-inter">
            <div class="text-center mb-4">
                <span class="text-indigo-600 uppercase text-sm font-semibold tracking-wide">Always-On Support</span>
            </div>

            <div class="text-center max-w-3xl mx-auto mb-12">
                <h2 class="text-4xl sm:text-5xl font-bold text-berry leading-tight">
                    Your Business Never Sleeps
                </h2>
            </div>

            <div class="md:flex md:space-x-12">
                <div class="md:w-1/2 mb-8 md:mb-0">
                    <img src="/voice-ai.jpg"
                        alt="Voice AI receptionist"
                        class="rounded-xl shadow-lg w-full h-auto" />
                </div>

                <div class="md:w-1/2 space-y-12">
                    <div>
                        <div class="flex flex-col items-start gap-2">
                            <Icon name="heroicons:phone" class="w-16 h-16 text-purple-berry" />
                            <h3 class="text-2xl font-bold text-gray-900 mb-2">24/7 AI Receptionists</h3>
                        </div>
                        <p class="text-gray-600 text-lg">
                            Low-latency voice agents that answer inbound calls, qualify leads, answer FAQs, and book calendar appointments. Never miss a call again—even after hours.
                        </p>
                    </div>

                    <div>
                        <div class="flex flex-col items-start gap-2">
                            <Icon name="heroicons:chat-bubble-left-right" class="w-16 h-16 text-purple-berry" />
                            <h3 class="text-2xl font-bold text-gray-900 mb-2">Unified Social & Messaging</h3>
                        </div>
                        <p class="text-gray-600 text-lg">
                            Connect a single AI brain across your website, WhatsApp Business, Instagram DMs, and social channels. Customer context carries across every touchpoint.
                        </p>
                    </div>

                    <div>
                        <div class="flex flex-col items-start gap-2">
                            <Icon name="heroicons:arrow-path" class="w-16 h-16 text-purple-berry" />
                            <h3 class="text-2xl font-bold text-gray-900 mb-2">Seamless Channel Switching</h3>
                        </div>
                        <p class="text-gray-600 text-lg">
                            Customers can start on WhatsApp, continue via SMS, and hand off to your team on Slack—all while maintaining full conversation history and context.
                        </p>
                    </div>
                </div>
            </div>
        </section>

        <hr class="border-gray-300 my-12" />

        <section id="channels" class="max-w-6xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
            <div class="text-center mb-12">
                <h2 class="text-4xl font-extrabold text-berry tracking-tight sm:text-5xl">
                    Connected Channels
                </h2>
                <p class="mt-4 text-xl text-gray-600 max-w-2xl mx-auto">
                    One AI, infinite touchpoints
                </p>
            </div>

            <div class="grid md:grid-cols-2 gap-12 mt-16">
                <div class="flex flex-col items-center space-y-8 bg-white p-10 rounded-lg shadow-md transition-shadow hover:shadow-lg">
                    <Icon name="heroicons:globe-alt" class="flex-shrink-0 w-16 h-16 text-purple-berry" />
                    <div class="text-center">
                        <h3 class="text-2xl font-semibold text-gray-900">Web Chat</h3>
                        <p class="mt-2 text-gray-600">
                            Embedded on your website, powered by your AI. Visitors get instant, intelligent responses without leaving your site.
                        </p>
                    </div>
                </div>

                <div class="flex flex-col items-center space-y-8 bg-white p-10 rounded-lg shadow-md transition-shadow hover:shadow-lg">
                    <Icon name="heroicons:phone" class="flex-shrink-0 w-16 h-16 text-purple-berry" />
                    <div class="text-center">
                        <h3 class="text-2xl font-semibold text-gray-900">Voice (Phone)</h3>
                        <p class="mt-2 text-gray-600">
                            Incoming calls routed to AI. Handles qualification, FAQs, and appointment booking in natural conversation. Human handoff when needed.
                        </p>
                    </div>
                </div>

                <div class="flex flex-col items-center space-y-8 bg-white p-10 rounded-lg shadow-md transition-shadow hover:shadow-lg">
                    <Icon name="heroicons:chat-bubble" class="flex-shrink-0 w-16 h-16 text-purple-berry" />
                    <div class="text-center">
                        <h3 class="text-2xl font-semibold text-gray-900">WhatsApp Business</h3>
                        <p class="mt-2 text-gray-600">
                            Customers message you directly on WhatsApp. AI responds instantly, sends media, and escalates to human agents seamlessly.
                        </p>
                    </div>
                </div>

                <div class="flex flex-col items-center space-y-8 bg-white p-10 rounded-lg shadow-md transition-shadow hover:shadow-lg">
                    <Icon name="heroicons:envelope" class="flex-shrink-0 w-16 h-16 text-purple-berry" />
                    <div class="text-center">
                        <h3 class="text-2xl font-semibold text-gray-900">SMS & Email</h3>
                        <p class="mt-2 text-gray-600">
                            AI-powered responses to SMS inquiries and email tickets. Auto-drafted replies reviewed by humans, cutting response time by 80%.
                        </p>
                    </div>
                </div>

                <div class="flex flex-col items-center space-y-8 bg-white p-10 rounded-lg shadow-md transition-shadow hover:shadow-lg">
                    <Icon name="heroicons:heart" class="flex-shrink-0 w-16 h-16 text-purple-berry" />
                    <div class="text-center">
                        <h3 class="text-2xl font-semibold text-gray-900">Social DMs</h3>
                        <p class="mt-2 text-gray-600">
                            Instagram, Facebook, and LinkedIn DMs handled by the same AI brain. Qualified leads routed to your sales team instantly.
                        </p>
                    </div>
                </div>

                <div class="flex flex-col items-center space-y-8 bg-white p-10 rounded-lg shadow-md transition-shadow hover:shadow-lg">
                    <Icon name="heroicons:check-circle" class="flex-shrink-0 w-16 h-16 text-purple-berry" />
                    <div class="text-center">
                        <h3 class="text-2xl font-semibold text-gray-900">Team Handoff (Slack)</h3>
                        <p class="mt-2 text-gray-600">
                            Complex issues escalate to Slack with full context. Your team replies directly—customer sees the conversation continue naturally.
                        </p>
                    </div>
                </div>
            </div>
        </section>

        <section class="bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
            <div class="max-w-4xl mx-auto">
                <h2 class="text-4xl font-extrabold text-berry mb-6 text-center">Customer Availability, Your Peace of Mind</h2>
                <div class="bg-white p-10 rounded-lg shadow-md mt-8">
                    <div class="grid md:grid-cols-3 gap-8 text-center">
                        <div>
                            <div class="text-4xl font-bold text-purple-berry mb-2">24/7</div>
                            <p class="text-gray-600">Always-on support across all channels</p>
                        </div>
                        <div>
                            <div class="text-4xl font-bold text-purple-berry mb-2">&lt;2s</div>
                            <p class="text-gray-600">Average response time for voice & chat</p>
                        </div>
                        <div>
                            <div class="text-4xl font-bold text-purple-berry mb-2">+60%</div>
                            <p class="text-gray-600">Reduction in support ticket volume</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <div class="text-center my-16">
            <NuxtLink to="/#contact"
                class="inline-block px-8 py-4 bg-gray-700 text-white font-bold text-lg rounded-full shadow-lg hover:bg-berry transition-colors duration-300">
                Get Your AI Receptionist Demo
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
    title: 'Voice AI & Omnichannel Integration — WeBerry Nepal',
    description: 'Deploy 24/7 AI receptionists that answer calls, qualify leads, and book appointments—plus unified messaging across web, WhatsApp, SMS, email, and social.',
    keywords: 'voice AI, AI receptionist, phone automation, omnichannel AI, WhatsApp automation, SMS automation, Nepal',
    path: '/services/voice-omnichannel',
    schema: {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Voice AI & Omnichannel Integration',
        provider: { '@type': 'Organization', name: 'WeBerry', url: 'https://weberry.com.np' },
        areaServed: 'NP',
        url: 'https://weberry.com.np/services/voice-omnichannel',
    },
});
</script>
