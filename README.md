```
__        __   _                          
\ \      / /__| |__   ___ _ __ _ __ _   _ 
 \ \ /\ / / _ \ '_ \ / _ \ '__| '__| | | |
  \ V  V /  __/ |_) |  __/ |  | |  | |_| |
   \_/\_/ \___|_.__/ \___|_|  |_|   \__, |
                                    |___/ 

      W E B E R R Y   W E B S I T E             
```

A modern, statically generated website built with Nuxt 3, powered by Yarn Plug’n’Play, 
and deployed to Cloudflare Pages.

Maintained by the team at **Weberry**, a digital solutions company.

---

## 🛠️ Setup

Install dependencies using **Yarn**:

```bash
yarn install --immutable
```

## 🚀 Development
Start the local development server:

```bash
yarn dev
```

## 🏗️ Production

Build the static site for production:

```bash
yarn generate
```

## 📦 Deployment

Deployment is handled via GitHub Actions and Cloudflare Pages.

Deploy the generated site to the Weberry Cloudflare Worker (static assets) with Wrangler:

```bash
npx wrangler login      # first time only
yarn deploy             # nuxt generate, then wrangler deploy
yarn deploy:preview     # uploads a new version without making it live
```

The contact form posts to `/api/contact` (see `worker/index.ts`), which emails the enquiry to `hello@weberry.com.np`. One-time setup:

```bash
npx wrangler secret put TURNSTILE_SECRET            # Cloudflare Turnstile secret key for the site
NUXT_PUBLIC_TURNSTILE_SITE_KEY=<site key> yarn deploy   # the site key is baked in when the site is generated
```

Without the site key, the build uses Cloudflare's test key, which only works for local development.
The sender address in `wrangler.jsonc` must be on a domain set up for sending with Cloudflare Email Service.

The Worker name and asset folder are set in `wrangler.jsonc`. The `name` must match the existing Worker in the Cloudflare dashboard.

## 🧾 Tech Stack

  - Nuxt 3
  - Tailwind CSS
  - Yarn PnP
  - Cloudflare Pages
  - Wrangler CLI

## 💡 About Weberry

Weberry builds tailored digital solutions for modern businesses from web development to scalable cloud infrastructure.

Learn more at: [weberry.com.au](https://weberry.com.au)
