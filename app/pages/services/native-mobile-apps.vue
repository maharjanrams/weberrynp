<template>
    <div>
        <HeaderMenu />
        <HeroInnerBanner
            heading="Native Mobile App Development"
            background="/hero-4.jpeg"
        />
        <section class="container mx-auto py-16 px-4 sm:px-6 lg:px-8 font-inter">
            <div class="text-center mb-4">
                <span class="text-indigo-600 uppercase text-sm font-semibold tracking-wide">From Zero to App Store</span>
            </div>

            <div class="text-center max-w-3xl mx-auto mb-12">
                <h2 class="text-4xl sm:text-5xl font-bold text-berry leading-tight">
                    High-Performance Apps for iOS & Android
                </h2>
            </div>

            <div class="md:flex md:space-x-12">
                <div class="md:w-1/2 mb-8 md:mb-0">
                    <img src="/web-design.jpg"
                        alt="Native mobile app development"
                        class="rounded-xl shadow-lg w-full h-auto" />
                </div>

                <div class="md:w-1/2 space-y-12">
                    <div>
                        <div class="flex flex-col items-start gap-2">
                            <Icon name="heroicons:device-phone-mobile" class="w-16 h-16 text-purple-berry" />
                            <h3 class="text-2xl font-bold text-gray-900 mb-2">Native Performance</h3>
                        </div>
                        <p class="text-gray-600 text-lg">
                            Build with Swift for iOS and Kotlin for Android. Pure native apps that deliver blazing-fast performance, smooth animations, and full access to device capabilities.
                        </p>
                    </div>

                    <div>
                        <div class="flex flex-col items-start gap-2">
                            <Icon name="heroicons:sparkles" class="w-16 h-16 text-purple-berry" />
                            <h3 class="text-2xl font-bold text-gray-900 mb-2">AI-First Architecture</h3>
                        </div>
                        <p class="text-gray-600 text-lg">
                            Integrate AI agents, voice recognition, computer vision, and ML models directly into your app. On-device processing for privacy, cloud integrations for scale.
                        </p>
                    </div>

                    <div>
                        <div class="flex flex-col items-start gap-2">
                            <Icon name="heroicons:check-circle" class="w-16 h-16 text-purple-berry" />
                            <h3 class="text-2xl font-bold text-gray-900 mb-2">App Store Ready</h3>
                        </div>
                        <p class="text-gray-600 text-lg">
                            Complete guidance through Apple App Store and Google Play submission. We handle compliance, security reviews, app optimization, and launch strategy.
                        </p>
                    </div>
                </div>
            </div>
        </section>

        <hr class="border-gray-300 my-12" />

        <!-- The Development Journey -->
        <section id="journey" class="max-w-6xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
            <div class="text-center mb-12">
                <h2 class="text-4xl font-extrabold text-berry tracking-tight sm:text-5xl">
                    Your Path from Concept to Launch
                </h2>
                <p class="mt-4 text-xl text-gray-600 max-w-2xl mx-auto">
                    Our proven development process ensures your app reaches both app stores on time, on budget
                </p>
            </div>

            <!-- Timeline -->
            <div class="space-y-8">
                <!-- Phase 1: Strategy & Design -->
                <div class="bg-gradient-to-r from-purple-berry to-indigo-600 text-white p-8 rounded-lg shadow-lg">
                    <div class="flex items-start gap-6">
                        <div class="flex-shrink-0 w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                            <span class="text-3xl font-bold">1</span>
                        </div>
                        <div>
                            <h3 class="text-2xl font-bold mb-2">Strategy & Discovery</h3>
                            <p class="text-lg mb-3">
                                We understand your vision, target audience, and business goals. Market research, competitive analysis, and user research inform the roadmap.
                            </p>
                            <ul class="space-y-1 text-sm">
                                <li>✓ Product vision & requirements workshop</li>
                                <li>✓ User personas & journey mapping</li>
                                <li>✓ Feature prioritization (MVP strategy)</li>
                                <li>✓ Technical architecture planning</li>
                            </ul>
                        </div>
                    </div>
                </div>

                <!-- Phase 2: Design -->
                <div class="bg-white border-2 border-purple-berry p-8 rounded-lg shadow-lg">
                    <div class="flex items-start gap-6">
                        <div class="flex-shrink-0 w-16 h-16 bg-purple-berry bg-opacity-20 rounded-full flex items-center justify-center">
                            <span class="text-3xl font-bold text-purple-berry">2</span>
                        </div>
                        <div>
                            <h3 class="text-2xl font-bold text-gray-900 mb-2">UI/UX Design</h3>
                            <p class="text-gray-600 text-lg mb-3">
                                Beautiful, intuitive interfaces designed for both iOS and Android. We follow platform guidelines while creating a cohesive user experience.
                            </p>
                            <ul class="space-y-1 text-gray-600 text-sm">
                                <li>✓ Wireframing & prototyping</li>
                                <li>✓ iOS HIG & Material Design compliance</li>
                                <li>✓ Interactive prototypes & user testing</li>
                                <li>✓ Design system & component library</li>
                            </ul>
                        </div>
                    </div>
                </div>

                <!-- Phase 3: Development -->
                <div class="bg-white border-2 border-purple-berry p-8 rounded-lg shadow-lg">
                    <div class="flex items-start gap-6">
                        <div class="flex-shrink-0 w-16 h-16 bg-purple-berry bg-opacity-20 rounded-full flex items-center justify-center">
                            <span class="text-3xl font-bold text-purple-berry">3</span>
                        </div>
                        <div>
                            <h3 class="text-2xl font-bold text-gray-900 mb-2">Native Development</h3>
                            <p class="text-gray-600 text-lg mb-3">
                                Parallel development for iOS (Swift) and Android (Kotlin). Clean architecture, automated testing, CI/CD pipelines, and regular build releases.
                            </p>
                            <ul class="space-y-1 text-gray-600 text-sm">
                                <li>✓ Native Swift & Kotlin development</li>
                                <li>✓ RESTful & GraphQL API integration</li>
                                <li>✓ Local database & sync strategies</li>
                                <li>✓ Push notifications & deep linking</li>
                                <li>✓ Analytics & crash reporting integration</li>
                                <li>✓ Security & authentication (OAuth, biometrics)</li>
                            </ul>
                        </div>
                    </div>
                </div>

                <!-- Phase 4: Testing & Optimization -->
                <div class="bg-white border-2 border-purple-berry p-8 rounded-lg shadow-lg">
                    <div class="flex items-start gap-6">
                        <div class="flex-shrink-0 w-16 h-16 bg-purple-berry bg-opacity-20 rounded-full flex items-center justify-center">
                            <span class="text-3xl font-bold text-purple-berry">4</span>
                        </div>
                        <div>
                            <h3 class="text-2xl font-bold text-gray-900 mb-2">QA & Optimization</h3>
                            <p class="text-gray-600 text-lg mb-3">
                                Rigorous testing across devices, OS versions, and networks. Performance optimization, battery efficiency, and memory management tuning.
                            </p>
                            <ul class="space-y-1 text-gray-600 text-sm">
                                <li>✓ Functional & regression testing</li>
                                <li>✓ Device testing (various screen sizes, OS versions)</li>
                                <li>✓ Network condition testing (3G, 4G, 5G, offline)</li>
                                <li>✓ Performance profiling & optimization</li>
                                <li>✓ Security & penetration testing</li>
                                <li>✓ User acceptance testing (UAT)</li>
                            </ul>
                        </div>
                    </div>
                </div>

                <!-- Phase 5: App Store Submission -->
                <div class="bg-white border-2 border-purple-berry p-8 rounded-lg shadow-lg">
                    <div class="flex items-start gap-6">
                        <div class="flex-shrink-0 w-16 h-16 bg-purple-berry bg-opacity-20 rounded-full flex items-center justify-center">
                            <span class="text-3xl font-bold text-purple-berry">5</span>
                        </div>
                        <div>
                            <h3 class="text-2xl font-bold text-gray-900 mb-2">App Store Submission & Launch</h3>
                            <p class="text-gray-600 text-lg mb-3">
                                Expert handling of both Apple App Store and Google Play submission. We manage reviews, respond to feedback, and ensure approval on first attempt when possible.
                            </p>
                            <ul class="space-y-1 text-gray-600 text-sm">
                                <li>✓ App Store & Google Play account setup</li>
                                <li>✓ Screenshots, descriptions, keywords optimization (ASO)</li>
                                <li>✓ Privacy policy & terms review</li>
                                <li>✓ App signing & provisioning certificates</li>
                                <li>✓ Release notes & version management</li>
                                <li>✓ Launch PR & app marketing strategy</li>
                            </ul>
                        </div>
                    </div>
                </div>

                <!-- Phase 6: Post-Launch -->
                <div class="bg-gradient-to-r from-purple-berry to-indigo-600 text-white p-8 rounded-lg shadow-lg">
                    <div class="flex items-start gap-6">
                        <div class="flex-shrink-0 w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                            <span class="text-3xl font-bold">6</span>
                        </div>
                        <div>
                            <h3 class="text-2xl font-bold mb-2">Support & Continuous Improvement</h3>
                            <p class="text-lg mb-3">
                                Post-launch monitoring, bug fixes, feature updates, and OS compatibility maintenance. Analytics-driven improvements based on user feedback.
                            </p>
                            <ul class="space-y-1 text-sm">
                                <li>✓ 24/7 monitoring & crash reporting</li>
                                <li>✓ Regular updates for new iOS/Android versions</li>
                                <li>✓ Feature enhancements based on user data</li>
                                <li>✓ App Store optimization & rating management</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Technology Stack -->
        <section class="bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
            <div class="max-w-6xl mx-auto">
                <h2 class="text-4xl font-extrabold text-berry mb-12 text-center">Our Mobile Tech Stack</h2>
                <div class="grid md:grid-cols-2 gap-12">
                    <div class="bg-white p-8 rounded-lg shadow-md">
                        <div class="flex items-center mb-6">
                            <Icon name="heroicons:device-mobile" class="w-10 h-10 text-purple-berry mr-3" />
                            <h3 class="text-2xl font-bold text-gray-900">iOS Development</h3>
                        </div>
                        <ul class="space-y-3 text-gray-600">
                            <li class="flex items-start">
                                <span class="text-purple-berry mr-3 font-bold">•</span>
                                <span><strong>Language:</strong> Swift 5.9+</span>
                            </li>
                            <li class="flex items-start">
                                <span class="text-purple-berry mr-3 font-bold">•</span>
                                <span><strong>UI Frameworks:</strong> SwiftUI, UIKit</span>
                            </li>
                            <li class="flex items-start">
                                <span class="text-purple-berry mr-3 font-bold">•</span>
                                <span><strong>Architecture:</strong> MVVM, Clean Architecture</span>
                            </li>
                            <li class="flex items-start">
                                <span class="text-purple-berry mr-3 font-bold">•</span>
                                <span><strong>Databases:</strong> Core Data, Realm, SQLite</span>
                            </li>
                            <li class="flex items-start">
                                <span class="text-purple-berry mr-3 font-bold">•</span>
                                <span><strong>APIs:</strong> URLSession, Alamofire</span>
                            </li>
                            <li class="flex items-start">
                                <span class="text-purple-berry mr-3 font-bold">•</span>
                                <span><strong>Minimum Deployment:</strong> iOS 14+</span>
                            </li>
                        </ul>
                    </div>

                    <div class="bg-white p-8 rounded-lg shadow-md border-2 border-purple-berry">
                        <div class="flex items-center mb-6">
                            <Icon name="heroicons:device-mobile" class="w-10 h-10 text-purple-berry mr-3" />
                            <h3 class="text-2xl font-bold text-gray-900">Android Development</h3>
                        </div>
                        <ul class="space-y-3 text-gray-600">
                            <li class="flex items-start">
                                <span class="text-purple-berry mr-3 font-bold">•</span>
                                <span><strong>Language:</strong> Kotlin 1.9+</span>
                            </li>
                            <li class="flex items-start">
                                <span class="text-purple-berry mr-3 font-bold">•</span>
                                <span><strong>UI Frameworks:</strong> Jetpack Compose, XML Layouts</span>
                            </li>
                            <li class="flex items-start">
                                <span class="text-purple-berry mr-3 font-bold">•</span>
                                <span><strong>Architecture:</strong> MVVM, Clean Architecture</span>
                            </li>
                            <li class="flex items-start">
                                <span class="text-purple-berry mr-3 font-bold">•</span>
                                <span><strong>Databases:</strong> Room, Realm, SQLite</span>
                            </li>
                            <li class="flex items-start">
                                <span class="text-purple-berry mr-3 font-bold">•</span>
                                <span><strong>APIs:</strong> Retrofit, OkHttp</span>
                            </li>
                            <li class="flex items-start">
                                <span class="text-purple-berry mr-3 font-bold">•</span>
                                <span><strong>Minimum SDK:</strong> Android 9+</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <!-- Shared Services -->
                <div class="mt-12 bg-white p-8 rounded-lg shadow-md">
                    <h3 class="text-2xl font-bold text-gray-900 mb-6">Cross-Platform Services</h3>
                    <div class="grid md:grid-cols-3 gap-6">
                        <div>
                            <h4 class="font-bold text-purple-berry mb-3">Backend Integration</h4>
                            <ul class="text-gray-600 text-sm space-y-2">
                                <li>• REST APIs & GraphQL</li>
                                <li>• Firebase & Firestore</li>
                                <li>• AWS Mobile services</li>
                                <li>• Real-time sync</li>
                            </ul>
                        </div>
                        <div>
                            <h4 class="font-bold text-purple-berry mb-3">AI & ML</h4>
                            <ul class="text-gray-600 text-sm space-y-2">
                                <li>• TensorFlow Lite</li>
                                <li>• Core ML (iOS)</li>
                                <li>• TensorFlow (Android)</li>
                                <li>• LLM integration</li>
                            </ul>
                        </div>
                        <div>
                            <h4 class="font-bold text-purple-berry mb-3">Analytics & Monitoring</h4>
                            <ul class="text-gray-600 text-sm space-y-2">
                                <li>• Firebase Analytics</li>
                                <li>• Crashlytics</li>
                                <li>• Custom tracking</li>
                                <li>• Performance monitoring</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Pricing -->
        <section class="bg-gradient-to-r from-purple-berry to-indigo-600 text-white py-16 px-4 sm:px-6 lg:px-8">
            <div class="max-w-4xl mx-auto text-center">
                <h2 class="text-4xl font-extrabold mb-6">Flexible Engagement Models</h2>
                <div class="grid md:grid-cols-2 gap-8 mt-12">
                    <div class="bg-white bg-opacity-10 p-8 rounded-lg backdrop-blur">
                        <h3 class="text-2xl font-bold mb-4">Fixed-Scope Development</h3>
                        <ul class="text-left space-y-3 mb-6">
                            <li class="flex items-start">
                                <Icon name="heroicons:check" class="w-5 h-5 mr-3 mt-1 flex-shrink-0" />
                                <span>MVP to full-featured apps</span>
                            </li>
                            <li class="flex items-start">
                                <Icon name="heroicons:check" class="w-5 h-5 mr-3 mt-1 flex-shrink-0" />
                                <span>Both iOS & Android included</span>
                            </li>
                            <li class="flex items-start">
                                <Icon name="heroicons:check" class="w-5 h-5 mr-3 mt-1 flex-shrink-0" />
                                <span>App Store submission included</span>
                            </li>
                        </ul>
                        <p class="text-2xl font-bold">$25,000 - $150,000+</p>
                        <p class="text-sm mt-2">Varies by complexity</p>
                    </div>

                    <div class="bg-white p-8 rounded-lg">
                        <h3 class="text-2xl font-bold text-gray-900 mb-4">Dedicated Team Retainer</h3>
                        <ul class="text-left space-y-3 mb-6 text-gray-700">
                            <li class="flex items-start">
                                <Icon name="heroicons:check" class="w-5 h-5 text-purple-berry mr-3 mt-1 flex-shrink-0" />
                                <span>Ongoing development & support</span>
                            </li>
                            <li class="flex items-start">
                                <Icon name="heroicons:check" class="w-5 h-5 text-purple-berry mr-3 mt-1 flex-shrink-0" />
                                <span>Sprint-based feature releases</span>
                            </li>
                            <li class="flex items-start">
                                <Icon name="heroicons:check" class="w-5 h-5 text-purple-berry mr-3 mt-1 flex-shrink-0" />
                                <span>OS updates & maintenance</span>
                            </li>
                        </ul>
                        <p class="text-2xl font-bold text-purple-berry">$5,000 - $15,000/month</p>
                        <p class="text-sm text-gray-600 mt-2">Flexible team size</p>
                    </div>
                </div>
            </div>
        </section>

        <div class="text-center my-16">
            <NuxtLink to="/#contact"
                class="inline-block px-8 py-4 bg-gray-700 text-white font-bold text-lg rounded-full shadow-lg hover:bg-berry transition-colors duration-300">
                Start Your App Journey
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
    title: 'Native iOS & Android App Development — WeBerry Nepal',
    description: 'End-to-end iOS and Android mobile app development in Nepal, from concept to App Store and Google Play launch with AI built in.',
    keywords: 'mobile app development Nepal, iOS app development, Android app development, React Native, Swift, Kotlin, Lalitpur',
    path: '/services/native-mobile-apps',
    schema: {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Native iOS & Android App Development',
        provider: { '@type': 'Organization', name: 'WeBerry', url: 'https://weberry.com.np' },
        areaServed: 'NP',
        url: 'https://weberry.com.np/services/native-mobile-apps',
    },
});
</script>
