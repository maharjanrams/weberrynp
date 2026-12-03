<template>
    <div>
        <HeaderMenu />
        <HeroInnerBanner
            heading="Website Management Service"
            background="/hero-4.jpeg"
        />
        <section class="container mx-auto py-16 px-4 sm:px-6 lg:px-8 font-inter">

            <div class="text-center mb-4">
                <span class="text-indigo-600 uppercase text-sm font-semibold tracking-wide">Our Services</span>
            </div>

            <div class="text-center max-w-3xl mx-auto mb-12">
                <h2 class="text-4xl sm:text-5xl font-bold text-berry leading-tight">
                    Keeping Your WordPress Site Secure, Fast, and Up-to-Date
                </h2>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-12">
                <div class="flex flex-col items-center text-center">
                    <Icon name="heroicons:arrow-path-solid" class="w-16 h-16 text-purple-berry mb-4" />
                    <h3 class="text-2xl font-bold text-gray-900 mb-2">Regular Updates &<br>Backups</h3>
                    <p class="text-gray-600 text-lg">
                        We ensure your WordPress core, themes, and plugins are always up-to-date, minimizing security
                        vulnerabilities and ensuring compatibility. Plus, we perform regular backups to safeguard your
                        data.
                    </p>
                </div>

                <div class="flex flex-col items-center text-center">
                    <Icon name="heroicons:shield-check-solid" class="w-16 h-16 text-purple-berry mb-4" />
                    <h3 class="text-2xl font-bold text-gray-900 mb-2">Security Monitoring & <br>Malware Removal</h3>
                    <p class="text-gray-600 text-lg">
                        Our proactive security measures include continuous monitoring for threats. In case of an issue,
                        we promptly remove malware and restore your site, keeping your online presence safe.
                    </p>
                </div>

                <div class="flex flex-col items-center text-center">
                    <Icon name="heroicons:rocket-launch" class="w-16 h-16 text-purple-berry mb-4" />
                    <h3 class="text-2xl font-bold text-gray-900 mb-2">Performance Optimization &<br>Uptime Monitoring
                    </h3>
                    <p class="text-gray-600 text-lg">
                        We optimize your website's speed and performance, ensuring a smooth user experience. We also
                        monitor your site's uptime 24/7, so you're always aware of its availability.
                    </p>
                </div>
            </div>
        </section>

        <hr class="border-gray-200 my-8" />

        <section class="container mx-auto py-16 px-4 sm:px-6 lg:px-8 font-inter">
            <div class="md:flex md:space-x-12 items-center">
                <div class="md:w-1/2 mb-8 md:mb-0">
                    <img src="/website-performance.jpg" alt="Website Performance Monitoring" class="rounded-2xl shadow-sm">
                </div>
                <div class="md:w-1/2">
                    <h2 class="text-4xl sm:text-6xl font-bold text-gray-700 leading-tight mb-6">
                        Website Management: Your Digital Peace of Mind
                    </h2>
                    <p class="text-gray-600 text-lg mb-6">
                        Is your website crucial to your business success? A proactive website care plan is indispensable.
                        Our maintenance and support services provide the assurance you need, preventing costly disruptions that lead to lost leads and revenue.
                        Tailored for busy business owners, our website management plans ensure continuous online presence, keeping your site performing flawlessly.
                    </p>
                    <p class="text-gray-600 text-lg">
                        With our expert team managing all daily tasks, including reliable web hosting, you gain invaluable peace of mind.
                        We ensure your website is always operational, secure, and effectively serving your audience, allowing you to concentrate on growth.
                    </p>
                </div>
            </div>
        </section>

        <section class="container mx-auto py-16 px-4 sm:px-6 lg:px-8 font-inter">
            <div class="md:flex md:space-x-12 items-center">
                <div class="md:w-1/2">
                    <h2 class="text-4xl sm:text-6xl font-bold text-gray-700 leading-tight mb-6">
                        Advanced Website Security & Monitoring
                    </h2>
                    <p class="text-gray-600 text-lg mb-6">
                        Your website's security is paramount. We offer a comprehensive approach to protecting your
                        digital assets, guarding against malicious attacks, data breaches, and vulnerabilities. Our
                        robust security protocols are designed to keep your site and your users' data safe.
                    </p>
                    <p class="text-gray-600 text-lg">
                        Beyond initial setup, we provide continuous monitoring, regularly scanning for threats,
                        unauthorised access attempts, and suspicious activities. With proactive threat detection and
                        swift response mechanisms, you can have peace of mind knowing your website is under constant
                        guard, allowing you to focus on your core business.
                    </p>
                </div>
                <div class="md:w-1/2 mb-8 md:mb-0">
                    <img src="/website-security.jpg" alt="Website Security Monitoring" class="rounded-2xl shadow-sm">
                </div>
            </div>
        </section>

        <section class="container mx-auto py-16 px-4 sm:px-6 lg:px-8 font-inter">
            <div class="md:flex md:space-x-12 items-center">
                <div class="md:w-1/2 mb-8 md:mb-0">
                    <img src="/website-update.jpg" alt="Content Management, Backup and Updates" class="rounded-2xl shadow-sm">
                </div>
                <div class="md:w-1/2">
                    <h2 class="text-4xl sm:text-6xl font-bold text-gray-700 leading-tight mb-6">
                        Ongoing Content Management, Backup and Updates
                    </h2>
                    <p class="text-gray-600 text-lg mb-6">
                        Keeping your website fresh and relevant is crucial for engaging your audience. Our ongoing content
                        management services ensure your site is always up-to-date with the latest information, products,
                        and services. We handle everything from content updates to regular backups, ensuring your site
                        remains dynamic and secure.
                    </p>
                    <p class="text-gray-600 text-lg">
                        Regular updates are essential for maintaining your website's performance and security. We manage
                        all aspects of your site's upkeep, including software updates, plugin management, and theme
                        enhancements. With our comprehensive approach, you can rest assured that your website is always
                        running smoothly and efficiently.
                    </p>
                </div>
            </div>
        </section>
        <div class="text-center my-16">
            <NuxtLink to="/#contact "
                class="inline-block px-8 py-4 bg-gray-700 text-white font-bold text-lg rounded-full shadow-lg hover:bg-berry transition-colors duration-300">
                Get a free quote!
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
        title: 'Website Management & Ongoing Support — WeBerry Nepal',
        description: 'Ongoing website maintenance, security updates, backups, performance optimization, and technical support for businesses across Nepal.',
        keywords: 'website management Nepal, website maintenance Lalitpur, WordPress support Nepal, web security, site performance',
        path: '/services/website-management',
        schema: {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: 'Website Management & Ongoing Support',
            provider: { '@type': 'Organization', name: 'WeBerry', url: 'https://weberry.com.np' },
            areaServed: 'NP',
            url: 'https://weberry.com.np/services/website-management',
        },
    });
</script>