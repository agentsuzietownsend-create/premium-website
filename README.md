# TAO Business Growth

Olawale Taofeek's portfolio and services website. Static HTML, CSS and vanilla JavaScript, deployed on Vercel without a build step.

## Pages and code

- `app1.js`: service/article data, brand header, footer and SPA navigation.
- `app2.js`: homepage, selected-work cards, digital-economy section and 24px split quote.
- `app3.js`: routing, articles, shared bindings and page titles.
- `pages.js` / `pages.css`: compact image banners, About, six alternating service sections and Contact.
- `portfolio.js` / `portfolio.css`: eight original demonstration projects with working preview interactions.
- `chat.js` / `chat.css`: local FAQ and guided service selection. It uses grounded rules, not an external AI model; it does not store or send conversations.
- `styles1.css`, `styles2.css`, `styles3.css` and `enhancements.css`: foundation, hero, shared identity and homepage refinements.
- `vercel.json`: direct-page SPA fallback. Do not combine the `/index.html` rewrite with `cleanUrls: true`.

## Live concepts

Each is clearly labelled an original demonstration for a fictional brand, not a completed client engagement.

- `/work/northline-strategy`: consulting website and local enquiry preview.
- `/work/solace-wellness`: wellness website and appointment-selection preview.
- `/work/form-launch-campaign`: three original launch graphics, expandable.
- `/work/page-and-voice`: three original author/editorial graphics, expandable.
- `/work/serein-skin`: demonstration skincare shop with filters and bag controls.
- `/work/clay-and-form`: demonstration homeware shop with filters and bag controls.
- `/work/clearpath-enquiry-flow`: illustrative before/after workflow and simulation.
- `/work/morrow-brand-system`: brand board and campaign-plan tabs.

Demo forms and carts never submit bookings, messages, orders or payments. The site's contact form opens the visitor's email application for review and sending. WhatsApp and email are the available direct contact channels.

## Assets

The 500 × 500 logo is a web-optimized, padded version of the owner-supplied artwork and displays at a compact header size. The portrait is the original owner-supplied 1254 × 1254 photograph. Service and digital-economy artwork was generated for this site; it does not represent staff, a client project or a named city. See `IMAGE-ASSETS.md` for prompts and provenance.

## Design research

ThemeForest's portfolio category and the Fenco and Ninico ecommerce listings were reviewed for general presentation patterns: strong hierarchy, distinct project previews, organised product grids and clear next steps. No third-party template code or preview images were copied or republished.

- https://themeforest.net/category/site-templates/creative/portfolio
- https://themeforest.net/item/fenco-ecommerce-html-template/31777680
- https://themeforest.net/item/ninico-minimal-ecommerce-react-nextjs-template/49915777

## Deployment

Repository: `agentsuzietownsend-create/premium-website` (branch `main`).
Vercel project: `premium-website`.
Framework preset: Other. Serve the repository root without a build command.

The GitHub source is maintained alongside direct Vercel deployments. The project does not currently have an active automatic GitHub deployment connection.
