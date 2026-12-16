/* Compact inner pages and the shared photographic page banner. */
function innerBanner({eyebrow = '', title = '', description = '', image = '/assets/tao-hero-workspace.webp'} = {}) {
  return `<section class="tao-inner-banner" aria-labelledby="inner-page-title">
    <img class="tao-inner-banner-image" src="${image}" alt="" width="1600" height="900" decoding="async" fetchpriority="high">
    <div class="tao-inner-banner-shade" aria-hidden="true"></div>
    <div class="container tao-inner-banner-copy">
      <span class="tao-inner-eyebrow">${eyebrow}</span>
      <h1 id="inner-page-title">${title}</h1>
      ${description ? `<p>${description}</p>` : ''}
    </div>
  </section>`;
}

function aboutPage() {
  return `${innerBanner({
    eyebrow: 'ABOUT TBG SOLUTION',
    title: 'A thoughtful partner for your digital presence.',
    description: 'Design, technology and marketing, connected around what your business needs next.',
    image: '/assets/tao-hero-workspace.webp'
  })}
  <section class="tao-page-section">
    <div class="container tao-about-intro">
      <div class="tao-about-photo">
        <img src="/assets/olawale-taofeek-portrait.jpg" alt="Portrait of Olawale Taofeek" width="1254" height="1254" loading="lazy" decoding="async">
        <div class="tao-photo-caption"><strong>Olawale Taofeek</strong><span>Design · Digital Marketing · Technology</span></div>
      </div>
      <div class="tao-page-copy">
        <span class="kicker">THE FOUNDER OF TBG SOLUTION</span>
        <h2>Hello, I’m Olawale.<br><em>Let’s make your business easier to choose.</em></h2>
        <p>I bring website design, visual communication and practical digital marketing together to help businesses present themselves with more clarity and confidence.</p>
        <p>A good online experience should answer a visitor’s questions: what you offer, who it is for, and how to take the next step. That is where I begin, whether I’m shaping a website, a campaign or a simple enquiry flow.</p>
        <p>Through TBG Solution, I work across websites, graphic design, ecommerce, automation and personal brand presence. The aim is a connected experience that makes sense for your business and the people you want to reach.</p>
        <a href="/contact" class="button" data-link>Tell me what you’re building <span aria-hidden="true">→</span></a>
      </div>
    </div>
  </section>
  <section class="tao-page-section tbg-team-section" id="our-team" aria-labelledby="tbg-team-heading">
    <div class="container">
      <div class="tbg-team-header">
        <div><span class="kicker">THE PEOPLE BEHIND TBG SOLUTION</span><h2 id="tbg-team-heading">Meet our <em>team.</em></h2></div>
        <p>Three people working together to build thoughtful digital experiences for businesses.</p>
      </div>
      <div class="tbg-team-grid">
        <article class="tbg-team-card">
          <img src="/assets/olawale-taofeek-portrait.jpg" width="1254" height="1254" loading="lazy" decoding="async" alt="Olawale Taofeek">
          <div class="tbg-team-card-copy"><span class="tbg-team-number">01 / LEADERSHIP</span><h3>Olawale Taofeek</h3><p>Founder / CEO</p></div>
        </article>
        <article class="tbg-team-card">
          <picture><source srcset="/assets/team-joseph-hd.avif" type="image/avif"><img src="/assets/team-joseph.webp" width="480" height="600" loading="lazy" decoding="async" alt="Joseph Bright"></picture>
          <div class="tbg-team-card-copy"><span class="tbg-team-number">02 / THE TEAM</span><h3>Joseph Bright</h3><p>Member</p></div>
        </article>
        <article class="tbg-team-card">
          <picture><source srcset="/assets/team-mikail-hd.avif" type="image/avif"><img src="/assets/team-mikail.webp" width="480" height="600" loading="lazy" decoding="async" alt="Mikail Afeez"></picture>
          <div class="tbg-team-card-copy"><span class="tbg-team-number">03 / THE TEAM</span><h3>Mikail Afeez</h3><p>Member</p></div>
        </article>
      </div>
    </div>
  </section>
  <section class="tao-page-section tao-soft-section">
    <div class="container">
      <div class="tao-section-intro"><span class="kicker">HOW WE CAN WORK TOGETHER</span><h2>A clear process.<br><em>A shared direction.</em></h2><p>You should understand the thinking behind your project as well as the finished design.</p></div>
      <div class="tao-process-grid">
        ${[
          ['01', 'Understand', 'We start with your business, audience, current challenges and the action you want visitors to take.'],
          ['02', 'Shape', 'We agree the scope, page structure and creative direction before moving into the detailed work.'],
          ['03', 'Create', 'I develop the design and content around that direction, with room for your feedback at agreed stages.'],
          ['04', 'Refine & hand over', 'We review the important journeys, make the agreed refinements and prepare the work for use.']
        ].map(([number, title, copy]) => `<article class="tao-process-card"><span>${number}</span><h3>${title}</h3><p>${copy}</p></article>`).join('')}
      </div>
    </div>
  </section>
  <section class="tao-page-section">
    <div class="container tao-about-principles">
      <div><span class="kicker">WHAT GUIDES THE WORK</span><h2>Clear thinking.<br><em>Useful design.</em></h2></div>
      <div class="tao-principles-list">
        <article><h3>Clarity before decoration</h3><p>Every page and visual should make your offer easier to understand.</p></article>
        <article><h3>A connected experience</h3><p>Your website, graphics and follow-up should feel like parts of the same business.</p></article>
        <article><h3>Practical choices</h3><p>The platform and tools should fit your needs, resources and plans for managing the work.</p></article>
      </div>
    </div>
  </section>
  <section class="tao-page-cta"><div class="container"><div><span class="kicker">YOUR NEXT STEP</span><h2>Have an idea?<br><em>Let’s give it a clear direction.</em></h2></div><a class="button" href="/contact" data-link>Start a conversation <span aria-hidden="true">→</span></a></div></section>`;
}

const TAO_SERVICE_SECTIONS = [
  {
    id: 'website-design', category: 'website-design', label: 'Website Design', eyebrow: 'A HOME FOR YOUR BUSINESS',
    title: 'A website that makes your value clear.',
    description: 'Give visitors a confident first impression and a straightforward path from curiosity to enquiry. I shape the pages, content hierarchy and visual design around how your customers make decisions.',
    image: '/assets/service-webdesign.webp', alt: 'A professional working on a website design at a laptop',
    items: ['Clear page structure and mobile layouts', 'Service pages, landing pages and enquiry journeys', 'Content placement, visual consistency and launch checks'],
    tags: ['Wix', 'Squarespace', 'Webflow', 'Shopify', 'Odoo', 'Duda'],
    fit: 'For service businesses, professionals and organisations that need a credible online home.', cta: 'Discuss your website'
  },
  {
    id: 'graphic-design', category: 'graphic-design', label: 'Graphic & Canva Design', eyebrow: 'MAKE YOUR MESSAGE VISUAL',
    title: 'Consistent graphics. A more recognisable business.',
    description: 'Turn the ideas behind your business into clear, carefully composed visuals. From an individual campaign to a reusable Canva system, the work is designed to feel connected wherever people see it.',
    image: '/assets/service-graphic.webp', alt: 'A designer creating a visual layout on a laptop at a creative desk',
    items: ['Social media posts, carousels and campaign graphics', 'Presentations, flyers and promotional materials', 'Editable Canva templates for ongoing content'],
    tags: ['Canva', 'Social Content', 'Presentations', 'Campaign Design'],
    fit: 'For brands that want their day-to-day marketing to look intentional and consistent.', cta: 'Discuss your visuals'
  },
  {
    id: 'ecommerce', category: 'ecommerce', label: 'Ecommerce', eyebrow: 'A BETTER WAY TO BROWSE',
    title: 'Present your products with care and clarity.',
    description: 'A useful storefront helps people find the right product, understand what they are buying and see a clear next step. I work on the design and presentation that support that journey.',
    image: '/assets/service-commerce.webp', alt: 'A carefully arranged ecommerce workspace with products and an online storefront',
    items: ['Storefront and product page design', 'Collections, navigation and product presentation', 'Launch review of key browsing and purchase paths'],
    tags: ['Shopify', 'Etsy', 'Product Pages', 'Storefront Design'],
    fit: 'For product businesses launching a shop or improving an existing shopping experience.', cta: 'Discuss your store'
  },
  {
    id: 'ai-videos', category: 'ai-videos', label: 'AI Video Creation', eyebrow: 'BRING YOUR PRODUCTS & BRAND TO LIFE',
    title: 'Make your products and business impossible to overlook.',
    description: 'I create AI-assisted videos that give products, services and business ideas a more engaging visual presentation. From ecommerce product showcases to brand promotions and short-form social videos, the goal is to tell a clear story and help your audience understand what makes your offer worth exploring.',
    items: ['Ecommerce product showcase videos for online stores and product launches', 'Short promotional videos and ad creatives for businesses and services', 'AI-assisted visual storytelling, motion concepts and social media video content', 'Platform-ready video formats for product pages, Instagram, TikTok and paid campaigns'],
    tags: ['AI-Assisted Video', 'Product Showcase', 'Ecommerce Ads', 'Business Promotions', 'Social Content'],
    fit: 'For ecommerce brands, product sellers and businesses looking to show what they offer in a more compelling way.', cta: 'Discuss an AI video'
  },
  {
    id: 'automation', category: 'automation', label: 'Automation & Funnels', eyebrow: 'MAKE THE NEXT STEP CONNECT',
    title: 'A clearer path from interest to follow-up.',
    description: 'Organise what happens after someone shows interest. I help map the customer journey and connect practical steps such as enquiry capture, confirmation and follow-up, with human review where it matters.',
    items: ['Lead capture forms and enquiry flows', 'Follow-up sequences and booking journeys', 'Workflow mapping and suitable tool integrations'],
    tags: ['Lead Capture', 'Follow-up', 'Funnels', 'Integrations'],
    fit: 'For businesses managing repetitive steps or losing track of enquiries between channels.', cta: 'Discuss your workflow'
  },
  {
    id: 'digital-marketing', category: 'marketing', label: 'Digital Marketing', eyebrow: 'CONNECT YOUR ONLINE PRESENCE',
    title: 'Give your channels a shared direction.',
    description: 'Bring your message, content and digital touchpoints together around a clear business goal. I help identify what needs attention and turn that direction into practical marketing materials and next steps.',
    image: '/assets/digital-ecosystem.webp', alt: 'An abstract connected digital network representing an online business ecosystem',
    items: ['Digital presence and content direction', 'Campaign visuals, messaging and landing pages', 'Customer journey and channel consistency review'],
    tags: ['Strategy', 'Content', 'Campaigns', 'Online Presence'],
    fit: 'For businesses whose online activity needs a clearer message and a more connected experience.', cta: 'Discuss your marketing'
  },
  {
    id: 'personal-brand', category: 'marketing', label: 'Author & Personal Brand', eyebrow: 'HELP PEOPLE DISCOVER YOUR WORK',
    title: 'A presence built around your story and ideas.',
    description: 'Make your work easy to discover and understand. I help authors, creators and professionals bring their biography, offers and content into a considered digital presence.',
    image: '/assets/service-graphic.webp', alt: 'A creative workspace used to develop visual materials and personal brand content',
    items: ['Author and personal brand website design', 'Book, offer and launch landing pages', 'Media kits, promotional graphics and content assets'],
    tags: ['Authors', 'Creators', 'Personal Brands', 'Launch Assets'],
    fit: 'For people who want their ideas, work and next opportunity to be easier to find.', cta: 'Discuss your personal brand'
  }
];

function taoAutomationVisual() {
  return `<figure class="tao-workflow-visual">
    <div class="tao-workflow-top"><span class="tao-visual-label">ILLUSTRATIVE WORKFLOW</span><span class="tao-workflow-dot" aria-hidden="true"></span></div>
    <h3>A connected enquiry journey</h3>
    <ol class="tao-workflow-steps">
      <li><span class="tao-workflow-step-no">01</span><div><strong>Visitor sends an enquiry</strong><small>Website form or landing page</small></div></li>
      <li><span class="tao-workflow-step-no">02</span><div><strong>Details are captured</strong><small>One organised place to review leads</small></div></li>
      <li><span class="tao-workflow-step-no">03</span><div><strong>A useful reply follows</strong><small>Confirmation and a relevant next step</small></div></li>
      <li><span class="tao-workflow-step-no">04</span><div><strong>You continue the conversation</strong><small>Human review, consultation and next actions</small></div></li>
    </ol>
    <figcaption><span><strong>Before</strong> Disconnected manual steps</span><span><strong>After</strong> A defined route to follow-up</span></figcaption>
  </figure>`;
}


function taoAiVideoVisual() {
  return `<div class="tbg-ai-video-showcase" role="img" aria-label="Illustrative AI video storyboard showing a product showcase, a brand promotion, and a social media ad concept">
    <div class="tbg-ai-video-header"><span>AI VIDEO STUDIO</span><span class="tbg-ai-video-status"><i></i> CREATIVE CONCEPT</span></div>
    <div class="tbg-ai-video-stage">
      <div class="tbg-ai-video-orb" aria-hidden="true"><span class="tbg-ai-video-glass"></span><span class="tbg-ai-video-cap"></span></div>
      <span class="tbg-ai-video-stage-label">PRODUCT SPOTLIGHT</span>
      <div class="tbg-ai-video-play" aria-hidden="true">▶</div>
    </div>
    <div class="tbg-ai-video-frames">
      <div><span>01</span><strong>Product showcase</strong><small>Attention-grabbing visuals</small></div>
      <div><span>02</span><strong>Brand story</strong><small>Clear promotional message</small></div>
      <div><span>03</span><strong>Social video</strong><small>Ready for short-form formats</small></div>
    </div>
    <div class="tbg-ai-video-footnote">Illustrative concept — not a client project or playable demo.</div>
  </div>`;
}

function servicesPageNew() {
  return `${innerBanner({
    eyebrow: 'SERVICES',
    title: 'Practical digital services. Built around your goals.',
    description: 'Creative and digital services to make your business easier to discover, understand and choose.',
    image: '/assets/service-webdesign.webp'
  })}
  <nav class="tao-service-jump" aria-label="Explore services"><div class="container">${TAO_SERVICE_SECTIONS.map(s => `<a href="#${s.id}">${s.label}</a>`).join('')}</div></nav>
  <div class="tao-services-list">
    ${TAO_SERVICE_SECTIONS.map((s, i) => `<section class="tao-service-section ${i % 2 ? 'tao-service-reverse' : ''}" id="${s.id}" aria-labelledby="service-title-${s.id}">
      <div class="container tao-service-layout">
        <div class="tao-service-copy">
          <span class="tao-service-index">0${i + 1} <span>${s.label}</span></span>
          <span class="kicker">${s.eyebrow}</span>
          <h2 id="service-title-${s.id}">${s.title}</h2>
          <p>${s.description}</p>
          <ul class="tao-deliverables">${s.items.map(item => `<li>${item}</li>`).join('')}</ul>
          <div class="tao-service-tags">${s.tags.map(tag => `<span>${tag}</span>`).join('')}</div>
          <p class="tao-service-fit">${s.fit}</p>
          <div class="tao-service-actions"><a class="button" href="/contact" data-link>${s.cta} <span aria-hidden="true">→</span></a><a class="text-link" href="/portfolio/${s.category}" data-link>Explore work <span aria-hidden="true">→</span></a></div>
        </div>
        <div class="tao-service-media">${s.image ? `<img src="${s.image}" alt="${s.alt}" width="1200" height="900" loading="lazy" decoding="async"><span class="tao-service-media-label">${s.label}</span>` : (s.id === 'ai-videos' ? taoAiVideoVisual() : taoAutomationVisual())}</div>
      </div>
    </section>`).join('')}
  </div>
  <section class="tao-page-cta"><div class="container"><div><span class="kicker">NOT SURE WHERE TO START?</span><h2>Start with the challenge.<br><em>We’ll find the right service.</em></h2></div><a href="/contact" class="button" data-link>Talk through your idea <span aria-hidden="true">→</span></a></div></section>`;
}

function contactPage() {
  return `${innerBanner({
    eyebrow: 'LET’S TALK',
    title: 'Tell me what you’re building.',
    description: 'Share your idea, your current challenge and what you would like to improve.',
    image: '/assets/service-graphic.webp'
  })}
  <section class="tao-page-section">
    <div class="container tao-contact-layout">
      <div class="tao-contact-intro">
        <span class="kicker">START A CONVERSATION</span>
        <h2>A good project begins with <em>a clear conversation.</em></h2>
        <p>Whether you have a detailed brief or an early idea, tell me what your business needs. We can discuss the scope and the next step from there.</p>
        <div class="tao-direct-contact">
          <a class="tao-contact-card" href="https://wa.me/2348109238464" target="_blank" rel="noopener noreferrer"><span class="tao-contact-symbol" aria-hidden="true">W</span><span><strong>Chat on WhatsApp</strong><small>+234 810 923 8464</small></span><span class="tao-contact-arrow" aria-hidden="true">→</span></a>
          <a class="tao-contact-card" href="mailto:wearecrativebuildertao@gmail.com"><span class="tao-contact-symbol" aria-hidden="true">@</span><span><strong>Email Olawale</strong><small>wearecrativebuildertao@gmail.com</small></span><span class="tao-contact-arrow" aria-hidden="true">→</span></a>
        </div>
        <div class="tao-enquiry-guide"><h3>A useful starting point</h3><ul><li>What does your business do?</li><li>What would you like to create or improve?</li><li>Do you have a website, content or examples to share?</li><li>What budget and timing do you have in mind?</li></ul></div>
      </div>
      <form class="form tao-enquiry-form" id="contactForm">
        <span class="tao-form-eyebrow">PROJECT ENQUIRY</span><h3>Tell me a little about it.</h3>
        <div class="form-grid"><label>Full name<input name="name" autocomplete="name" required maxlength="120" placeholder="Your name"></label><label>Email address<input name="email" type="email" autocomplete="email" required maxlength="254" placeholder="you@example.com"></label></div>
        <div class="form-grid"><label>Phone number <span class="tao-optional">Optional</span><input name="phone" type="tel" autocomplete="tel" maxlength="35" placeholder="Your phone number"></label><label>Service needed<select name="service" required><option value="">Choose a service</option>${TAO_SERVICE_SECTIONS.map(s => `<option>${s.label}</option>`).join('')}<option>Help choosing the right service</option></select></label></div>
        <label>Budget range<select name="budget"><option>Not sure yet — let’s discuss</option><option>Under $500</option><option>$500 – $1,500</option><option>$1,500 – $3,000</option><option>$3,000+</option></select></label>
        <label>What would you like to work on?<textarea name="message" rows="6" required maxlength="5000" placeholder="Tell me about your business, what you need and any useful links or timing."></textarea></label>
        <button class="button" type="submit">Prepare my email enquiry <span aria-hidden="true">→</span></button>
        <p class="tao-form-note">This opens your email app with the enquiry filled in. You review and send it there. You can also contact me directly on WhatsApp.</p>
      </form>
    </div>
  </section>
  <section class="tao-page-section tao-soft-section">
    <div class="container tao-faq-layout">
      <div><span class="kicker">A FEW USEFUL ANSWERS</span><h2>Before we <em>begin.</em></h2><p class="tao-faq-intro">You can also use the site’s help chat to explore services and find your next step.</p></div>
      <div class="tao-faq-list">
        <details><summary>How much will my project cost?</summary><p>The cost depends on the scope, pages or assets required, features and level of support. Share your brief and budget so we can discuss an appropriate scope and a specific quote.</p></details>
        <details><summary>How long does a project take?</summary><p>Timing depends on the agreed scope, content readiness and feedback. We can discuss a practical schedule once the requirements are clear.</p></details>
        <details><summary>Can you improve my existing website?</summary><p>Yes. Share the website link and the parts you want to improve. We can look at its design, content, mobile experience and customer journey before agreeing the work.</p></details>
        <details><summary>What if I do not have all my content ready?</summary><p>Start with what you have. Tell me which photographs, brand assets, product details or written content are available, and we can identify what is still needed.</p></details>
        <details><summary>What can I explore in the portfolio?</summary><p>Open the live AP Abuja and Haspol project previews, explore selected website and ecommerce references, or enlarge the graphic designs. Ecommerce references include Aesop, Smilewears and Hingees. The original ecommerce, automation and branding demonstrations are clearly labelled, and reference websites are credited to their respective creators.</p></details>
        <details><summary>How do I get started?</summary><p>Send a WhatsApp message, email me directly or use the enquiry form above. A short description of your business and the help you need is enough to start the conversation.</p></details>
      </div>
    </div>
  </section>`;
}
