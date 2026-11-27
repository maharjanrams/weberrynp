<script setup lang="ts">
/** Cloudflare Turnstile checkbox. Emits the token when passed, and null when it expires or fails. */
const emit = defineEmits<{ (e: 'token', value: string | null): void }>();
const props = defineProps<{ resetKey?: number }>();

interface TurnstileApi {
    render: (el: HTMLElement, options: Record<string, unknown>) => string;
    reset: (id: string) => void;
    remove: (id: string) => void;
}

const siteKey = useRuntimeConfig().public.turnstileSiteKey as string;
const box = ref<HTMLElement | null>(null);
let widgetId: string | null = null;
let api: TurnstileApi | null = null;

const SCRIPT_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

function loadScript(): Promise<TurnstileApi> {
    const w = window as unknown as { turnstile?: TurnstileApi };
    if (w.turnstile) return Promise.resolve(w.turnstile);
    return new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = SCRIPT_SRC;
        script.async = true;
        script.onload = () => (w.turnstile ? resolve(w.turnstile) : reject(new Error('Turnstile unavailable')));
        script.onerror = () => reject(new Error('Turnstile failed to load'));
        document.head.appendChild(script);
    });
}

onMounted(async () => {
    try {
        api = await loadScript();
        if (!box.value) return;
        widgetId = api.render(box.value, {
            sitekey: siteKey,
            theme: 'dark',
            callback: (token: string) => emit('token', token),
            'expired-callback': () => emit('token', null),
            'error-callback': () => emit('token', null),
        });
    } catch {
        emit('token', null);
    }
});

onBeforeUnmount(() => {
    if (api && widgetId) api.remove(widgetId);
});

// A token works once: ask for a new one after each submit
watch(
    () => props.resetKey,
    () => {
        emit('token', null);
        if (api && widgetId) api.reset(widgetId);
    },
);
</script>

<template>
    <div ref="box" class="min-h-[65px]" />
</template>
