export interface PageSeoOptions {
    title: string;
    description: string;
    keywords?: string;
    path: string;
    ogTitle?: string;
    ogDescription?: string;
    ogType?: 'website' | 'article';
    schema?: Record<string, unknown> | Record<string, unknown>[];
}

const SITE_URL = 'https://weberry.com.np';
const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`;

/**
 * Sets canonical link, OpenGraph, Twitter Card, meta tags, and optional JSON-LD structured data
 * using Nuxt's native head management.
 */
export function usePageSeo(options: PageSeoOptions) {
    const canonicalUrl = options.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${options.path}`;
    const ogTitle = options.ogTitle || options.title;
    const ogDescription = options.ogDescription || options.description;

    useSeoMeta({
        title: options.title,
        description: options.description,
        keywords: options.keywords,
        ogTitle,
        ogDescription,
        ogType: options.ogType || 'website',
        ogUrl: canonicalUrl,
        ogSiteName: 'WeBerry',
        ogLocale: 'en_US',
        ogImage: DEFAULT_OG_IMAGE,
        twitterCard: 'summary_large_image',
        twitterTitle: ogTitle,
        twitterDescription: ogDescription,
        twitterImage: DEFAULT_OG_IMAGE,
    });

    const script: { type: string; innerHTML: string }[] = [];
    if (options.schema) {
        const items = Array.isArray(options.schema) ? options.schema : [options.schema];
        for (const item of items) {
            script.push({
                type: 'application/ld+json',
                innerHTML: JSON.stringify(item),
            });
        }
    }

    useHead({
        link: [{ rel: 'canonical', href: canonicalUrl }],
        script,
    });
}
