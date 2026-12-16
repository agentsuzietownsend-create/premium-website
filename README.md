# TBG Solution

Olawale Taofeek's portfolio and services website. Static HTML, CSS and vanilla JavaScript, deployed on Vercel without a build step.

## Pages and code

- `app1.js`: service/article data, brand header, footer and SPA navigation.
- `app2.js`: homepage, selected-work cards, digital-economy section and 24px split quote.
- `app3.js`: routing, articles, shared bindings and page titles.
- `pages.js` / `pages.css`: compact image banners, About, seven alternating service sections and Contact.
- `portfolio.js` / `portfolio.css`: live website and ecommerce reference cards, a seven-image artwork gallery, two AI video examples and two original demonstration projects.
- `chat.js` / `chat.css`: local FAQ and guided service selection. It uses grounded rules, not an external AI model; it does not store or send conversations.
- `styles1.css`, `styles2.css`, `styles3.css` and `enhancements.css`: foundation, hero, shared identity and homepage refinements.
- `vercel.json`: direct-page SPA fallback. Do not combine the `/index.html` rewrite with `cleanUrls: true`.

## Selected work and portfolio

The homepage shows eight entries: AP Abuja, Haspol-Jinim Resources, Anita & Daniel's Save the Date, the Silver-Green Solar Power flyer, Aesop, Smilewears and two AI video previews. The video previews link to playback in the AI Videos portfolio category.

The complete portfolio contains 19 entries: five website links, three ecommerce references, seven owner-supplied graphic artworks, two AI video examples and two clearly labelled concepts. Website and store cards open the actual external sites in new tabs. FFAM, Oydam Solar and Rosey Foods are labelled website references and credited to their respective creators; they are not claimed as TBG Solution client work. AP Abuja and Haspol are project previews from the owner's Vercel account.

The Ecommerce category shows Aesop, Smilewears and Hingees as external store references. The former storefront demonstration routes now open the Ecommerce category. These reference stores are not claimed as TBG Solution client projects. Their shopping, order and payment processes belong to the respective businesses.

Graphic thumbnails open a native full-artwork dialog without navigating away. The dialog preserves each artwork's aspect ratio and supports previous/next buttons, arrow keys, Home/End, Escape, backdrop dismissal and focus return. Thumbnails and full-resolution WebP files are under `assets/portfolio-graphics/`; real website captures are under `assets/portfolio-sites/`.

## Retained interactive concepts

Each concept is clearly labelled as a demonstration for a fictional brand.

- `/work/clearpath-enquiry-flow`: before/after workflow and local simulation.
- `/work/morrow-brand-system`: brand board and campaign-plan tabs.

The removed Northline/Solace routes display the Website Design category. Removed FORM/Page & Voice routes display the Graphic Design gallery.

The local demo carts never submit orders or payments. External store links lead to the businesses' own shopping experiences. The site's contact form opens the visitor's email application for review and sending. WhatsApp and email are the direct contact channels. The FAQ guide distinguishes live website projects, website and ecommerce references, artwork previews and original concepts.

## Assets

The transparent TBG Solution SVG logo displays at a compact header size, with a separate dark-theme variant. The portrait is the original owner-supplied 1254 × 1254 photograph. Service and digital-economy artwork was generated for this site; it does not represent staff, a client project or a named city. See `IMAGE-ASSETS.md` for prompts and provenance.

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
