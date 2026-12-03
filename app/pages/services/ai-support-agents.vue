<template>
    <div>
        <HeaderMenu />
        <HeroInnerBanner
            heading="Action-Taking AI Support Agents"
            background="/hero-4.jpeg"
        />
        <section class="container mx-auto py-16 px-4 sm:px-6 lg:px-8 font-inter">
            <div class="text-center mb-4">
                <span class="text-indigo-600 uppercase text-sm font-semibold tracking-wide">Next-Generation Support</span>
            </div>

            <div class="text-center max-w-3xl mx-auto mb-12">
                <h2 class="text-4xl sm:text-5xl font-bold text-berry leading-tight">
                    Beyond Chatbots: AI That Takes Action
                </h2>
            </div>

            <div class="md:flex md:space-x-12">
                <div class="md:w-1/2 mb-8 md:mb-0">
                    <img src="/ai-support.jpg"
                        alt="AI support agent interface"
                        class="rounded-xl shadow-lg w-full h-auto" />
                </div>

                <div class="md:w-1/2 space-y-12">
                    <div>
                        <div class="flex flex-col items-start gap-2">
                            <Icon name="heroicons:sparkles-solid" class="w-16 h-16 text-purple-berry" />
                            <h3 class="text-2xl font-bold text-gray-900 mb-2">RAG-Grounded Knowledge Assistants</h3>
                        </div>
                        <p class="text-gray-600 text-lg">
                            Custom chat widgets trained exclusively on your approved website pages, PDFs, policies, and product catalogs. Eliminates hallucinations and ensures accuracy at scale.
                        </p>
                    </div>

                    <div>
                        <div class="flex flex-col items-start gap-2">
                            <Icon name="heroicons:cog-8-tooth" class="w-16 h-16 text-purple-berry" />
                            <h3 class="text-2xl font-bold text-gray-900 mb-2">Transactional AI Actions</h3>
                        </div>
                        <p class="text-gray-600 text-lg">
                            Integrate directly with Shopify, Stripe, Salesforce, HubSpot, and booking calendars. The AI doesn't just answer—it processes refunds, checks order statuses, updates subscriptions, and books appointments.
                        </p>
                    </div>

                    <div>
                        <div class="flex flex-col items-start gap-2">
                            <Icon name="heroicons:arrow-right-on-rectangle" class="w-16 h-16 text-purple-berry" />
                            <h3 class="text-2xl font-bold text-gray-900 mb-2">Smart Human Handoff</h3>
                        </div>
                        <p class="text-gray-600 text-lg">
                            Intelligent escalation rules pass full conversation context, sentiment analysis, and drafted replies to human agents in Zendesk, Intercom, or Slack when complexity demands a human touch.
                        </p>
                    </div>
                </div>
            </div>
        </section>

        <hr class="border-gray-300 my-12" />

        <section id="use-cases" class="max-w-6xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
            <div class="text-center mb-12">
                <h2 class="text-4xl font-extrabold text-berry tracking-tight sm:text-5xl">
                    Real-World Use Cases
                </h2>
                <p class="mt-4 text-xl text-gray-600 max-w-2xl mx-auto">
                    See how agentic AI transforms customer support across industries
                </p>
            </div>

            <div class="grid md:grid-cols-2 gap-12 mt-16">
                <div class="flex flex-col items-center space-y-8 bg-white p-10 rounded-lg shadow-md transition-shadow hover:shadow-lg">
                    <Icon name="heroicons:shopping-cart" class="flex-shrink-0 w-16 h-16 text-purple-berry" />
                    <div class="text-center">
                        <h3 class="text-2xl font-semibold text-gray-900">E-Commerce</h3>
                        <p class="mt-2 text-gray-600">
                            Customers ask "Where's my order?" AI checks status instantly, processes returns, issues refunds, and follows up—24/7, without human intervention.
                        </p>
                    </div>
                </div>

                <div class="flex flex-col items-center space-y-8 bg-white p-10 rounded-lg shadow-md transition-shadow hover:shadow-lg">
                    <Icon name="heroicons:calendar" class="flex-shrink-0 w-16 h-16 text-purple-berry" />
                    <div class="text-center">
                        <h3 class="text-2xl font-semibold text-gray-900">Service Businesses</h3>
                        <p class="mt-2 text-gray-600">
                            "Can I book an appointment?" AI checks availability, confirms the booking, sends reminders, and even reschedules if needed—no back-and-forth emails.
                        </p>
                    </div>
                </div>

                <div class="flex flex-col items-center space-y-8 bg-white p-10 rounded-lg shadow-md transition-shadow hover:shadow-lg">
                    <Icon name="heroicons:credit-card" class="flex-shrink-0 w-16 h-16 text-purple-berry" />
                    <div class="text-center">
                        <h3 class="text-2xl font-semibold text-gray-900">SaaS & Subscriptions</h3>
                        <p class="mt-2 text-gray-600">
                            Customers facing billing issues or cancellation requests get instant resolution. AI updates subscriptions, applies discounts, and re-engages at risk users intelligently.
                        </p>
                    </div>
                </div>

                <div class="flex flex-col items-center space-y-8 bg-white p-10 rounded-lg shadow-md transition-shadow hover:shadow-lg">
                    <Icon name="heroicons:question-mark-circle" class="flex-shrink-0 w-16 h-16 text-purple-berry" />
                    <div class="text-center">
                        <h3 class="text-2xl font-semibold text-gray-900">Support & FAQ</h3>
                        <p class="mt-2 text-gray-600">
                            Complex product questions get routed intelligently. AI answers tier-1 issues with 100% accuracy. Only truly complex cases reach your team—cutting support costs by 60%+.
                        </p>
                    </div>
                </div>
            </div>
        </section>

        <section class="bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
            <div class="max-w-4xl mx-auto text-center">
                <h2 class="text-4xl font-extrabold text-berry mb-6">Pricing & Service Tiers</h2>
                <div class="grid md:grid-cols-2 gap-8 mt-12">
                    <div class="bg-white p-8 rounded-lg shadow-md">
                        <h3 class="text-2xl font-bold text-gray-900 mb-4">Custom Support Agent Build</h3>
                        <ul class="text-left space-y-3 text-gray-600 mb-6">
                            <li class="flex items-start">
                                <Icon name="heroicons:check" class="w-5 h-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
                                <span>Knowledge base ingestion & guardrails</span>
                            </li>
                            <li class="flex items-start">
                                <Icon name="heroicons:check" class="w-5 h-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
                                <span>CRM/Shopify API integration</span>
                            </li>
                            <li class="flex items-start">
                                <Icon name="heroicons:check" class="w-5 h-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
                                <span>Human escalation workflows</span>
                            </li>
                        </ul>
                        <p class="text-purple-berry font-bold text-lg">$3,000 – $15,000+ Setup</p>
                    </div>

                    <div class="bg-white p-8 rounded-lg shadow-md border-2 border-purple-berry">
                        <h3 class="text-2xl font-bold text-gray-900 mb-4">Managed AI Retainer</h3>
                        <ul class="text-left space-y-3 text-gray-600 mb-6">
                            <li class="flex items-start">
                                <Icon name="heroicons:check" class="w-5 h-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
                                <span>Monthly hallucination testing</span>
                            </li>
                            <li class="flex items-start">
                                <Icon name="heroicons:check" class="w-5 h-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
                                <span>Prompt tuning & optimization</span>
                            </li>
                            <li class="flex items-start">
                                <Icon name="heroicons:check" class="w-5 h-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
                                <span>New doc ingestion & analytics</span>
                            </li>
                        </ul>
                        <p class="text-purple-berry font-bold text-lg">$500 – $2,500/month</p>
                    </div>
                </div>
            </div>
        </section>

        <div class="text-center my-16">
            <NuxtLink to="/#contact"
                class="inline-block px-8 py-4 bg-gray-700 text-white font-bold text-lg rounded-full shadow-lg hover:bg-berry transition-colors duration-300">
                Schedule Your AI Strategy Session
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
    title: 'AI Support Agents & Agentic AI — WeBerry Nepal',
    description: 'Deploy action-taking AI support agents trained on your data to resolve tickets, check orders, book appointments, and handle transactions automatically.',
    keywords: 'AI support agents, agentic AI, customer service automation, RAG chatbots, conversational AI, support automation, Nepal',
    path: '/services/ai-support-agents',
    schema: {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'AI Support Agents & Agentic AI',
        provider: { '@type': 'Organization', name: 'WeBerry', url: 'https://weberry.com.np' },
        areaServed: 'NP',
        url: 'https://weberry.com.np/services/ai-support-agents',
    },
});
</script>
