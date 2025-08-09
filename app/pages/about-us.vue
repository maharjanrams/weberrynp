<template #head>
      <title>Woredpress website design, development and maintenance service - WeBerry</title>
      <meta name="keywords" content="digital marketing, wordpress web development, SEO, online marketing, social media, email marketing, analytics, conversion rate optimization, e-commerce solutions, mobile app development, software development, cloud services, IT consulting, web design, graphic design">
      <meta name="description" content="Weberry is your digital growth partner, offering a wide range of services including digital marketing, web development, SEO, branding, and more. Let us help you grow your online presence and achieve your business goals.">
      <meta property="og:title" content="Weberry - Your Digital Growth Partner">
      <meta property="og:description" content="Weberry is your digital growth partner, offering a wide range of services including digital marketing, web development, SEO, branding, and more. Let us help you grow your online presence and achieve your business goals.">
      <meta property="og:image" content="https://weberry.com.au/images/og-image.jpg">
      <meta property="og:url" content="https://weberry.com.au">
      <meta name="twitter:card" content="summary_large_image">
      <meta name="twitter:title" content="Weberry - Your Digital Growth Partner">
      <meta name="twitter:description" content="Weberry is your digital growth partner, offering a wide range of services including digital marketing, web development, SEO, branding, and more. Let us help you grow your online presence and achieve your business goals.">
      <meta name="twitter:image" content="https://weberry.com.au/images/twitter-image.jpg">
      <div>
            <HeaderMenu />
            <HeroInnerBanner
                heading="Your Digital Growth Partner"
                background="/hero-4.jpeg" 
            />
            <section class="w-full flex justify-center p-8 md:p-16">
                <div class="max-w-7xl flex flex-col md:flex-row items-center md:items-start gap-8">
                    <div class="w-full md:w-1/2 max-w-3xl mx-auto md:mx-0">
                        <h1 class="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-berry uppercase mb-6 sm:mb-8">
                            About Us
                        </h1>
                        <p class="text-xl text-gray-700 mb-4 leading-relaxed">
                            Since day one, our goal has been to deliver <i>outstanding web design solutions</i> at a fair
                            price a principle that continues to drive our growth and success.
                        </p>
                        <p class="text-lg text-gray-700 mb-4 leading-relaxed">
                            We understand the financial and time constraints faced by <strong>Australian businesses of every size</strong>. That's
                            why we focus on providing efficient, fully managed professional websites tailored to your specific
                            needs.
                        </p>
                        <p class="text-lg text-gray-700 mb-4 leading-relaxed">
                            All our web design and digital marketing projects are managed locally from our Sydney office. This
                            ensures we have the insight and expertise to help your Australian business thrive and keep your
                            customers happy.
                        </p>
                        <p class="text-lg text-gray-700 mb-4 leading-relaxed">
                            We are passionate about helping businesses grow online, and we believe that a strong digital presence is key to success in today's market.
                        </p>
                    </div>
                    <div class="w-full md:w-1/2 flex justify-center">
                        <NuxtImg src="/about-us.jpg" class="w-[80%] h-auto" />
                    </div>
                </div>
            </section>
            <section class="w-full flex justify-center p-8 md:p-16">
                <div class="max-w-7xl flex flex-col md:flex-row items-center md:items-start gap-8">
                    <div class="w-full max-w-3xl mx-auto md:mx-0">
                        <div class="text-center mb-8">
                            <Icon name="heroicons:chat-bubble-left-ellipsis" class="flex-shrink-0 w-16 h-16 text-purple-berry mb-4" />
                            <h3 class="text-5xl font-extrabold text-berry uppercase mb-6 sm:mb-8">What Our Clients Say</h3>
                            <div class="text-center">
                                <p class="mt-2 text-xl text-gray-600">
                                    We take pride in our work and the relationships we build with our clients. Here's what some of them have to say about their experience with Weberry:
                                </p>
                            </div>
                        </div>
                        <div
                            class="flex flex-col items-center space-y-8 bg-white p-10 rounded-lg shadow-md transition-shadow hover:shadow-lg"
                        >
                            <div class="mt-6 space-y-4">
                                <blockquote class="text-gray-600 italic">
                                    "Weberry transformed our online presence. Their team is professional, responsive, and truly understands our needs. Our website has never looked better!"
                                </blockquote>
                                <p class="text-gray-800 font-semibold">- Annie S., Managing Director - SewaCare</p>
                                <blockquote class="text-gray-600 italic">
                                    "The Weberry team exceeded our expectations. They delivered a stunning website that has significantly improved our customer engagement. Highly recommend!"
                                </blockquote>
                                <p class="text-gray-800 font-semibold">- Mark T., Marketing Director - HappyHeartSydney ❤️</p>
                                <blockquote class="text-gray-600 italic">
                                    "Working with Weberry was a game-changer for our business. Their expertise in web design and digital marketing helped us reach new heights. Their support is exceptional!"
                                </blockquote>
                                <p class="text-gray-800 font-semibold">- Emily R., E-commerce Manager - BagsOfJoy</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <TechStack />
            <ContactUs />
            <Footer />
      </div>
</template>

<script setup>
    import HeaderMenu from '~/components/blocks/global/HeaderMenu.vue';
    import HeroInnerBanner from "~/components/blocks/hero/HeroInnerBanner.vue";
    import TechStack from "~/components/blocks/global/TechStack.vue";
    import ContactUs from '~/components/blocks/homepage/ContactUs.vue';
    import Footer from '~/components/blocks/global/Footer.vue';
</script>