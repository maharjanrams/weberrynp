<template>
    <div>
        <HeaderMenu />
        <HeroInnerBanner
            heading="Website Design & Development"
            background="/hero-4.jpeg"
        />
        <section class="container mx-auto py-16 px-4 sm:px-6 lg:px-8 font-inter">

            <!-- "What we do" subheading -->
            <div class="text-center mb-4">
                <span class="text-indigo-600 uppercase text-sm font-semibold tracking-wide">Our Expertise</span>
            </div>

            <!-- Main section heading -->
            <div class="text-center max-w-3xl mx-auto mb-12">
                <h2 class="text-4xl sm:text-5xl font-bold text-berry leading-tight">
                    Crafting bespoke digital experiences
                </h2>
            </div>

            <!-- Main content grid: Image on the left, text on the right -->
            <div class="md:flex md:space-x-12">

                <!-- Left Column: Image -->
                <div class="md:w-1/2 mb-8 md:mb-0">
                    <img src="/web-design.jpg"
                        alt="A laptop showing a website design, symbolizing web design services"
                        class="rounded-xl shadow-lg w-full h-auto" />
                </div>

                <!-- Right Column: Services list -->
                <div class="md:w-1/2 space-y-12">
                    <!-- Service 1: Strategic Brand Integration -->
                    <div>
                        <div class="flex flex-col items-start gap-2">
                            <Icon name="heroicons:sparkles-solid" class="w-16 h-16 text-purple-berry" />
                            <h3 class="text-2xl font-bold text-gray-900 mb-2">Strategic Brand Integration</h3>
                        </div>
                        <p class="text-gray-600 text-lg">
                            We seamlessly blend your brand's identity into a compelling visual narrative. Our designs
                            are more than just aesthetics; they are a direct extension of your business vision and
                            values.
                        </p>
                    </div>

                    <!-- Service 2: Responsive & Accessible Design -->
                    <div>
                        <div class="flex flex-col items-start gap-2">
                            <Icon name="heroicons:device-phone-mobile-solid" class="w-16 h-16 text-purple-berry" />
                            <h3 class="text-2xl font-bold text-gray-900 mb-2">Responsive & Accessible Design</h3>
                        </div>
                        <p class="text-gray-600 text-lg">
                            Our websites are meticulously engineered to provide a flawless user experience across all
                            devices.
                            We prioritize accessibility, ensuring your digital presence is welcoming and functional for
                            every user.
                        </p>
                    </div>

                    <!-- Service 3: Intuitive User Experience (UX) -->
                    <div>
                        <div class="flex flex-col items-start gap-2">
                            <Icon name="heroicons:cursor-arrow-rays" class="w-16 h-16 text-purple-berry" />
                            <h3 class="text-2xl font-bold text-gray-900 mb-2">Intuitive User Experience (UX)</h3>
                        </div>
                        <p class="text-gray-600 text-lg">
                            We focus on creating intuitive user flows that guide visitors effortlessly through your
                            site.
                            From the initial click to conversion, every interaction is designed to be purposeful and
                            engaging.
                        </p>
                    </div>
                </div>

            </div>
        </section>
        <hr class="border-gray-300 my-12" />
        <!-- Main container for the component, centered with a max-width and padding -->
        <section id="our-strength" class="max-w-6xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
            <!-- Main heading and introductory text -->
            <div class="text-center mb-12">
                <h2 class="text-4xl font-extrabold text-berry tracking-tight sm:text-5xl">
                    Our Core Strengths
                </h2>
                <p class="mt-4 text-xl text-gray-600 max-w-2xl mx-auto">
                    We are passionate about building high-quality, responsive websites that help businesses grow and
                    succeed. Our expertise is focused on delivering a solid foundation for your online presence.
                </p>
            </div>

            <!-- Features grid layout -->
            <div class="grid md:grid-cols-2 gap-12 mt-16">
                <!-- Feature Card 1: Tailored WordPress Solutions -->
                <div
                    class="flex flex-col items-center space-y-8 bg-white p-10 rounded-lg shadow-md transition-shadow hover:shadow-lg">
                    <!-- Nuxt Icon for WordPress -->
                    <Icon name="heroicons:globe-alt" class="flex-shrink-0 w-16 h-16 text-purple-berry" />
                    <div class="text-center">
                        <h3 class="text-2xl font-semibold text-gray-900">Tailored Website Solutions</h3>
                        <p class="mt-2 text-gray-600">
                            Showcasing your services and products to reflect your brand's identity is a key part of your
                            online presence. We design custom solutions tailored to your unique requirements.
                        </p>
                    </div>
                </div>

                <!-- Feature Card 2: Responsive & Intuitive Design -->
                <div
                    class="flex flex-col items-center space-y-6 bg-white p-10 rounded-lg shadow-md transition-shadow hover:shadow-lg">
                    <!-- Nuxt Icon for responsive design -->
                    <Icon name="heroicons:window" class="flex-shrink-0 w-16 h-16 text-purple-berry" />
                    <div class="text-center">
                        <h3 class="text-2xl font-semibold text-gray-900">Responsive & Intuitive Design</h3>
                        <p class="mt-2 text-gray-600">
                            We build websites using the latest best practices in UX and UI design. Our responsive sites
                            automatically optimize for any screen size, enhancing the user experience and your search
                            engine ranking.
                        </p>
                    </div>
                </div>

                <!-- Feature Card 3: Optimized for Search Engines -->
                <div
                    class="flex flex-col items-center space-y-6 bg-white p-10 rounded-lg shadow-md transition-shadow hover:shadow-lg">
                    <!-- Nuxt Icon for search engine optimization -->
                    <Icon name="heroicons:chart-bar-solid" class="flex-shrink-0 w-16 h-16 text-purple-berry" />
                    <div class="text-center">
                        <h3 class="text-2xl font-semibold text-gray-900">Optimized for Search Engines</h3>
                        <p class="mt-2 text-gray-600">
                            We ensure all website content is of high quality so that search engines can easily crawl
                            each page. This improves your site's ranking and helps drive organic traffic to your
                            business.
                        </p>
                    </div>
                </div>
                <!-- Feature Card 4: Conversion-Focused Experiences -->
                <div
                    class="flex flex-col items-center space-y-6 bg-white p-10 rounded-lg shadow-md transition-shadow hover:shadow-lg">
                    <!-- Nuxt Icon for conversions -->
                    <Icon name="heroicons:check-badge-solid" class="flex-shrink-0 w-16 h-16 text-purple-berry" />
                    <div class="text-center">
                        <h3 class="text-2xl font-semibold text-gray-900">Conversion-Focused Experiences</h3>
                        <p class="mt-2 text-gray-600">
                            We create website experiences that guide users to take specific actions—whether that's
                            getting in touch, adding an item to a cart, or calling your business—to help you achieve
                            your goals.
                        </p>
                    </div>
                </div>
            </div>
        </section>

        <!-- Call to action button -->
        <div class="text-center my-16">
            <NuxtLink to="/#contact "
                class="inline-block px-8 py-4 bg-gray-700 text-white font-bold text-lg rounded-full shadow-lg hover:bg-berry transition-colors duration-300">
                Get a free quote!
            </NuxtLink>
        </div>
        <TechStack />
        <Footer />
    </div>
</template>

<script setup>
import HeaderMenu from '~/components/blocks/global/HeaderMenu.vue';
import HeroInnerBanner from "~/components/blocks/hero/HeroInnerBanner.vue";
import Footer from '~/components/blocks/global/Footer.vue';
import TechStack from '~/components/blocks/global/TechStack.vue';

usePageSeo({
    title: 'Custom Web & eCommerce Development — WeBerry Nepal',
    description: 'Fast, accessible websites, web applications, and Shopify eCommerce stores built with Next.js, Nuxt, and Vue by our engineering team in Lalitpur, Nepal.',
    keywords: 'web development Nepal, custom website Lalitpur, Next.js, Nuxt, Vue, Shopify eCommerce Nepal, web application development',
    path: '/services/website-design-development',
    schema: {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Custom Web & eCommerce Development',
        provider: { '@type': 'Organization', name: 'WeBerry', url: 'https://weberry.com.np' },
        areaServed: 'NP',
        url: 'https://weberry.com.np/services/website-design-development',
    },
});
</script>