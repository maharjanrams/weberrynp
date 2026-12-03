<template>
      <div class="overflow-x-clip">
            <HeaderMenu />
            <HeroBanner />
            <TrustStrip />
            <Services />
            <ProductsShowcase />
            <Process />
            <WhyProjectsStall />
            <Audiences />
            <TechStack />
            <FitCheck />
            <CtaBand />
            <ContactUs />
            <Footer />
      </div>
</template>

<script setup>
    import HeaderMenu from '~/components/blocks/global/HeaderMenu.vue';
    import HeroBanner from "~/components/blocks/homepage/HeroBanner.vue";
    import TrustStrip from "~/components/blocks/homepage/TrustStrip.vue";
    import Process from "~/components/blocks/homepage/Process.vue";
    import WhyProjectsStall from "~/components/blocks/homepage/WhyProjectsStall.vue";
    import Audiences from "~/components/blocks/homepage/Audiences.vue";
    import FitCheck from "~/components/blocks/homepage/FitCheck.vue";
    import CtaBand from "~/components/blocks/homepage/CtaBand.vue";
    import Services from "~/components/blocks/homepage/Services.vue";
    import ProductsShowcase from "~/components/blocks/homepage/ProductsShowcase.vue";
    import TechStack from '~/components/blocks/global/TechStack.vue';
    import ContactUs from '~/components/blocks/homepage/ContactUs.vue';
    import Footer from '~/components/blocks/global/Footer.vue';

    usePageSeo({
        title: 'WeBerry — Nepal-Based AI Engineering & Software Company',
        description: 'WeBerry is an AI-focused software engineering company in Lalitpur, Nepal. We build action-taking AI support agents, 24/7 voice AI, backend automation, web apps, and mobile apps—plus products like SajagNepal and Opailo.',
        keywords: 'AI company Nepal, AI engineering Lalitpur, software company Kathmandu Valley, agentic AI, support automation, voice AI, mobile app development Nepal, web development Nepal, SajagNepal, Opailo',
        path: '/',
        ogTitle: 'WeBerry — Nepal-Based AI Engineering & Software Company',
        ogDescription: 'Lalitpur, Nepal AI engineering studio building action-taking support agents, voice AI, backend automation, and web/mobile products.',
        schema: {
            '@context': 'https://schema.org',
            '@type': 'ProfessionalService',
            name: 'WeBerry (Weberry Nepal Pvt. Ltd.)',
            url: 'https://weberry.com.np',
            logo: 'https://weberry.com.np/weberry-logo.png',
            image: 'https://weberry.com.np/og-image.png',
            email: 'hello@weberry.com.np',
            address: {
                '@type': 'PostalAddress',
                addressLocality: 'Lalitpur',
                addressRegion: 'Bagmati',
                addressCountry: 'NP',
            },
            areaServed: 'NP',
            description: 'AI-focused software engineering company in Lalitpur, Nepal building AI agents, voice AI, backend automation, web platforms, and mobile apps.',
        },
    });
</script>