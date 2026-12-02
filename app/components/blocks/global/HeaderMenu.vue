<script setup lang="ts">
    import { Icon } from '@iconify/vue';
    import {
        NavigationMenuContent,
        NavigationMenuItem,
        NavigationMenuLink,
        NavigationMenuList,
        NavigationMenuRoot,
        NavigationMenuTrigger,
        NavigationMenuViewport,
    } from 'reka-ui';
    import { ref } from 'vue';
    import { serviceLines } from '~/data/serviceLines';

    // A state variable to control the visibility of the main mobile menu
    const isMobileMenuOpen = ref(false);
    // A state variable to track which mobile submenu is open
    const openSubmenu = ref<string | null>(null);
    const currentTrigger = ref('');

    // Toggle the main mobile menu's state
    function toggleMobileMenu() {
        isMobileMenuOpen.value = !isMobileMenuOpen.value;
        // Close any open submenus when the main menu closes
        if (!isMobileMenuOpen.value) {
            openSubmenu.value = null;
        }
    }

    // Toggle a specific submenu by its ID
    function toggleSubmenu(menuId: string) {
        openSubmenu.value = openSubmenu.value === menuId ? null : menuId;
    }
</script>

<template>
    <header class="relative w-full flex justify-center py-4 px-4 sm:px-6 lg:px-8 z-[1]">
        <div class="bg-dark-bg-header rounded-full p-2 flex items-center justify-between shadow-lg max-w-7xl w-full">
            <!-- Logo Section -->
            <div class="flex pl-4">
                <a href="/" title="weBerry Home" class="flex items-center space-x-2">
                    <span class="text-white text-2xl font-bold">we<strong class="underline text-berry">B</strong>erry</span>
                    <NuxtImg src="/cherries-icon.svg" class="w-6 h-auto" />
                </a>
            </div>

            <!-- Main Navigation Links (Desktop) -->
            <!-- This navigation is hidden on small screens and shown on large screens -->
            <nav class="hidden lg:flex flex-grow justify-center">
                <NavigationMenuRoot
                    v-model="currentTrigger"
                    class="relative z-[1] flex justify-center flex-grow"
                >
                    <NavigationMenuList class="center m-0 flex list-none rounded-lg bg-transparent p-1">

                        <!-- Services Dropdown -->
                        <NavigationMenuItem>
                            <NavigationMenuTrigger
                                class="text-white hover:bg-purple-berry/20 focus:shadow-none group flex select-none items-center justify-between gap-[2px] rounded-[4px] px-3 py-2 text-sm font-medium leading-none outline-none focus:shadow-[0_0_0_2px]"
                            >
                                Services
                                <Icon
                                    icon="radix-icons:caret-down"
                                    class="text-white relative top-[1px] transition-transform duration-[150ms] ease-in group-data-[state=open]:-rotate-180"
                                />
                            </NavigationMenuTrigger>
                            <NavigationMenuContent
                                class="bg-dark-bg-header data-[motion=from-start]:animate-enterFromLeft data-[motion=from-end]:animate-enterFromRight data-[motion=to-start]:animate-exitToLeft data-[motion=to-end]:animate-exitToRight absolute top-0 left-0 w-full sm:w-auto rounded-xl shadow-lg"
                            >
                                <ul class="m-0 grid list-none gap-x-[10px] gap-y-[6px] p-[22px] sm:w-[620px] sm:grid-cols-2">
                                    <NavigationMenuLink v-for="line in serviceLines" :key="line.title" as-child>
                                        <a
                                            :href="line.cta.to"
                                            class="block w-full h-full select-none rounded-[6px] p-3 text-[14px] leading-none no-underline outline-none transition-colors hover:bg-dark-hover-bg focus:shadow-[0_0_0_2px] focus:shadow-purple-berry text-white"
                                        >
                                            <div class="font-bold leading-[1.2]">{{ line.title }}</div>
                                            <p class="mt-[5px] leading-[1.4] text-mauve-4">{{ line.menuText }}</p>
                                        </a>
                                    </NavigationMenuLink>
                                </ul>
                            </NavigationMenuContent>
                        </NavigationMenuItem>

                        <!-- Products Link -->
                        <NavigationMenuItem>
                            <NavigationMenuLink
                                class="text-white hover:bg-purple-berry/20 focus:shadow-none block select-none rounded-[4px] px-3 py-2 text-sm font-medium leading-none no-underline outline-none focus:shadow-[0_0_0_2px]"
                                href="/#products"
                            >
                                Products
                            </NavigationMenuLink>
                        </NavigationMenuItem>

                        <!-- About Us Link -->
                        <NavigationMenuItem>
                            <NavigationMenuLink
                                class="text-white hover:bg-purple-berry/20 focus:shadow-none block select-none rounded-[4px] px-3 py-2 text-sm font-medium leading-none no-underline outline-none focus:shadow-[0_0_0_2px]"
                                href="/about-us"
                            >
                                About Us
                            </NavigationMenuLink>
                        </NavigationMenuItem>
                        
                        <!-- Contact Us Dropdown -->
                        <NavigationMenuItem>
                            <NavigationMenuTrigger
                                class="text-white hover:bg-purple-berry/20 focus:shadow-none group flex select-none items-center justify-between gap-[2px] rounded-[4px] px-3 py-2 text-sm font-medium leading-none outline-none focus:shadow-[0_0_0_2px]"
                            >
                                Contact Us
                                <Icon
                                    icon="radix-icons:caret-down"
                                    class="text-white relative top-[1px] transition-transform duration-[150ms] ease-in group-data-[state=open]:-rotate-180"
                                />
                            </NavigationMenuTrigger>
                            <NavigationMenuContent
                                class="bg-dark-bg-header data-[motion=from-start]:animate-enterFromLeft data-[motion=from-end]:animate-enterFromRight data-[motion=to-start]:animate-exitToLeft data-[motion=to-end]:animate-exitToRight absolute top-0 left-0 w-full sm:w-auto rounded-xl shadow-lg"
                            >
                                <ul class="one m-0 grid list-none gap-x-[10px] p-[22px] sm:w-[500px] sm:grid-cols-[0.75fr_1fr]">
                                    <li class="row-span-3 grid">
                                        <NavigationMenuLink as-child>
                                            <a
                                                class="bg-gradient-to-br from-purple-9 to-indigo-9 flex h-full w-full select-none flex-col justify-end rounded-lg p-[25px] no-underline outline-none focus:shadow-[0_0_0_2px] focus:shadow-purple-berry"
                                                href="/#contact"
                                            >
                                                <img
                                                    class="w-50 h-50 object-cover shadow-lg"
                                                    src="/contact-maps.png"
                                                    alt="weBerry Nepal Headquarters"
                                                />
                                                <div class="mt-4 mb-[7px] text-[18px] font-medium leading-[1.2] text-white">Nepal Headquarters</div>
                                                <p class="text-mauve-4 text-[14px] leading-[1.3]">Based in Lalitpur, Nepal — your local AI &amp; software engineering partner.</p>
                                            </a>
                                        </NavigationMenuLink>
                                    </li>

                                    <NavigationMenuLink as-child>
                                        <a
                                            href="/#contact"
                                            class="block w-full h-full select-none rounded-[6px] p-3 text-[14px] leading-none no-underline outline-none transition-colors hover:bg-dark-hover-bg focus:shadow-[0_0_0_2px] focus:shadow-purple-berry text-white"
                                        >
                                            <div class="font-bold leading-[1.2]">🇳🇵 Lalitpur Office</div>
                                            <p class="mt-[5px] leading-[1.4] text-mauve-4">Lalitpur, Nepal</p>
                                        </a>
                                    </NavigationMenuLink>
                                    <NavigationMenuLink as-child>
                                        <a
                                            href="/#contact"
                                            class="block w-full h-full select-none rounded-[6px] p-3 text-[14px] leading-none no-underline outline-none transition-colors hover:bg-dark-hover-bg focus:shadow-[0_0_0_2px] focus:shadow-purple-berry text-white"
                                        >
                                            <div class="font-bold leading-[1.2]">Email Us</div>
                                            <p class="mt-[5px] leading-[1.4] text-mauve-4"><ObfuscatedEmail /></p>
                                        </a>
                                    </NavigationMenuLink>
                                    <NavigationMenuLink as-child>
                                        <a
                                            href="/#contact"
                                            class="block w-full h-full select-none rounded-[6px] p-3 text-[14px] leading-none no-underline outline-none transition-colors hover:bg-dark-hover-bg focus:shadow-[0_0_0_2px] focus:shadow-purple-berry text-white"
                                        >
                                            <div class="font-bold leading-[1.2]">Serving All of Nepal</div>
                                            <p class="mt-[5px] leading-[1.4] text-mauve-4">Partnering with startups, businesses &amp; enterprises across Nepal</p>
                                        </a>
                                    </NavigationMenuLink>
                                </ul>
                            </NavigationMenuContent>
                        </NavigationMenuItem>
                    </NavigationMenuList>

                    <div class="perspective-[2000px] absolute top-full left-0 flex w-full justify-center ">
                        <NavigationMenuViewport
                            class="data-[state=open]:animate-scaleIn data-[state=closed]:animate-scaleOut relative mt-[10px] h-[var(--reka-navigation-menu-viewport-height)] w-full origin-[top_center] overflow-hidden rounded-xl bg-white transition-[width,_height] duration-300 sm:w-[var(--reka-navigation-menu-viewport-width)] border shadow-sm"
                        />
                    </div>
                </NavigationMenuRoot>
            </nav>

            <!-- Right Section: Theme Toggle, Buttons, and Hamburger Menu -->
            <div class="flex items-center space-x-4">
                <!-- Hamburger Menu Button (only visible on small screens) -->
                <button
                    @click="toggleMobileMenu"
                    class="lg:hidden p-2 rounded-full text-white hover:bg-purple-berry/20 transition-colors duration-200"
                >
                    <Icon icon="radix-icons:hamburger-menu" class="h-6 w-6" />
                </button>

                <!-- Let's Talk Button -->
                <NuxtLink to="/#contact"
                          class="hidden lg:block bg-purple-berry text-white px-6 py-2 rounded-full text-base font-semibold shadow-md hover:bg-purple-berry-hover transition-colors duration-200">
                    Let's Talk
                </NuxtLink>
            </div>
        </div>

        <!-- Mobile Menu (Full-screen overlay) -->
        <Transition
            enter-active-class="duration-300 ease-out"
            enter-from-class="opacity-0 -translate-x-full"
            enter-to-class="opacity-100 translate-x-0"
            leave-active-class="duration-300 ease-in"
            leave-from-class="opacity-100 translate-x-0"
            leave-to-class="opacity-0 -translate-x-full"
        >
            <div
                v-if="isMobileMenuOpen"
                class="fixed inset-0 z-50 bg-dark-bg-header p-6 flex flex-col items-start gap-6 lg:hidden overflow-y-auto"
            >
                <div class="w-full flex justify-between items-center">
                    <!-- Logo in Mobile Menu -->
                    <a href="/" title="weBerry Home" class="flex items-center space-x-2">
                        <span class="text-white text-2xl font-bold">we<strong class="underline text-berry">B</strong>erry</span>
                        <NuxtImg src="/cherries-icon.svg" class="w-6 h-auto" />
                    </a>
                    <!-- Close Button -->
                    <button @click="toggleMobileMenu" class="p-2 text-white hover:bg-purple-berry/20 rounded-full transition-colors duration-200">
                        <Icon icon="radix-icons:cross-2" class="h-6 w-6" />
                    </button>
                </div>

                <!-- Mobile Navigation Links with expandable sections -->
                <nav class="flex flex-col gap-4 text-white text-lg font-medium w-full">
                    <!-- Services Section -->
                    <div class="flex flex-col">
                        <button @click="toggleSubmenu('services')"
                            class="flex justify-between items-center py-2 px-4 rounded-lg hover:bg-purple-berry/20"
                        >
                            <span>Services</span>
                            <Icon
                                icon="radix-icons:caret-down"
                                :class="{ 'rotate-180': openSubmenu === 'services' }"
                                class="h-5 w-5 transition-transform duration-300"
                            />
                        </button>
                        <Transition
                            enter-active-class="duration-300 ease-out"
                            enter-from-class="opacity-0 max-h-0"
                            enter-to-class="opacity-100 max-h-96"
                            leave-active-class="duration-300 ease-in"
                            leave-from-class="opacity-100 max-h-96"
                            leave-to-class="opacity-0 max-h-0"
                        >
                            <div v-if="openSubmenu === 'services'" class="flex flex-col pl-6 mt-2 gap-2 overflow-hidden transition-[max-height] duration-300">
                                <NuxtLink v-for="line in serviceLines" :key="line.title" @click="toggleMobileMenu" :href="line.cta.to" class="py-2 px-4 text-sm rounded-lg hover:bg-purple-berry/20">{{ line.title }}</NuxtLink>
                            </div>
                        </Transition>
                    </div>

                    <!-- Products Link -->
                    <NuxtLink @click="toggleMobileMenu" href="/#products" class="py-2 px-4 rounded-lg hover:bg-purple-berry/20">Products</NuxtLink>

                    <!-- About Us Link (remains a single link) -->
                    <NuxtLink @click="toggleMobileMenu" href="/about-us" class="py-2 px-4 rounded-lg hover:bg-purple-berry/20">About Us</NuxtLink>
                    
                    <!-- Contact Us Section -->
                    <div class="flex flex-col">
                        <button @click="toggleSubmenu('contact')"
                            class="flex justify-between items-center py-2 px-4 rounded-lg hover:bg-purple-berry/20"
                        >
                            <span>Contact Us</span>
                            <Icon
                                icon="radix-icons:caret-down"
                                :class="{ 'rotate-180': openSubmenu === 'contact' }"
                                class="h-5 w-5 transition-transform duration-300"
                            />
                        </button>
                        <Transition
                            enter-active-class="duration-300 ease-out"
                            enter-from-class="opacity-0 max-h-0"
                            enter-to-class="opacity-100 max-h-96"
                            leave-active-class="duration-300 ease-in"
                            leave-from-class="opacity-100 max-h-96"
                            leave-to-class="opacity-0 max-h-0"
                        >
                            <div v-if="openSubmenu === 'contact'" class="flex flex-col pl-6 mt-2 gap-2 overflow-hidden transition-[max-height] duration-300">
                                <NuxtLink @click="toggleMobileMenu" href="/#contact" class="py-2 px-4 text-sm rounded-lg hover:bg-purple-berry/20">🇳🇵 Lalitpur, Nepal</NuxtLink>
                                <NuxtLink @click="toggleMobileMenu" href="/#contact" class="py-2 px-4 text-sm rounded-lg hover:bg-purple-berry/20"><ObfuscatedEmail /></NuxtLink>
                            </div>
                        </Transition>
                    </div>

                    <!-- Let's Talk Button is now also a link inside the menu -->
                    <NuxtLink @click="toggleMobileMenu" to="/#contact"
                              class="bg-purple-berry text-white px-6 py-2 rounded-full text-base font-semibold shadow-md hover:bg-purple-berry-hover transition-colors duration-200 mt-4">
                        Let's Talk
                    </NuxtLink>
                </nav>
            </div>
        </Transition>
    </header>
</template>

<style scoped>
/* You can add custom styles here if needed, but Tailwind should handle most of it */
</style>
