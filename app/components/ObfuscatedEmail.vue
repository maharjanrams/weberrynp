<script setup lang="ts">
/**
 * Shows an email address without writing it into the page's HTML.
 * The static page only contains "name [at] domain"; the real address appears after the page loads in a browser,
 * so simple scrapers that read the raw HTML never see it. With `link`, it becomes a mailto link.
 */
const props = withDefaults(defineProps<{ user?: string; domain?: string; link?: boolean }>(), {
    user: 'hello',
    domain: 'weberry.com.np',
    link: false,
});

const ready = ref(false);
onMounted(() => {
    ready.value = true;
});

const address = computed(() => `${props.user}@${props.domain}`);
</script>

<template>
    <a v-if="ready && link" :href="`mailto:${address}`" class="hover:underline">{{ address }}</a>
    <span v-else-if="ready">{{ address }}</span>
    <span v-else>{{ user }} [at] {{ domain }}</span>
</template>
