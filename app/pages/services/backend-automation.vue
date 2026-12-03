<template>
    <div>
        <HeaderMenu />
        <HeroInnerBanner
            heading="Backend AI Automation & Ops"
            background="/hero-4.jpeg"
        />
        <section class="container mx-auto py-16 px-4 sm:px-6 lg:px-8 font-inter">
            <div class="text-center mb-4">
                <span class="text-indigo-600 uppercase text-sm font-semibold tracking-wide">Internal Operations</span>
            </div>

            <div class="text-center max-w-3xl mx-auto mb-12">
                <h2 class="text-4xl sm:text-5xl font-bold text-berry leading-tight">
                    Your Backstage Runs on AI
                </h2>
            </div>

            <div class="md:flex md:space-x-12">
                <div class="md:w-1/2 mb-8 md:mb-0">
                    <img src="/automation-workflow.jpg"
                        alt="Backend automation workflow"
                        class="rounded-xl shadow-lg w-full h-auto" />
                </div>

                <div class="md:w-1/2 space-y-12">
                    <div>
                        <div class="flex flex-col items-start gap-2">
                            <Icon name="heroicons:arrow-path" class="w-16 h-16 text-purple-berry" />
                            <h3 class="text-2xl font-bold text-gray-900 mb-2">Automated Triage & Enrichment</h3>
                        </div>
                        <p class="text-gray-600 text-lg">
                            Incoming support emails, form submissions, and tickets automatically categorized by urgency and type. AI enriches lead data with company info, past interactions, and sentiment.
                        </p>
                    </div>

                    <div>
                        <div class="flex flex-col items-start gap-2">
                            <Icon name="heroicons:target" class="w-16 h-16 text-purple-berry" />
                            <h3 class="text-2xl font-bold text-gray-900 mb-2">Intelligent Routing</h3>
                        </div>
                        <p class="text-gray-600 text-lg">
                            Automatically route tickets to the right team member, department, or external partner based on expertise, workload, and priority. AI learns optimal routing patterns.
                        </p>
                    </div>

                    <div>
                        <div class="flex flex-col items-start gap-2">
                            <Icon name="heroicons:shield-check" class="w-16 h-16 text-purple-berry" />
                            <h3 class="text-2xl font-bold text-gray-900 mb-2">Private & Compliant AI</h3>
                        </div>
                        <p class="text-gray-600 text-lg">
                            For healthcare, finance, and legal: sovereign cloud deployments, zero-data-retention APIs, strict PII redaction. Sensitive data never touches public models.
                        </p>
                    </div>
                </div>
            </div>
        </section>

        <hr class="border-gray-300 my-12" />

        <section id="workflows" class="max-w-6xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
            <div class="text-center mb-12">
                <h2 class="text-4xl font-extrabold text-berry tracking-tight sm:text-5xl">
                    Common Automation Workflows
                </h2>
            </div>

            <div class="grid md:grid-cols-2 gap-12 mt-16">
                <div class="bg-white p-8 rounded-lg shadow-md border-l-4 border-purple-berry">
                    <h3 class="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                        <Icon name="heroicons:envelope" class="w-8 h-8 text-purple-berry mr-3" />
                        Email Triage & Response Draft
                    </h3>
                    <div class="space-y-2 text-gray-600">
                        <p><strong>Workflow:</strong> Email arrives → AI categorizes urgency → AI drafts response → Routes to appropriate team member for approval & sending</p>
                        <p class="mt-4"><strong>Impact:</strong> 80% faster response times, consistent tone, reduced handling time per ticket</p>
                    </div>
                </div>

                <div class="bg-white p-8 rounded-lg shadow-md border-l-4 border-purple-berry">
                    <h3 class="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                        <Icon name="heroicons:briefcase" class="w-8 h-8 text-purple-berry mr-3" />
                        Lead Enrichment & CRM Auto-Update
                    </h3>
                    <div class="space-y-2 text-gray-600">
                        <p><strong>Workflow:</strong> New lead/contact form → AI enriches with firmographic data, past interactions → Auto-populates CRM → Tags for sales team</p>
                        <p class="mt-4"><strong>Impact:</strong> Sales reps spend less time on research, more time on selling. Better lead qualification.</p>
                    </div>
                </div>

                <div class="bg-white p-8 rounded-lg shadow-md border-l-4 border-purple-berry">
                    <h3 class="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                        <Icon name="heroicons:chart-bar" class="w-8 h-8 text-purple-berry mr-3" />
                        Support Ticket Routing by Expertise
                    </h3>
                    <div class="space-y-2 text-gray-600">
                        <p><strong>Workflow:</strong> Incoming ticket → AI understands category & complexity → Routes to specialist with capacity → Escalates to supervisor if needed</p>
                        <p class="mt-4"><strong>Impact:</strong> Faster resolution, higher first-contact success rate, better team utilization.</p>
                    </div>
                </div>

                <div class="bg-white p-8 rounded-lg shadow-md border-l-4 border-purple-berry">
                    <h3 class="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                        <Icon name="heroicons:lock-closed" class="w-8 h-8 text-purple-berry mr-3" />
                        PII Detection & Redaction
                    </h3>
                    <div class="space-y-2 text-gray-600">
                        <p><strong>Workflow:</strong> Any inbound content → AI scans for SSN, credit card, medical info → Redacts before internal team sees it → Logs securely</p>
                        <p class="mt-4"><strong>Impact:</strong> Compliance, reduced breach risk, audit trail, peace of mind for sensitive industries.</p>
                    </div>
                </div>

                <div class="bg-white p-8 rounded-lg shadow-md border-l-4 border-purple-berry">
                    <h3 class="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                        <Icon name="heroicons:arrow-trending-up" class="w-8 h-8 text-purple-berry mr-3" />
                        Churn Prevention & Re-engagement
                    </h3>
                    <div class="space-y-2 text-gray-600">
                        <p><strong>Workflow:</strong> AI detects at-risk customers from activity/sentiment → Auto-drafts personalized re-engagement → Triggers team outreach</p>
                        <p class="mt-4"><strong>Impact:</strong> Recovered revenue, improved retention, proactive customer success.</p>
                    </div>
                </div>

                <div class="bg-white p-8 rounded-lg shadow-md border-l-4 border-purple-berry">
                    <h3 class="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                        <Icon name="heroicons:cog-8-tooth" class="w-8 h-8 text-purple-berry mr-3" />
                        Multi-Tool Integration Orchestration
                    </h3>
                    <div class="space-y-2 text-gray-600">
                        <p><strong>Workflow:</strong> Event triggers → AI orchestrates across Zapier, Make, or native APIs → Syncs data across all tools automatically</p>
                        <p class="mt-4"><strong>Impact:</strong> No manual data entry, single source of truth, reduced errors.</p>
                    </div>
                </div>
            </div>
        </section>

        <section class="bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
            <div class="max-w-6xl mx-auto">
                <h2 class="text-4xl font-extrabold text-berry mb-12 text-center">Compliance & Security First</h2>
                <div class="grid md:grid-cols-3 gap-8">
                    <div class="bg-white p-8 rounded-lg shadow-md text-center">
                        <Icon name="heroicons:shield-check" class="w-16 h-16 text-purple-berry mx-auto mb-4" />
                        <h3 class="text-xl font-bold text-gray-900 mb-4">HIPAA Compliant</h3>
                        <p class="text-gray-600">
                            Private AI infrastructure for healthcare. No PII training, audit logs, secure data handling.
                        </p>
                    </div>

                    <div class="bg-white p-8 rounded-lg shadow-md text-center">
                        <Icon name="heroicons:lock-closed" class="w-16 h-16 text-purple-berry mx-auto mb-4" />
                        <h3 class="text-xl font-bold text-gray-900 mb-4">GDPR Ready</h3>
                        <p class="text-gray-600">
                            Data residency in EU, deletion policies, consent workflows, right-to-be-forgotten automation.
                        </p>
                    </div>

                    <div class="bg-white p-8 rounded-lg shadow-md text-center">
                        <Icon name="heroicons:check-circle" class="w-16 h-16 text-purple-berry mx-auto mb-4" />
                        <h3 class="text-xl font-bold text-gray-900 mb-4">SOC 2 Certified</h3>
                        <p class="text-gray-600">
                            Enterprise-grade security, logging, monitoring, and incident response procedures.
                        </p>
                    </div>
                </div>
            </div>
        </section>

        <section class="max-w-4xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
            <div class="bg-gradient-to-r from-purple-berry to-indigo-600 text-white p-10 rounded-lg">
                <h2 class="text-3xl font-bold mb-6">Implementation & Support</h2>
                <ul class="space-y-4 text-lg">
                    <li class="flex items-start">
                        <Icon name="heroicons:check" class="w-6 h-6 text-green-300 mr-3 mt-1 flex-shrink-0" />
                        <span><strong>Discovery:</strong> We audit your current workflows to identify automation opportunities</span>
                    </li>
                    <li class="flex items-start">
                        <Icon name="heroicons:check" class="w-6 h-6 text-green-300 mr-3 mt-1 flex-shrink-0" />
                        <span><strong>Build:</strong> Custom automation tailored to your tools (Zapier, Make, native APIs)</span>
                    </li>
                    <li class="flex items-start">
                        <Icon name="heroicons:check" class="w-6 h-6 text-green-300 mr-3 mt-1 flex-shrink-0" />
                        <span><strong>Test & Monitor:</strong> Staged rollout with monitoring, analytics, continuous optimization</span>
                    </li>
                    <li class="flex items-start">
                        <Icon name="heroicons:check" class="w-6 h-6 text-green-300 mr-3 mt-1 flex-shrink-0" />
                        <span><strong>Ongoing Support:</strong> Monthly reviews, prompt tuning, new workflow requests</span>
                    </li>
                </ul>
            </div>
        </section>

        <div class="text-center my-16">
            <NuxtLink to="/#contact"
                class="inline-block px-8 py-4 bg-gray-700 text-white font-bold text-lg rounded-full shadow-lg hover:bg-berry transition-colors duration-300">
                Get Your Automation Audit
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
    title: 'Backend AI Automation & Ops — WeBerry Nepal',
    description: 'Eliminate manual bottlenecks with AI-powered backend automation: automated ticket triage, CRM enrichment, routing, and private AI infrastructure.',
    keywords: 'backend automation, AI workflow automation, CRM enrichment, ticket triage, private AI, Nepal',
    path: '/services/backend-automation',
    schema: {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Backend AI Automation & Ops',
        provider: { '@type': 'Organization', name: 'WeBerry', url: 'https://weberry.com.np' },
        areaServed: 'NP',
        url: 'https://weberry.com.np/services/backend-automation',
    },
});
</script>
