<template>
    <section id="products" class="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div class="container mx-auto">
            <div class="max-w-3xl mb-12">
                <p class="text-sm font-semibold uppercase tracking-[0.25em] text-berry mb-3">Our Products</p>
                <h2 class="text-4xl sm:text-5xl font-extrabold text-gray-900 tracking-tight mb-4">
                    Built &amp; Shipped in Nepal
                </h2>
                <p class="text-lg text-gray-600 leading-relaxed">
                    Alongside client engineering, we build and run our own web and mobile products serving communities and schools across Nepal.
                </p>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <article
                    v-for="product in products"
                    :key="product.name"
                    class="flex flex-col justify-between p-8 rounded-2xl bg-gray-50 border border-gray-200 shadow-sm hover:shadow-lg transition-shadow duration-300"
                >
                    <div>
                        <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
                            <div class="flex items-center gap-3">
                                <div class="w-14 h-14 rounded-xl bg-white border border-gray-200 p-1.5 flex items-center justify-center shadow-xs shrink-0">
                                    <img :src="product.logo" :alt="`${product.name} logo`" class="w-full h-full object-contain" />
                                </div>
                                <div>
                                    <h3 class="text-2xl font-bold text-gray-900">{{ product.name }}</h3>
                                    <p class="text-sm font-medium text-berry">{{ product.category }}</p>
                                </div>
                            </div>
                            <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-purple-berry/10 text-purple-berry">
                                <Icon name="heroicons:device-phone-mobile" class="w-4 h-4" />
                                {{ product.platforms }}
                            </span>
                        </div>

                        <p class="text-gray-700 leading-relaxed mb-6">
                            {{ product.description }}
                        </p>

                        <ul class="space-y-2.5 mb-8">
                            <li
                                v-for="highlight in product.highlights"
                                :key="highlight"
                                class="flex items-start gap-2.5 text-gray-700 text-sm sm:text-base"
                            >
                                <Icon name="heroicons:check-circle" class="w-5 h-5 mt-0.5 text-purple-berry shrink-0" />
                                <span>{{ highlight }}</span>
                            </li>
                        </ul>
                    </div>

                    <div class="pt-4 border-t border-gray-200 flex flex-wrap items-center justify-between gap-3">
                        <div class="flex flex-wrap items-center gap-3">
                            <a
                                v-if="product.appStoreUrl"
                                :href="product.appStoreUrl"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Download on the App Store"
                                class="inline-block transition-opacity hover:opacity-85"
                            >
                                <img src="/badges/app-store.svg" alt="Download on the App Store" class="h-10 w-auto" />
                            </a>
                            <a
                                v-if="product.playStoreUrl"
                                :href="product.playStoreUrl"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Get it on Google Play"
                                class="inline-block transition-opacity hover:opacity-85"
                            >
                                <img src="/badges/google-play.svg" alt="Get it on Google Play" class="h-10 w-auto" />
                            </a>
                            <span
                                v-if="!product.appStoreUrl && !product.playStoreUrl"
                                class="text-xs font-medium text-gray-500"
                            >
                                Mobile apps coming soon
                            </span>
                        </div>
                        <a
                            :href="product.url"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-purple-berry text-white text-sm font-semibold hover:bg-purple-berry-hover transition-colors"
                        >
                            <span>Visit {{ product.domain }}</span>
                            <Icon name="heroicons:arrow-top-right-on-square" class="w-4 h-4" />
                        </a>
                    </div>
                </article>
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
interface Product {
    name: string;
    domain: string;
    url: string;
    appStoreUrl?: string;
    playStoreUrl?: string;
    category: string;
    platforms: string;
    logo: string;
    description: string;
    highlights: string[];
}

const products: Product[] = [
    {
        name: 'SajagNepal',
        domain: 'sajagnepal.com',
        url: 'https://sajagnepal.com',
        appStoreUrl: 'https://apps.apple.com/au/app/sajagnepal/id6754308842',
        playStoreUrl: 'https://play.google.com/store/apps/details?id=com.sajag.citizenservices',
        category: 'Civic Engagement Platform',
        platforms: 'Web & Mobile App',
        logo: '/products/sajagnepal-logo.png',
        description:
            'A community-powered civic reporting platform and mobile app built for Nepal. Citizens can Snap, Send, and Solve everyday public issues—from damaged roads and broken streetlights to waste and electrical hazards.',
        highlights: [
            '3-step civic reporting with photo, description, and pinned location',
            'Tracks local infrastructure issues to raise community awareness',
            'Offline access to official Nepal emergency contacts (Police, NEOC, MoHA)',
        ],
    },
    {
        name: 'Opailo',
        domain: 'opailo.com',
        url: 'https://opailo.com',
        appStoreUrl: 'https://apps.apple.com/app/opailo/id6839076386',
        category: 'School Communication & Learning Portfolios',
        platforms: 'Web & Mobile App',
        logo: '/products/opailo-logo.svg',
        description:
            'A modern school communication hub and digital student portfolio platform connecting schools, teachers, and families through daily classroom updates, attendance, and milestone reflections.',
        highlights: [
            'Digital student learning portfolios with photo, video, and voice reflections',
            'Official school notices with live read receipts and attendance tracking',
            'Secure QR badge onboarding for parents and guardians',
        ],
    },
];
</script>
