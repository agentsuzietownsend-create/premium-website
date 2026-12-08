# TAO Business Growth

Olawale Taofeek's portfolio and services website. Static HTML, CSS and vanilla JavaScript deployed on Vercel. There is no build step or framework dependency.

## Structure

- `app1.js`: shared navigation, footer and content data.
- `app2.js`: homepage, including the photographic hero and benefit strip.
- `app3.js`: secondary pages, routing and interactions.
- `styles1.css`: original site styles; `styles2.css`: homepage hero; `styles3.css`: shared TAO branding and accessibility refinements.
- `assets/tao-logo.webp`: optimized web version of the owner-supplied TAO logo; the artwork is unchanged. The full original remains in the owner's uploaded files.
- `assets/tao-hero-workspace*.webp`: generated decorative workspace background, optimized for desktop and mobile. This image is not presented as a photograph of an actual office or a client project.
- `vercel.json`: SPA route fallback for direct links.

The hero uses real HTML text and links over a decorative image. New visits default to the light theme, and the theme switch remembers explicit choices. The contact form opens the visitor's email application; it does not submit to a server.

Portfolio entries are labeled as concept projects, not client engagements. The homepage and About page use `assets/olawale-taofeek-portrait.jpg`, the original 1254 × 1254 portrait supplied by Olawale, with its framing and appearance preserved. Both uses include intrinsic image dimensions and lazy loading.

## Deployment

Repository: `agentsuzietownsend-create/premium-website`.
Vercel project: `premium-website`.
Framework preset: Other. Serve the repository root, without a build command.

After deployment, verify the homepage, a direct `/about` visit, mobile navigation, the two hero buttons, and the image assets' content types.
