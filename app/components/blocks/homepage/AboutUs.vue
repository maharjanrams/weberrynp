<template>
	<section class="w-full flex justify-center p-8 md:p-16">
		<div class="max-w-7xl flex flex-col md:flex-row items-center md:items-start gap-8">
			<div class="w-full md:w-1/2 max-w-3xl mx-auto md:mx-0">
				<h1 class="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-berry uppercase mb-6 sm:mb-8">
					AI Engineering Built in Nepal
				</h1>
				<p class="text-lg text-gray-700 mb-4 leading-relaxed">
					Headquartered in <strong>Kathmandu, Nepal</strong>, WeBerry is an AI-first technology company building <i>intelligent digital ecosystems</i> that automate workflows, elevate customer experiences, and drive measurable growth.
				</p>
				<p class="text-lg text-gray-700 mb-4 leading-relaxed">
					From autonomous support agents and 24/7 voice AI to RAG pipelines, backend automation, and modern web and mobile apps, our engineering team combines deep AI expertise with reliable product delivery.
				</p>
				<p class="text-lg text-gray-700 mb-4 leading-relaxed">
					We partner with ambitious startups and enterprises in Nepal and around the world—delivering production-grade AI systems at competitive speed and scale.
				</p>
				<NuxtLink
                    to="/about-us"
                    class="mt-8 px-6 py-5 bg-gray-700 text-white font-semibold rounded-full hover:bg-berry hover:text-white transition-colors duration-300 inline-flex items-center gap-2"
                >
                    <span>Read More..</span>
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fill-rule="evenodd"
                            d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z"
                            clip-rule="evenodd" />
                    </svg>
                </NuxtLink>
			</div>
			<div class="w-full md:w-1/2 flex justify-center">
				<NuxtImg src="/about-us.jpg" class="w-[80%] h-auto" />
			</div>
		</div>
	</section>
</template>

<script setup lang="ts">
// This is a static component and does not require any script logic.
// The `lang="ts"` is included as requested.
</script>

<style scoped>
/* Scoped styles can be added here if needed, but Tailwind CSS handles all current styling. */
</style>
