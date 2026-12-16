/* TAO portfolio: project previews, external design references, artwork and original concepts. */
// External references retain the identity and ownership of their respective brands.
const PF_WEBSITE_PROJECTS = [
  {
    "slug": "ap-abuja",
    "category": "website-design",
    "mode": "website",
    "title": "AP Abuja",
    "url": "https://ap-abuja-apart.vercel.app/",
    "image": "/assets/portfolio-sites/ap-abuja.webp",
    "width": 1000,
    "height": 631,
    "summary": "An Abuja shortlet website presenting apartments and accommodation information.",
    "kind": "Website design",
    "reference": false,
    "featured": true
  },
  {
    "slug": "haspol",
    "category": "website-design",
    "mode": "website",
    "title": "Haspol-Jinim Resources",
    "url": "https://haspol-integrated-services.vercel.app/",
    "image": "/assets/portfolio-sites/haspol.webp",
    "width": 1000,
    "height": 631,
    "summary": "A business website introducing Haspol-Jinim Resources and its services.",
    "kind": "Website design",
    "reference": false,
    "featured": true
  },
  {
    "slug": "ffam",
    "category": "website-design",
    "mode": "website",
    "title": "FFAM Agro Processing & Venture Limited",
    "url": "https://www.ffamap-ltd.org/",
    "image": "/assets/portfolio-sites/ffam.webp",
    "width": 1000,
    "height": 631,
    "summary": "An agribusiness website presenting farmer support, crop processing and agricultural services.",
    "kind": "Website reference",
    "reference": true,
    "featured": false
  },
  {
    "slug": "oydam",
    "category": "website-design",
    "mode": "website",
    "title": "Oydam Solar World",
    "url": "https://www.oydamsolar.com/",
    "image": "/assets/portfolio-sites/oydam.webp",
    "width": 1000,
    "height": 631,
    "summary": "A solar business website covering system supply, design, installation and maintenance.",
    "kind": "Website reference",
    "reference": true,
    "featured": false
  },
  {
    "slug": "rosey",
    "category": "website-design",
    "mode": "website",
    "title": "Rosey Foods & Cuisine",
    "url": "https://www.roseyfoodsandcuisine.com/",
    "image": "/assets/portfolio-sites/rosey.webp",
    "width": 1000,
    "height": 631,
    "summary": "A catering website presenting food menus and event services in Lagos.",
    "kind": "Website reference",
    "reference": true,
    "featured": false
  }
];
const PF_ECOMMERCE_PROJECTS = [
  {
    slug:'aesop',category:'ecommerce',mode:'website',title:'Aesop',
    url:'https://www.aesop.com/',image:'/assets/portfolio-sites/aesop.webp',imageAlt:'Aesop online store product collection preview',width:1000,height:631,
    summary:'An online store for skin, hair and body care, with considered product presentation and category-led browsing.',
    kind:'Ecommerce reference',reference:true,featured:true
  },
  {
    slug:'smilewears',category:'ecommerce',mode:'website',title:'Smilewears',
    url:'https://www.smilewears.online/',image:'/assets/portfolio-sites/smilewears.webp',width:1000,height:631,
    summary:'A footwear storefront pairing men’s shoes with wardrobe guidance and personal style recommendations.',
    kind:'Ecommerce reference',reference:true,featured:true
  },
  {
    slug:'hingees',category:'ecommerce',mode:'website',title:'Hingees',
    url:'https://hingees.com/',image:'/assets/portfolio-sites/hingees.webp',width:1000,height:631,
    summary:'A lifestyle store bringing apparel, footwear and everyday accessories into one shopping experience.',
    kind:'Ecommerce reference',reference:true,featured:false
  }
];
const PF_VIDEO_PROJECTS = [
  {id:'skincare-ugc',title:'Skincare AI UGC',kind:'Skincare · UGC style',description:'A short vertical skincare UGC-style video example, shared as a creative reference.',video:'/assets/ai-videos/skincare-ugc.mp4',poster:'/assets/ai-videos/skincare-poster.webp',tone:'skincare'},
  {id:'nescafe-iced-latte',title:'Iced Latte AI Video Ad',kind:'Beverage · Product showcase',description:'A short AI-assisted iced latte concept advertisement. Unofficial example; not affiliated with or endorsed by NESCAFÉ.',video:'/assets/ai-videos/nescafe-iced-latte.mp4',poster:'/assets/ai-videos/nescafe-poster.webp',tone:'coffee'}
];
function pfVideoPoster(p){
 const icon='<svg viewBox="0 0 24 24" width="25" height="25" fill="currentColor" aria-hidden="true"><path d="m8 5 12 7-12 7V5Z"/></svg>';
 return `<div class="pf-video-poster pf-video-${p.tone}"><img src="${p.poster}" alt="" loading="lazy" decoding="async" onerror="this.hidden=true"><span class="pf-video-play">${icon}</span><span class="pf-video-duration">00:10</span></div>`;
}
function pfVideoPreviewCard(p){
 return `<article class="pf-card pf-video-home-card"><a href="/portfolio/ai-videos#${p.id}" data-link class="pf-video-preview-link" aria-label="View ${p.title} in AI Video Portfolio">${pfVideoPoster(p)}<div class="pf-card-copy"><div class="pf-card-meta"><span>AI VIDEO EXAMPLE</span><span>VIEW IN PORTFOLIO ↗</span></div><h3>${p.title}</h3><p>${p.description}</p><span class="pf-preview-link">See video in portfolio <span aria-hidden="true">→</span></span></div></a></article>`;
}
function pfVideoPortfolio(){
 return `<div class="pf-video-portfolio-grid">${PF_VIDEO_PROJECTS.map(p=>`<article class="pf-video-item" id="${p.id}"><div class="pf-video-frame"><video controls playsinline preload="none" poster="${p.poster}" aria-label="${p.title}" onerror="this.nextElementSibling.hidden=false"><source src="${p.video}" type="video/mp4">Your browser does not support HTML5 video.</video><p class="pf-video-unavailable" hidden>Video file is being added to the website.</p></div><div class="pf-video-copy"><span class="kicker">${p.kind}</span><h3>${p.title}</h3><p>${p.description}</p></div></article>`).join('')}</div><p class="pf-context-note">These are AI-video reference examples, not presented as completed client commissions. Playback is available here, not on the homepage.</p>`;
}
const PF_GRAPHIC_PROJECTS = [
  {
    "slug": "chukwudi-beatrice-wedding",
    "category": "graphic-design",
    "mode": "graphic",
    "title": "Chukwudi & Beatrice — Wedding Invitation",
    "kind": "Wedding & Event Design",
    "image": "/assets/portfolio-graphics/chukwudi-beatrice-wedding-thumb.webp",
    "full": "/assets/portfolio-graphics/chukwudi-beatrice-wedding-full.webp",
    "width": 736,
    "height": 981,
    "thumbnailWidth": 560,
    "thumbnailHeight": 746,
    "alt": "Burgundy wedding invitation for Chukwudi and Beatrice, with their portrait, elegant lettering and ceremony details.",
    "summary": "A portrait-led invitation with burgundy colour, elegant typography and a clear event hierarchy.",
    "featured": false
  },
  {
    "slug": "anita-daniel-save-the-date",
    "category": "graphic-design",
    "mode": "graphic",
    "title": "Anita & Daniel — Save the Date",
    "kind": "Wedding & Event Design",
    "image": "/assets/portfolio-graphics/anita-daniel-save-the-date-thumb.webp",
    "full": "/assets/portfolio-graphics/anita-daniel-save-the-date-full.webp",
    "width": 735,
    "height": 1041,
    "thumbnailWidth": 560,
    "thumbnailHeight": 793,
    "alt": "Anita and Daniel Save the Date design in warm brown, cream and red, combining a couple portrait with elegant typography.",
    "summary": "A warm editorial layout combining portrait photography, rich brown tones and a clear save-the-date message.",
    "featured": true
  },
  {
    "slug": "shallom-michael-wedding",
    "category": "graphic-design",
    "mode": "graphic",
    "title": "Shallom & Michael — Wedding Design",
    "kind": "Wedding & Event Design",
    "image": "/assets/portfolio-graphics/shallom-michael-wedding-thumb.webp",
    "full": "/assets/portfolio-graphics/shallom-michael-wedding-full.webp",
    "width": 853,
    "height": 1280,
    "thumbnailWidth": 560,
    "thumbnailHeight": 840,
    "alt": "Gold and brown wedding design for Shallom and Michael, with their portraits, heart-shaped frames and white floral details.",
    "summary": "Gold and brown wedding artwork with layered portraits, heart-shaped frames and floral accents.",
    "featured": false
  },
  {
    "slug": "solar-experts-flyer",
    "category": "graphic-design",
    "mode": "graphic",
    "title": "Solar Experts — Promotional Flyer",
    "kind": "Business Flyers",
    "image": "/assets/portfolio-graphics/solar-experts-flyer-thumb.webp",
    "full": "/assets/portfolio-graphics/solar-experts-flyer-full.webp",
    "width": 416,
    "height": 607,
    "thumbnailWidth": 416,
    "thumbnailHeight": 607,
    "alt": "Blue and yellow Solar Experts promotional flyer, with solar panel photographs, service information and a bold call to action.",
    "summary": "A blue-and-yellow business flyer using service information and solar imagery to support a clear call to action.",
    "featured": false
  },
  {
    "slug": "silver-green-solar-flyer",
    "category": "graphic-design",
    "mode": "graphic",
    "title": "Silver-Green Solar Power — Business Flyer",
    "kind": "Business Flyers",
    "image": "/assets/portfolio-graphics/silver-green-solar-flyer-thumb.webp",
    "full": "/assets/portfolio-graphics/silver-green-solar-flyer-full.webp",
    "width": 736,
    "height": 1104,
    "thumbnailWidth": 560,
    "thumbnailHeight": 840,
    "alt": "Green and white Silver-Green Solar Power flyer showing solar panels and installers alongside services and contact information.",
    "summary": "A green-and-white flyer combining solar installation imagery with structured service and contact details.",
    "featured": true
  },
  {
    "slug": "ngozi-memorial",
    "category": "graphic-design",
    "mode": "graphic",
    "title": "Ngozi Ewenike Florence — Memorial Design",
    "kind": "Memorial Design",
    "image": "/assets/portfolio-graphics/ngozi-memorial-thumb.webp",
    "full": "/assets/portfolio-graphics/ngozi-memorial-full.webp",
    "width": 736,
    "height": 1040,
    "thumbnailWidth": 560,
    "thumbnailHeight": 791,
    "alt": "Cream, burgundy and gold memorial design for Ngozi Ewenike Florence, with a large portrait, framed photograph and burial arrangements.",
    "summary": "A cream, burgundy and gold memorial layout balancing portraits with ceremony information.",
    "featured": false
  },
  {
    "slug": "elizabeth-obaseki-memorial",
    "category": "graphic-design",
    "mode": "graphic",
    "title": "Elizabeth Obaseki — Celebration of Life",
    "kind": "Memorial Design",
    "image": "/assets/portfolio-graphics/elizabeth-obaseki-memorial-thumb.webp",
    "full": "/assets/portfolio-graphics/elizabeth-obaseki-memorial-full.webp",
    "width": 735,
    "height": 1040,
    "thumbnailWidth": 560,
    "thumbnailHeight": 792,
    "alt": "Cream, burgundy and gold Celebration of Life design for Elizabeth Obaseki, with her portrait, a framed photograph and burial arrangements.",
    "summary": "A portrait-led celebration-of-life design with warm neutral colours and a clear information hierarchy.",
    "featured": false
  }
];
const PF_CONCEPT_PROJECTS = [
  {slug:'clearpath-enquiry-flow',category:'automation',mode:'concept',title:'ClearPath Enquiry Flow',summary:'A before-and-after workflow showing how an enquiry can move from capture to human follow-up.',kind:'Process simulation',tone:'clearpath',deliverables:['Process mapping','Lead routing','Follow-up walkthrough']},
  {slug:'morrow-brand-system',category:'marketing',mode:'concept',title:'Morrow Brand System',summary:'A connected identity, messaging and campaign plan for a fictional independent studio.',kind:'Brand & campaign concept',tone:'morrow',deliverables:['Visual identity','Campaign messaging','Content plan']}
];
const TAO_PROJECTS = [...PF_WEBSITE_PROJECTS, ...PF_GRAPHIC_PROJECTS, ...PF_ECOMMERCE_PROJECTS, ...PF_CONCEPT_PROJECTS];
const PF_ARCHIVED_ROUTES = {'northline-strategy':'website-design','solace-wellness':'website-design','form-launch-campaign':'graphic-design','page-and-voice':'graphic-design','serein-skin':'ecommerce','clay-and-form':'ecommerce'};
const PF_CATEGORIES = [['website-design','Website Design'],['graphic-design','Graphic Design'],['ecommerce','Ecommerce'],['ai-videos','AI Videos'],['automation','Automation & Funnels'],['marketing','Brand & Marketing']];
function pfEsc(value){return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function pfVisual(p){
  const visuals={
    northline:`<div class="pf-mini-nav"><b>NORTHLINE.</b><span>Strategy / Direction / Growth</span></div><div class="pf-northline-cover"><small>A CLEARER WAY FORWARD</small><strong>Good ideas.<br>Clear direction.</strong><span class="pf-mini-pill">Find your next move →</span></div><div class="pf-northline-orbit" aria-hidden="true"><i></i><i></i><i></i></div>`,
    solace:`<div class="pf-mini-nav"><b>solace.</b><span>SPACE TO FEEL BETTER</span></div><div class="pf-solace-cover"><strong>A little space.<br>A softer pace.</strong><span class="pf-mini-pill">Find your moment</span></div><div class="pf-solace-art" aria-hidden="true"><i></i><i></i><i></i></div>`,
    form:`<div class="pf-form-cover"><small>FORM / CREATIVE SESSIONS</small><strong>MAKE<br>YOUR<br>MARK.</strong><span>Ideas deserve a little space.</span><i aria-hidden="true">✳</i></div>`,
    pagevoice:`<div class="pf-page-cover"><small>PAGE & VOICE / ISSUE 01</small><strong>Every story<br>begins with<br><em>a voice.</em></strong><span>Conversations with the people behind the pages.</span><div class="pf-book-mark" aria-hidden="true"></div></div>`,
    serein:`<div class="pf-mini-nav"><b>SEREIN</b><span>THE EVERYDAY RITUAL</span></div><div class="pf-serein-cover"><strong>A calmer<br>kind of care.</strong><span>Simple moments. Considered essentials.</span></div><div class="pf-bottle pf-bottle-cover" aria-hidden="true"><span>SEREIN<br><small>DAILY RITUAL</small></span></div>`,
    clay:`<div class="pf-mini-nav"><b>CLAY & FORM</b><span>OBJECTS FOR LIVING</span></div><div class="pf-clay-cover"><strong>Made for<br>the everyday.</strong><span>Quiet forms. Warm spaces.</span></div><div class="pf-vase pf-vase-cover" aria-hidden="true"></div>`,
    clearpath:`<div class="pf-mini-nav"><b>CLEARPATH</b><span>FROM ENQUIRY TO FOLLOW-UP</span></div><div class="pf-flow-cover"><span><i>1</i> Enquiry</span><b aria-hidden="true">→</b><span><i>2</i> Organise</span><b aria-hidden="true">→</b><span><i>3</i> Follow up</span></div><strong class="pf-flow-cover-title">Make the next step<br>happen.</strong>`,
    morrow:`<div class="pf-morrow-cover"><small>MORROW / BRAND DIRECTION</small><strong>Make room<br>for what's<br><em>next.</em></strong><div class="pf-morrow-colors" aria-hidden="true"><i></i><i></i><i></i><i></i></div></div>`
  };
  return `<div class="pf-visual pf-${p.tone}" aria-hidden="true">${visuals[p.tone]}</div>`;
}
function pfCard(p){
 if(p.mode==='website'){
  const title=pfEsc(p.title),url=pfEsc(p.url),domain=pfEsc(new URL(p.url).hostname.replace(/^www\./,'')),destination=p.category==='ecommerce'?'store':'website';
  const externalArrow='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M7 17 17 7M7 7h10v10"/></svg>';
  return `<article class="pf-card pf-website-card${p.category==='ecommerce'?' pf-ecommerce-card':''}${p.reference?' pf-reference-card':''}"><a class="pf-card-art pf-website-thumb" href="${url}" target="_blank" rel="noopener noreferrer" tabindex="-1" aria-hidden="true"><div class="pf-browser-chrome"><span class="pf-browser-dots"><i></i><i></i><i></i></span><span>${domain}</span><span>${externalArrow}</span></div><div class="pf-browser-screen"><img src="${pfEsc(p.image)}" alt="${pfEsc(p.imageAlt||`${p.title} ${destination} homepage`)}" width="${p.width||1440}" height="${p.height||1000}" loading="lazy" decoding="async"></div></a><div class="pf-card-copy"><div class="pf-card-meta"><span>${pfEsc(p.kind||'Website design')}</span><span>${p.reference?'External reference':'Project preview'}</span></div><h3>${title}</h3><p>${pfEsc(p.summary)}</p><a class="pf-preview-link" href="${url}" target="_blank" rel="noopener noreferrer" aria-label="Visit ${title} ${destination} (opens in a new tab)">Visit ${destination} <span aria-hidden="true">${externalArrow}</span></a></div></article>`;
 }
 if(p.mode==='graphic'){
  const title=pfEsc(p.title);
  return `<article class="pf-card pf-graphic-card"><button class="pf-card-art pf-graphic-trigger" type="button" data-graphic-open="${pfEsc(p.slug)}" aria-haspopup="dialog" aria-controls="pf-gallery-dialog" aria-label="Enlarge artwork: ${title}"><span class="pf-graphic-thumb"><img src="${pfEsc(p.image)}" alt="${pfEsc(p.alt||p.title)}" width="${p.thumbnailWidth||p.width||1000}" height="${p.thumbnailHeight||p.height||1000}" loading="lazy" decoding="async"></span><span class="pf-graphic-action">View full artwork <span aria-hidden="true">↗</span></span></button><div class="pf-card-copy"><div class="pf-card-meta"><span>${pfEsc(p.kind||'Graphic design')}</span><span>Artwork</span></div><h3>${title}</h3><p>${pfEsc(p.summary)}</p></div></article>`;
 }
 return `<article class="pf-card"><a class="pf-card-art" href="/work/${p.slug}" data-link tabindex="-1" aria-hidden="true">${pfVisual(p)}</a><div class="pf-card-copy"><div class="pf-card-meta"><span>${pfEsc(p.kind)}</span><span>Original concept</span></div><h3><a href="/work/${p.slug}" data-link>${pfEsc(p.title)}</a></h3><p>${pfEsc(p.summary)}</p><a class="pf-preview-link" href="/work/${p.slug}" data-link>Explore live preview <span aria-hidden="true">→</span></a></div></article>`;
}
function pfGalleryDialog(){
 if(!PF_GRAPHIC_PROJECTS.length)return '';
 return `<dialog id="pf-gallery-dialog" class="pf-gallery-dialog" aria-labelledby="pf-gallery-title" aria-describedby="pf-gallery-description"><div class="pf-gallery-topbar"><div><span class="pf-gallery-counter" id="pf-gallery-counter"></span><h2 id="pf-gallery-title">Graphic design preview</h2></div><button type="button" class="pf-gallery-close" data-gallery-close aria-label="Close artwork preview" autofocus>×</button></div><p class="pf-sr-only" id="pf-gallery-description">Full artwork preview. Use the Previous and Next buttons or the left and right arrow keys to browse. Press Escape to close.</p><div class="pf-gallery-stage"><img id="pf-gallery-image" alt="" decoding="async"></div><div class="pf-gallery-bottom"><button type="button" class="pf-gallery-nav" data-gallery-prev aria-label="Previous artwork"><span aria-hidden="true">←</span> Previous</button><p id="pf-gallery-caption"></p><button type="button" class="pf-gallery-nav" data-gallery-next aria-label="Next artwork">Next <span aria-hidden="true">→</span></button></div><p class="pf-sr-only" id="pf-gallery-announcement" aria-live="polite" aria-atomic="true"></p></dialog>`;
}
function featuredWork(){
 const featured=[...PF_WEBSITE_PROJECTS.filter(p=>p.featured).slice(0,2),...PF_GRAPHIC_PROJECTS.filter(p=>p.featured).slice(0,2),...PF_ECOMMERCE_PROJECTS.filter(p=>p.featured).slice(0,2)];
 return `<section class="section pf-featured" id="selected-work"><div class="container"><div class="section-head"><div><span class="kicker">SELECTED WORK</span><h2>See the work.<br><em>Explore the details.</em></h2><p class="intro">Website projects, visual design, ecommerce references and AI video examples. Select a video preview to watch it in the portfolio.</p></div><a class="button ghost" href="/portfolio" data-link>View all work →</a></div><div class="pf-grid">${featured.map(pfCard).concat(PF_VIDEO_PROJECTS.map(pfVideoPreviewCard)).join('')}</div></div>${pfGalleryDialog()}</section>`;
}
function portfolioPage(cat){
 const category=PF_CATEGORIES.find(c=>c[0]===cat);
 if(cat&&!category)return typeof notFound==='function'?notFound():'';
 const selected=cat?TAO_PROJECTS.filter(p=>p.category===cat):TAO_PROJECTS;
 const descriptions={
  'website-design':'AP Abuja and Haspol-Jinim Resources are project previews. The other three sites are external website references, credited to their respective creators and not presented as TBG Solution client work. Each link opens the live site in a new tab.',
  'graphic-design':'A collection of graphic design work. Select any artwork to see the complete design and browse the gallery.',
  'ecommerce':'Explore Aesop, Smilewears and Hingees as ecommerce design references. Each storefront link opens the live external website in a new tab.',
  'ai-videos':'Two short AI-video examples: a skincare UGC-style clip and an iced latte product-ad concept. Choose either video to watch it here.',
  'automation':'An original workflow demonstration showing a possible approach to organising enquiries and follow-up. The scenario is illustrative and sends no real messages.',
  'marketing':'An original brand and campaign concept for a fictional studio, showing how identity, messaging and content can work together.'
 };
 const title=cat?`${category[1]}, up close.`:'Explore the work. Find your next direction.';
 const description=cat?descriptions[cat]:'Explore website projects, ecommerce references, graphic design, automation and branding concepts, and AI video examples.';
 const grid=(projects,graphic=false)=>`<div class="pf-grid${graphic?' pf-graphics-grid':''}">${projects.map(pfCard).join('')}</div>`;
 const work=cat?(cat==='ai-videos'?pfVideoPortfolio():grid(selected,cat==='graphic-design')):PF_CATEGORIES.map(([slug,label])=>`<section class="pf-collection" aria-labelledby="pf-collection-${slug}"><div class="pf-collection-heading"><div><span class="kicker">${slug==='website-design'?'VISIT THE WEBSITES':slug==='graphic-design'?'EXPLORE THE ARTWORK':slug==='ecommerce'?'ECOMMERCE WEBSITE REFERENCES':slug==='ai-videos'?'VIDEO PORTFOLIO':'ORIGINAL DEMONSTRATIONS'}</span><h3 id="pf-collection-${slug}">${label}</h3><p>${descriptions[slug]}</p></div><a class="text-link" href="/portfolio/${slug}" data-link>View ${label.toLowerCase()} <span aria-hidden="true">→</span></a></div>${slug==='ai-videos'?pfVideoPortfolio():grid(TAO_PROJECTS.filter(p=>p.category===slug),slug==='graphic-design')}</section>`).join('');
 return innerBanner({eyebrow:'PORTFOLIO / SELECTED WORK',title,description,image:'/assets/digital-ecosystem.webp'})+`<section class="section pf-index"><div class="container"><nav class="pf-filter" aria-label="Portfolio categories"><a href="/portfolio" data-link ${!cat?'aria-current="page"':''}>All work <span>${TAO_PROJECTS.length + PF_VIDEO_PROJECTS.length}</span></a>${PF_CATEGORIES.map(c=>`<a href="/portfolio/${c[0]}" data-link ${cat===c[0]?'aria-current="page"':''}>${c[1]} <span>${c[0]==='ai-videos'?PF_VIDEO_PROJECTS.length:TAO_PROJECTS.filter(p=>p.category===c[0]).length}</span></a>`).join('')}</nav>${cat?`<div class="pf-introduction"><h2>${category[1]}</h2><p>${descriptions[cat]}</p></div>`:''}${work}<div class="pf-enquiry"><div><span class="kicker">SEE A DIRECTION YOU LIKE?</span><h3>Let's shape it around your business.</h3><p>Your audience, offer and goals will guide the final design.</p></div><a href="/contact" data-link class="button">Discuss your project →</a></div></div>${pfGalleryDialog()}</section>`;
}
function pfBindGallery(root){
 document.documentElement.classList.remove('pf-gallery-open');
 const dialog=root.querySelector('#pf-gallery-dialog');
 if(!dialog)return;
 let activeIndex=0,trigger=null;
 const image=dialog.querySelector('#pf-gallery-image');
 const title=dialog.querySelector('#pf-gallery-title');
 const counter=dialog.querySelector('#pf-gallery-counter');
 const caption=dialog.querySelector('#pf-gallery-caption');
 const announcement=dialog.querySelector('#pf-gallery-announcement');
 const close=dialog.querySelector('[data-gallery-close]');
 const showArtwork=index=>{
  activeIndex=(index+PF_GRAPHIC_PROJECTS.length)%PF_GRAPHIC_PROJECTS.length;
  const p=PF_GRAPHIC_PROJECTS[activeIndex];
  image.src=p.full||p.image;image.alt=p.alt||p.title;
  if(p.width)image.width=p.width;else image.removeAttribute('width');
  if(p.height)image.height=p.height;else image.removeAttribute('height');
  title.textContent=p.title;
  counter.textContent=`Artwork ${activeIndex+1} of ${PF_GRAPHIC_PROJECTS.length}`;
  caption.textContent=p.summary;
  announcement.textContent=`${counter.textContent}: ${p.title}`;
 };
 root.querySelectorAll('[data-graphic-open]').forEach(button=>button.addEventListener('click',()=>{
  const index=PF_GRAPHIC_PROJECTS.findIndex(p=>p.slug===button.dataset.graphicOpen);if(index<0)return;
  trigger=button;showArtwork(index);dialog.showModal();document.documentElement.classList.add('pf-gallery-open');close.focus();
 }));
 close.addEventListener('click',()=>dialog.close());
 dialog.querySelector('[data-gallery-prev]').addEventListener('click',()=>showArtwork(activeIndex-1));
 dialog.querySelector('[data-gallery-next]').addEventListener('click',()=>showArtwork(activeIndex+1));
 dialog.addEventListener('keydown',event=>{
  if(event.key==='ArrowLeft'){event.preventDefault();showArtwork(activeIndex-1);}
  else if(event.key==='ArrowRight'){event.preventDefault();showArtwork(activeIndex+1);}
  else if(event.key==='Home'){event.preventDefault();showArtwork(0);}
  else if(event.key==='End'){event.preventDefault();showArtwork(PF_GRAPHIC_PROJECTS.length-1);}
 });
 dialog.addEventListener('close',()=>{document.documentElement.classList.remove('pf-gallery-open');if(trigger&&trigger.isConnected)trigger.focus({preventScroll:true});});
}

function pfDemoButton(label,href='#demo-content'){return `<a class="pf-demo-button" href="${href}">${label} <span aria-hidden="true">→</span></a>`;}
function pfNorthline(){return `<div class="pf-live pf-live-northline"><div class="pf-demo-nav"><b>NORTHLINE<span>.</span></b><nav aria-label="Northline demo navigation"><a href="#northline-approach">Approach</a><a href="#northline-services">Services</a><a href="#northline-enquiry">Let's talk</a></nav></div><div class="pf-northline-hero"><div><span class="pf-demo-eyebrow">CLARITY FOR YOUR NEXT CHAPTER</span><h2>Good ideas.<br><em>Clear direction.</em></h2><p>A considered strategy helps a business decide what matters, communicate it clearly and move with purpose.</p>${pfDemoButton('Explore the approach','#northline-approach')}</div><div class="pf-northline-image"><img src="/assets/service-webdesign.webp" width="1536" height="1024" loading="lazy" alt="Creative workspace illustrating the Northline website concept"><span>THINK CLEARLY. MOVE FORWARD.</span></div></div><section class="pf-demo-section" id="northline-approach"><span class="pf-demo-eyebrow">THE APPROACH</span><h3>A useful plan starts with<br>better questions.</h3><div class="pf-demo-three"><article><b>01 / Understand</b><p>Define the audience, offer and decisions that need to be made.</p></article><article><b>02 / Focus</b><p>Turn competing ideas into a small set of clear priorities.</p></article><article><b>03 / Move</b><p>Build an actionable roadmap with ownership and next steps.</p></article></div></section><section class="pf-demo-section pf-demo-tinted" id="northline-services"><span class="pf-demo-eyebrow">WAYS TO WORK TOGETHER</span><div class="pf-demo-three"><article><h3>Brand clarity</h3><p>Positioning, audience definition and a message people can understand.</p></article><article><h3>Digital direction</h3><p>A connected plan for the website, content and customer journey.</p></article><article><h3>Launch planning</h3><p>A practical sequence for introducing a new idea to the right people.</p></article></div></section><section class="pf-demo-section pf-demo-booking" id="northline-enquiry"><div><span class="pf-demo-eyebrow">TRY THE EXPERIENCE</span><h3>Choose your next conversation.</h3><p>This form previews how an enquiry can be organised. It does not submit a booking or contact anyone.</p></div><form data-demo-booking="northline"><label>Your focus<select name="focus" required><option value="">Choose a topic</option><option>Brand clarity</option><option>Digital direction</option><option>Launch planning</option></select></label><label>Preferred format<select name="format"><option>Video consultation</option><option>Written project brief</option></select></label><button type="submit" class="pf-demo-button">Preview enquiry →</button><p class="pf-demo-status" aria-live="polite"></p></form></section></div>`;}
function pfSolace(){return `<div class="pf-live pf-live-solace"><div class="pf-demo-nav"><b>solace<span>.</span></b><nav aria-label="Solace demo navigation"><a href="#solace-moments">Our moments</a><a href="#solace-booking">Find your moment</a></nav></div><div class="pf-solace-hero"><div><span class="pf-demo-eyebrow">A LITTLE SPACE FOR YOURSELF</span><h2>A softer pace.<br><em>A brighter day.</em></h2><p>A warm digital welcome for a fictional wellness studio. Simple services, an easy booking journey and room to breathe.</p>${pfDemoButton('Explore the moments','#solace-moments')}</div><div class="pf-solace-scene" aria-hidden="true"><div class="pf-solace-window"></div><div class="pf-solace-vessel"></div><span>slow<br>down.</span></div></div><section class="pf-demo-section" id="solace-moments"><span class="pf-demo-eyebrow">MADE FOR YOUR EVERYDAY</span><h3>Choose a moment that fits.</h3><div class="pf-demo-three"><article><span class="pf-solace-service-symbol" aria-hidden="true">☀</span><h4>Morning movement</h4><p>A gentle, guided start to the day.</p><small>45-minute sample session</small></article><article><span class="pf-solace-service-symbol" aria-hidden="true">◌</span><h4>Mindful pause</h4><p>A quiet space to slow down and reset.</p><small>30-minute sample session</small></article><article><span class="pf-solace-service-symbol" aria-hidden="true">✧</span><h4>Creative unwind</h4><p>A relaxed, hands-on creative moment.</p><small>60-minute sample session</small></article></div></section><section class="pf-demo-section pf-demo-booking" id="solace-booking"><div><span class="pf-demo-eyebrow">SIMPLE FROM THE FIRST CLICK</span><h3>Find your moment.</h3><p>Try the appointment selector. This is a fictional studio preview; no appointment is reserved.</p></div><form data-demo-booking="solace"><label>Your session<select name="focus" required><option value="">Select a session</option><option>Morning movement</option><option>Mindful pause</option><option>Creative unwind</option></select></label><label>Preferred time<select name="format"><option>Morning / 9:00</option><option>Afternoon / 14:00</option><option>Evening / 17:30</option></select></label><button type="submit" class="pf-demo-button">Preview selection →</button><p class="pf-demo-status" aria-live="polite"></p></form></section></div>`;}
function pfPoster(tone,index){
 const form=[['01 / THE INVITATION','MAKE<br>YOUR<br>MARK.','A creative session for curious minds.','IDEAS • DESIGN • POSSIBILITY'],['02 / THE MESSAGE','GOOD<br>IDEAS<br>NEED<br>SPACE.','Make something that starts a conversation.','FORM / CREATIVE SESSIONS'],['03 / THE REMINDER','COME<br>CURIOUS.<br>LEAVE<br>INSPIRED.','Bring an idea. Find a new perspective.','YOUR NEXT CHAPTER STARTS HERE']];
 const page=[['THE AUTHOR SERIES','Every story<br>begins with<br><em>a voice.</em>','Meet the imagination behind the pages.','PAGE & VOICE / ISSUE 01'],['WORDS WORTH KEEPING','“Make room<br>for the stories<br>only you<br>can tell.”','An original campaign line for this concept.','PAGE & VOICE / THE QUOTE EDIT'],['A CONVERSATION IN CHAPTERS','Beyond<br>the last<br><em>page.</em>','A fictional author conversation and book feature.','PAGE & VOICE / THE INTERVIEW']];
 const item=(tone==='form'?form:page)[index];
 return `<div class="pf-poster pf-poster-${tone} pf-poster-${index}"><small>${item[0]}</small><strong>${item[1]}</strong><p>${item[2]}</p><span>${item[3]}</span><i aria-hidden="true">${tone==='form'?'✳':'&'}</i></div>`;
}
function pfGraphics(p){const tone=p.tone==='form'?'form':'page';return `<div class="pf-graphic-intro"><div><span class="kicker">ONE IDEA. THREE EXPRESSIONS.</span><h2>${tone==='form'?'A campaign with a clear point of view.':'An editorial voice that holds together.'}</h2></div><p>${tone==='form'?'A typographic campaign built around a simple invitation: make your mark. Cobalt, acid yellow and bold, modular layouts keep every piece connected.':'A warm editorial system for author features, original quote graphics and event announcements. The same palette, spacing and type choices give each format a familiar voice.'}</p></div><div class="pf-poster-grid">${[0,1,2].map(i=>`<button class="pf-poster-trigger" type="button" data-poster-tone="${tone}" data-poster-index="${i}" aria-label="Open ${p.title} design ${i+1}">${pfPoster(tone,i)}<span class="pf-poster-caption">Design ${String(i+1).padStart(2,'0')} <b>View design →</b></span></button>`).join('')}</div><div class="pf-design-details"><div><h3>The visual system</h3><p>${tone==='form'?'Large type, a repeated starburst and generous contrast create a flexible family of launch graphics.':'Book-like proportions, an expressive ampersand and a restrained editorial palette connect the series.'}</p></div><div><h3>Built to adapt</h3><p>These original designs demonstrate a direction that can be adapted for social posts, event announcements and brand campaigns.</p></div></div><dialog class="pf-art-dialog" id="pf-art-dialog" aria-label="Enlarged original graphic design"><button class="pf-dialog-close" type="button" data-close-dialog aria-label="Close design preview">×</button><div id="pf-art-dialog-content"></div></dialog>`;}
const PF_PRODUCTS={
 serein:[{id:'s1',name:'Daily cleanser',category:'Face',price:24,variant:'bottle',description:'A sample everyday essential.'},{id:'s2',name:'Everyday moisturiser',category:'Face',price:32,variant:'jar',description:'A considered addition to your routine.'},{id:'s3',name:'Body ritual',category:'Body',price:28,variant:'pump',description:'A small moment for yourself.'},{id:'s4',name:'The ritual set',category:'Sets',price:72,variant:'set',description:'Three sample essentials, together.'}],
 clay:[{id:'c1',name:'Arc vessel',category:'Vases',price:48,variant:'vase',description:'A sculptural accent for a quiet corner.'},{id:'c2',name:'Everyday cup',category:'Tableware',price:22,variant:'cup',description:'A warm companion for your daily pause.'},{id:'c3',name:'Gather bowl',category:'Tableware',price:36,variant:'bowl',description:'A simple form with room to share.'},{id:'c4',name:'The slow-living set',category:'Sets',price:90,variant:'ceramicset',description:'Considered objects, brought together.'}]
};
function pfProductArt(product,store){return `<div class="pf-product-art pf-product-${store} pf-product-${product.variant}" aria-hidden="true"><div class="pf-product-object"><span>${store==='serein'?'SEREIN':'c&f'}<small>${store==='serein'?'DAILY RITUAL':'HAND / FORM'}</small></span></div>${product.variant==='set'||product.variant==='ceramicset'?'<div class="pf-product-object pf-product-object-extra"></div>':''}</div>`;}
function pfProductCard(product,store){return `<article class="pf-product-card" data-product-category="${product.category}">${pfProductArt(product,store)}<div class="pf-product-heading"><h4>${product.name}</h4><span>$${product.price}</span></div><p>${product.description}</p><button type="button" class="pf-add-product" data-product-id="${product.id}" data-shop="${store}">Add to demo bag <span aria-hidden="true">+</span></button></article>`;}
function pfStore(p){const skin=p.tone==='serein';const store=skin?'serein':'clay';const categories=['All',...new Set(PF_PRODUCTS[store].map(x=>x.category))];return `<div class="pf-live pf-live-store pf-live-${store}" data-store="${store}"><div class="pf-shop-announcement">${skin?'A SMALL RITUAL. A CONSIDERED EVERYDAY.':'THOUGHTFUL OBJECTS FOR THE SPACES WE CALL HOME.'}</div><div class="pf-demo-nav"><b>${skin?'SEREIN':'CLAY & FORM'}</b><nav aria-label="Shop demo navigation"><a href="#demo-products">Shop the collection</a><button type="button" data-open-cart>Demo bag <span class="pf-cart-count">0</span></button></nav></div><div class="pf-shop-hero"><div><span class="pf-demo-eyebrow">${skin?'THE EVERYDAY COLLECTION':'QUIET FORMS. WARM SPACES.'}</span><h2>${skin?'A calmer<br>kind of care.':'Made for<br>the everyday.'}</h2><p>${skin?'Simple moments. Considered essentials. A fictional skincare storefront designed around a clear, gentle shopping experience.':'A fictional homeware collection with an editorial approach to browsing, discovering and choosing.'}</p>${pfDemoButton('Explore the collection','#demo-products')}</div><div class="pf-shop-hero-art" aria-hidden="true">${skin?'<div class="pf-bottle"><span>SEREIN<small>DAILY RITUAL</small></span></div><div class="pf-skin-orbit"></div>':'<div class="pf-vase"></div><div class="pf-small-bowl"></div>'}<span>${skin?'THE BEAUTY OF A SMALL ROUTINE':'A PLACE FOR THE THINGS YOU LOVE'}</span></div></div><section class="pf-demo-section" id="demo-products"><div class="pf-shop-section-head"><div><span class="pf-demo-eyebrow">EXPLORE THE COLLECTION</span><h3>${skin?'Everyday essentials.':'Objects with intention.'}</h3></div><div class="pf-shop-filter" role="group" aria-label="Filter demo products">${categories.map(c=>`<button type="button" data-shop-filter="${c}" aria-pressed="${c==='All'}">${c}</button>`).join('')}</div></div><div class="pf-product-grid">${PF_PRODUCTS[store].map(x=>pfProductCard(x,store)).join('')}</div><p class="pf-demo-status pf-cart-feedback" aria-live="polite"></p></section><div class="pf-shop-story"><span>${skin?'Less noise. More intention.':'Buy slowly. Choose thoughtfully.'}</span><p>This original storefront is a demonstration of layout, product discovery and basket interaction. Sample products and prices are illustrative. No payment is taken and no order is placed.</p></div><dialog class="pf-cart-dialog" id="pf-cart-dialog" aria-label="Your demo shopping bag"><button class="pf-dialog-close" type="button" data-close-dialog aria-label="Close demo bag">×</button><span class="kicker">STOREFRONT DEMONSTRATION</span><h3>Your demo bag</h3><div id="pf-cart-items"></div><div class="pf-cart-total">Sample total <strong id="pf-cart-total">$0</strong></div><p class="pf-cart-disclaimer">This is a preview. There is no checkout or payment, and these products are not offered for sale.</p><a href="/contact" data-link class="button">Build a store for my business →</a></dialog></div>`;}
function pfAutomation(){return `<div class="pf-automation"><div class="pf-automation-intro"><div><span class="kicker">ILLUSTRATIVE PROCESS DESIGN</span><h2>A clearer journey<br>from enquiry to action.</h2><p>Compare a manual process with a connected flow. Then run a sample enquiry through the proposed workflow.</p></div><div class="pf-flow-icon" aria-hidden="true"><span>01</span><i>→</i><span>02</span><i>→</i><span>03</span></div></div><div class="pf-flow-comparison"><article class="pf-flow-before"><span class="pf-comparison-label">BEFORE / MANUAL CONCEPT</span><h3>Details scattered.<br>Next steps unclear.</h3><ol><li><b>A message arrives</b><p>The enquiry sits in a busy inbox.</p></li><li><b>Details are copied by hand</b><p>Context can be spread across notes and messages.</p></li><li><b>A follow-up depends on memory</b><p>The next action has no shared owner or reminder.</p></li></ol></article><article class="pf-flow-after"><span class="pf-comparison-label">AFTER / PROPOSED CONCEPT</span><h3>One organised flow.<br>A human next step.</h3><ol><li><b>Capture the enquiry</b><p>A focused form records the request in one place.</p></li><li><b>Route the details</b><p>The enquiry is categorised and added to a pipeline.</p></li><li><b>Prepare a response</b><p>An acknowledgement and review task are prepared.</p></li><li><b>Follow up with context</b><p>A reminder helps a person make the next decision.</p></li></ol></article></div><section class="pf-flow-simulator"><div><span class="kicker">TRY THE WALKTHROUGH</span><h3>Follow one sample enquiry.</h3><p>The steps below are a local simulation. They do not connect to a CRM, send a message or schedule a real task.</p></div><div class="pf-flow-steps">${['Enquiry captured','Added to a pipeline','Acknowledgement prepared','Human review requested','Follow-up reminder prepared'].map((s,i)=>`<div class="pf-flow-step" data-flow-step="${i}"><span>${i+1}</span><b>${s}</b><small>Waiting</small></div>`).join('')}</div><button type="button" class="button" data-run-flow>Run sample enquiry →</button><p id="pf-flow-status" class="pf-demo-status" aria-live="polite">Ready when you are.</p></section><div class="pf-design-details"><div><h3>Where a person stays involved</h3><p>Qualification, pricing and the final reply remain decisions for a real person. Automation supports the process around them.</p></div><div><h3>Designed around the real process</h3><p>The right tools and triggers depend on the business. A live implementation would require its forms, inbox and chosen systems.</p></div></div></div>`;}
function pfMarketing(){return `<div class="pf-marketing"><div class="pf-morrow-board"><div><span>MORROW / INDEPENDENT STUDIO</span><h2>Make room<br>for what's<br><em>next.</em></h2><p>A fictional brand system for curious people<br>and considered ideas.</p></div><div class="pf-morrow-monogram" aria-hidden="true">m<span>.</span></div></div><section class="pf-brand-system"><div><span class="kicker">THE IDENTITY</span><h3>Warm. Clear. Forward-looking.</h3><p>A brand direction built around a simple promise: make complex ideas easier to understand and act on.</p></div><div class="pf-palette"><div style="--swatch:#23382f"><i></i><span>Forest<br><b>#23382F</b></span></div><div style="--swatch:#e9decb"><i></i><span>Oat<br><b>#E9DECB</b></span></div><div style="--swatch:#e2a46d"><i></i><span>Apricot<br><b>#E2A46D</b></span></div><div style="--swatch:#fffdf7"><i></i><span>Paper<br><b>#FFFDF7</b></span></div></div></section><section class="pf-campaign"><div class="pf-campaign-heading"><div><span class="kicker">FROM IDENTITY TO COMMUNICATION</span><h3>A connected campaign plan.</h3></div><div class="pf-campaign-tabs" role="tablist" aria-label="Campaign plan"><button type="button" role="tab" id="pf-tab-message" aria-selected="true" aria-controls="pf-plan-message" data-brand-tab="message">Message</button><button type="button" role="tab" id="pf-tab-channels" aria-selected="false" aria-controls="pf-plan-channels" data-brand-tab="channels" tabindex="-1">Channels</button><button type="button" role="tab" id="pf-tab-week" aria-selected="false" aria-controls="pf-plan-week" data-brand-tab="week" tabindex="-1">Sample week</button></div></div><div class="pf-campaign-panel" id="pf-plan-message" role="tabpanel" aria-labelledby="pf-tab-message"><div class="pf-campaign-poster"><small>YOUR NEXT CHAPTER</small><strong>Good ideas<br>deserve<br><em>good design.</em></strong><span>MORROW / MAKE ROOM FOR WHAT'S NEXT</span></div><div><h4>One message, expressed consistently.</h4><p>The campaign introduces the studio through a clear point of view, shows how it thinks and invites a conversation.</p><ul><li>Audience: independent businesses and creative founders.</li><li>Message: considered design makes the next step clearer.</li><li>Action: explore the work, then discuss a project.</li></ul></div></div><div class="pf-campaign-panel" id="pf-plan-channels" role="tabpanel" aria-labelledby="pf-tab-channels" hidden><div class="pf-channel-card"><b>Website</b><p>A home for the offer, original work and contact journey.</p></div><div class="pf-channel-card"><b>Social content</b><p>Short visual stories that explain the thinking behind a project.</p></div><div class="pf-channel-card"><b>Email</b><p>Useful updates for people who choose to stay connected.</p></div></div><div class="pf-campaign-panel" id="pf-plan-week" role="tabpanel" aria-labelledby="pf-tab-week" hidden><div class="pf-plan-day"><span>MONDAY</span><h4>Introduce the point of view</h4><p>A clear opening message and a simple brand graphic.</p></div><div class="pf-plan-day"><span>WEDNESDAY</span><h4>Show the thinking</h4><p>A short case walkthrough or behind-the-scenes design explanation.</p></div><div class="pf-plan-day"><span>FRIDAY</span><h4>Invite the next step</h4><p>A focused service post linking to a relevant enquiry page.</p></div></div></section><p class="pf-context-note">This is an original brand and campaign concept, not a live campaign or a claim about marketing results.</p></div>`;}
function workDetail(slug){
 const p=TAO_PROJECTS.find(x=>x.slug===slug);
 if(!p)return PF_ARCHIVED_ROUTES[slug]?portfolioPage(PF_ARCHIVED_ROUTES[slug]):typeof notFound==='function'?notFound():'';
 if(p.mode!=='concept')return portfolioPage(p.category);
 let demo=p.tone==='northline'?pfNorthline():p.tone==='solace'?pfSolace():p.category==='graphic-design'?pfGraphics(p):p.category==='ecommerce'?pfStore(p):p.category==='automation'?pfAutomation():pfMarketing();
 return `<section class="pf-work-header"><div class="container"><a class="pf-back" href="/portfolio/${p.category}" data-link>← Back to ${PF_CATEGORIES.find(c=>c[0]===p.category)[1]}</a><div class="pf-work-heading"><div><span class="kicker">${p.kind.toUpperCase()} / ORIGINAL CONCEPT</span><h1>${p.title}</h1><p>${p.summary}</p></div><a class="button" href="/contact" data-link>Discuss a similar project →</a></div><div class="pf-work-tags">${p.deliverables.map(x=>`<span>${x}</span>`).join('')}</div></div></section><section class="pf-work-body"><div class="container"><div class="pf-demo-notice"><span aria-hidden="true">◌</span><p><strong>Original demonstration.</strong> This is a self-initiated concept for a fictional brand. Explore the design and interactions below; it is not presented as a completed client project.</p></div>${demo}<div class="pf-work-bottom"><div><span class="kicker">MAKE IT YOUR OWN</span><h2>Your business.<br><em>Your next chapter.</em></h2><p>Let's use your goals, audience and content to build the right experience.</p></div><a href="/contact" data-link class="button">Start a conversation →</a></div></div></section>`;
}
function bindWorkDemo(){
 const root=document.getElementById('main-content');if(!root)return;
 pfBindGallery(root);
 root.querySelectorAll('[data-demo-booking]').forEach(form=>form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);const output=form.querySelector('.pf-demo-status');output.textContent=`Demo selection: ${d.get('focus')} · ${d.get('format')}. Your selection is shown locally; no enquiry or booking has been sent.`;}));
 root.querySelectorAll('[data-poster-index]').forEach(button=>button.addEventListener('click',()=>{const dialog=document.getElementById('pf-art-dialog');document.getElementById('pf-art-dialog-content').innerHTML=pfPoster(button.dataset.posterTone,Number(button.dataset.posterIndex));dialog.showModal();}));
 root.querySelectorAll('[data-close-dialog]').forEach(button=>button.addEventListener('click',()=>button.closest('dialog').close()));
 root.querySelectorAll('dialog').forEach(dialog=>dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}}));
 const shop=root.querySelector('[data-store]');
 if(shop){
  const store=shop.dataset.store,cart=new Map(),products=PF_PRODUCTS[store],dialog=document.getElementById('pf-cart-dialog');
  const drawCart=()=>{const rows=[...cart.entries()];let total=0,count=0;document.getElementById('pf-cart-items').innerHTML=rows.length?rows.map(([id,quantity])=>{const p=products.find(x=>x.id===id);total+=quantity*p.price;count+=quantity;return `<div class="pf-cart-row"><div><b>${pfEsc(p.name)}</b><span>$${p.price} each</span></div><div class="pf-cart-quantity"><button type="button" data-cart-remove="${id}" aria-label="Remove one ${pfEsc(p.name)}">−</button><span>${quantity}</span><button type="button" data-cart-add="${id}" aria-label="Add one ${pfEsc(p.name)}">+</button></div><strong>$${quantity*p.price}</strong></div>`;}).join(''):'<p class="pf-cart-empty">Your demo bag is empty. Add a sample product to try the experience.</p>';document.getElementById('pf-cart-total').textContent='$'+total;shop.querySelectorAll('.pf-cart-count').forEach(el=>el.textContent=count);};
  shop.querySelectorAll('[data-product-id]').forEach(button=>button.addEventListener('click',()=>{const id=button.dataset.productId;cart.set(id,(cart.get(id)||0)+1);drawCart();const p=products.find(x=>x.id===id);shop.querySelector('.pf-cart-feedback').textContent=`${p.name} added to your demo bag. Open the bag to review your selection.`;}));
  shop.querySelector('[data-open-cart]').addEventListener('click',()=>{drawCart();dialog.showModal();});
  document.getElementById('pf-cart-items').addEventListener('click',e=>{const add=e.target.closest('[data-cart-add]'),remove=e.target.closest('[data-cart-remove]');if(add){const id=add.dataset.cartAdd;cart.set(id,(cart.get(id)||0)+1);}if(remove){const id=remove.dataset.cartRemove;const n=(cart.get(id)||0)-1;n>0?cart.set(id,n):cart.delete(id);}if(add||remove){const id=add?add.dataset.cartAdd:remove.dataset.cartRemove;const selector=add?`[data-cart-add="${id}"]`:`[data-cart-remove="${id}"]`;drawCart();(dialog.querySelector(selector)||dialog.querySelector("[data-close-dialog]")).focus();}});
  shop.querySelectorAll('[data-shop-filter]').forEach(button=>button.addEventListener('click',()=>{const selected=button.dataset.shopFilter;shop.querySelectorAll('[data-shop-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));shop.querySelectorAll('[data-product-category]').forEach(card=>card.hidden=selected!=='All'&&card.dataset.productCategory!==selected);}));
 }
 const flowButton=root.querySelector('[data-run-flow]');
 if(flowButton)flowButton.addEventListener('click',()=>{flowButton.disabled=true;const steps=[...root.querySelectorAll('[data-flow-step]')],status=document.getElementById('pf-flow-status');steps.forEach(s=>{s.classList.remove('is-done');s.querySelector('small').textContent='Waiting';});status.textContent='Running a local demonstration…';steps.forEach((step,i)=>setTimeout(()=>{if(!step.isConnected)return;step.classList.add('is-done');step.querySelector('small').textContent='Simulated';if(i===steps.length-1){status.textContent='Walkthrough complete. The sample enquiry reached a human review step with an organised follow-up. No messages were sent.';flowButton.disabled=false;flowButton.textContent='Run the walkthrough again →';}},(i+1)*420));});
 const tabs=[...root.querySelectorAll('[data-brand-tab]')];
 const activate=button=>{tabs.forEach(b=>{const active=b===button;b.setAttribute('aria-selected',String(active));b.tabIndex=active?0:-1;root.querySelector('#pf-plan-'+b.dataset.brandTab).hidden=!active;});};
 tabs.forEach((button,i)=>{button.addEventListener('click',()=>activate(button));button.addEventListener('keydown',e=>{let next;if(e.key==='ArrowRight')next=tabs[(i+1)%tabs.length];else if(e.key==='ArrowLeft')next=tabs[(i-1+tabs.length)%tabs.length];else if(e.key==='Home')next=tabs[0];else if(e.key==='End')next=tabs[tabs.length-1];if(next){e.preventDefault();activate(next);next.focus();}});});
}
