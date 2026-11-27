/** Single source of truth for the six service lines shown on the homepage and in the menu. */
export interface ServiceLine {
    icon: string;
    title: string;
    /** Longer text for the homepage card */
    text: string;
    /** One short line for the menu */
    menuText: string;
    /** Deeper pages for this line (shown as links on the homepage card) */
    links: { to: string; label: string }[] | null;
    cta: { to: string; label: string };
}

export const serviceLines: ServiceLine[] = [
    {
        icon: 'heroicons:sparkles',
        title: 'AI Solutions',
        text: 'Agents that take action, voice AI that answers the phone, and automation that clears manual work, all running on your own data.',
        menuText: 'Support agents, voice AI, automation and AI search.',
        links: [
            { to: '/services/ai-support-agents', label: 'Action-taking AI support' },
            { to: '/services/voice-omnichannel', label: 'Voice and omnichannel AI' },
            { to: '/services/backend-automation', label: 'Backend AI automation' },
            { to: '/services/ai-personalization', label: 'AI-enhanced personalization' },
            { to: '/services/ai-discoverability', label: 'AI discoverability (GEO)' },
        ],
        cta: { to: '/services/ai-support-agents', label: 'Explore AI solutions' },
    },
    {
        icon: 'heroicons:device-phone-mobile',
        title: 'Mobile Apps',
        text: 'iOS and Android apps from concept to store submission, with AI built in and a smooth experience even on weak connections.',
        menuText: 'iOS and Android apps, from idea to the app stores.',
        links: null,
        cta: { to: '/services/native-mobile-apps', label: 'Explore mobile apps' },
    },
    {
        icon: 'heroicons:shopping-cart',
        title: 'Web & eCommerce',
        text: 'Fast, accessible websites and online shops built with Next.js, Vue and Shopify, kept secure and up to date.',
        menuText: 'Websites and online shops, built and looked after.',
        links: [
            { to: '/services/website-design-development', label: 'Custom web development' },
            { to: '/services/website-management', label: 'Website management and support' },
        ],
        cta: { to: '/services/website-design-development', label: 'Explore web and eCommerce' },
    },
    {
        icon: 'heroicons:light-bulb',
        title: 'Product Development',
        text: 'Turn an idea into a working product: scoping, design, build and launch, with a team that stays on to improve it.',
        menuText: 'From idea to a launched, working product.',
        links: null,
        cta: { to: '/#contact', label: 'Talk about your product' },
    },
    {
        icon: 'heroicons:user-group',
        title: 'Team as a Service',
        text: 'Add engineers from our Kathmandu team to yours, working in your tools and your hours, without the cost of hiring.',
        menuText: 'Kathmandu engineers working as part of your team.',
        links: null,
        cta: { to: '/#contact', label: 'Talk about your team' },
    },
    {
        icon: 'heroicons:cloud',
        title: 'DevOps & Cloud',
        text: 'Reliable hosting, automated deployments and monitoring, so what we build stays fast, secure and online.',
        menuText: 'Hosting, deployments and monitoring that stay reliable.',
        links: null,
        cta: { to: '/#contact', label: 'Talk about your cloud' },
    },
];
