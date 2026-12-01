<template>
    <section id="contact" class="py-16 px-4 sm:px-6 lg:px-8 bg-dark-bg-header rounded-xl shadow-md m-4">
        <div class="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
            <!-- Left Section: Heading and Contact Info -->
            <div class="text-white">
                <h2 class="text-4xl sm:text-6xl lg:text-7xl font-bold mb-2">
                    READY TO CONNECT<span>?</span>
                </h2>
                <h2 class="text-3xl sm:text-5xl font-bold mb-8 leading-tight">
                    LET'S CHAT!
                </h2>

                <!-- Contact Info -->
                <div class="space-y-1 mb-6">
                    <p class="text-lg font-semibold mt-6">LOCATION</p>
                    <p class="text-xl font-bold">🇳🇵 Lalitpur, Nepal</p>
                    <p class="text-sm text-gray-300">Serving businesses across Nepal</p>
                </div>

                <div class="space-y-1 mb-8">
                    <p class="text-lg font-semibold">EMAIL</p>
                    <p class="text-xl font-bold"><ObfuscatedEmail link /></p>
                </div>
            </div>

            <!-- Right Section: Contact Form -->
            <div>
                <form class="space-y-6" @submit.prevent="handleFormSubmission">
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <input type="text" v-model="form.fullName" placeholder="Full Name"
                            class="w-full p-4 bg-transparent border-2 border-white rounded-lg placeholder-white text-white focus:outline-none focus:border-berry-200"
                            required />
                        <input type="text" v-model="form.businessName"
                            placeholder="Business Name"
                            class="w-full p-4 bg-transparent border-2 border-white rounded-lg placeholder-white text-white focus:outline-none focus:border-berry-200" />
                    </div>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <input type="email" v-model="form.email" placeholder="Email"
                            class="w-full p-4 bg-transparent border-2 border-white rounded-lg placeholder-white text-white focus:outline-none focus:border-berry-200"
                            required />
                        <input type="tel" v-model="form.mobile" placeholder="Mobile"
                            class="w-full p-4 bg-transparent border-2 border-white rounded-lg placeholder-white text-white focus:outline-none focus:border-berry-200" />
                    </div>
                    <div>
                        <textarea v-model="form.projectDetails"
                            placeholder="Tell us about your project" rows="5"
                            class="w-full p-4 bg-transparent border-2 border-white rounded-lg placeholder-white text-white focus:outline-none focus:border-berry-200 resize-y"
                            required></textarea>
                    </div>
                    <TurnstileWidget :reset-key="turnstileReset" @token="turnstileToken = $event" />
                    <!-- Honeypot: hidden from people, filled in by bots -->
                    <input type="text" v-model="form.website" tabindex="-1" autocomplete="off" aria-hidden="true"
                        class="absolute -left-[9999px] h-0 w-0 opacity-0" />
                    <div class="text-right">
                        <button type="submit" :disabled="isSending"
                            class="px-10 py-4 bg-purple-berry text-white font-semibold rounded-full shadow-lg hover:bg-berry transition-colors duration-300 focus:outline-none focus:ring-4 focus:ring-white/50 disabled:opacity-60">
                            {{ isSending ? 'Sending…' : 'Submit' }}
                        </button>
                    </div>
                    <!-- Message Display -->
                    <div v-if="message.text"
                        :class="['mt-4 p-3 rounded-lg text-center', message.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800']">
                        {{ message.text }}
                    </div>
                </form>
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
    import { ref } from 'vue';

    const emptyForm = () => ({
        fullName: '',
        businessName: '',
        email: '',
        mobile: '',
        projectDetails: '',
        website: '', // honeypot
    });

    const form = ref(emptyForm());
    const isSending = ref(false);
    const turnstileToken = ref<string | null>(null);
    const turnstileReset = ref(0);

    const message = ref({
        text: '',
        type: '', // 'success' or 'error'
    });

    const showMessage = (text: string, type: 'success' | 'error') => {
        message.value = { text, type };
        // Hide the message after 1 minute
        setTimeout(() => {
            message.value = { text: '', type: '' };
        }, 60000);
    };

    const handleFormSubmission = async () => {
        message.value = { text: '', type: '' };
        if (!turnstileToken.value) {
            showMessage('Please tick the box to show you are human.', 'error');
            return;
        }
        isSending.value = true;

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...form.value, turnstileToken: turnstileToken.value }),
            });
            const result = await response.json().catch(() => ({}));

            if (!response.ok) {
                showMessage(result.error || 'An error occurred while sending your message. Please try again.', 'error');
                return;
            }

            showMessage('Your message has been sent! We will get back to you soon.', 'success');
            form.value = emptyForm();
        } catch (error) {
            console.error('Error submitting form:', error);
            showMessage('An error occurred while sending your message. Please try again.', 'error');
        } finally {
            isSending.value = false;
            turnstileReset.value++;
        }
    };
</script>

<style scoped>

</style>
