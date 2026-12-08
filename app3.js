function about(){return `<section class="page-hero"><div class="container"><span class="kicker">ABOUT OLAWALE</span><h1>Creativity, technology and marketing — <em>working together.</em></h1><p class="intro">I help businesses, creators and organizations create online experiences that are easier to understand, trust and act on.</p></div></section><section class="section"><div class="container split"><div class="copy"><h2>I build around the <em>whole experience.</em></h2><p>I'm Olawale Taofeek, a digital marketer whose work sits at the intersection of creativity, technology and online growth.</p><p>My strongest day-to-day focus is visual design and website design, including Canva creative work and websites built around platforms such as Wix, Squarespace, Webflow, Shopify, Odoo and Duda. I also work with automation, sales funnels and practical digital systems that can make customer journeys more organized.</p><p>I approach each project by asking what the visitor needs to understand, what the business needs the visitor to do next, and how design and technology can make that path easier.</p><div class="badges"><span>✓ Associate · Elevate Bureau</span><span>✓ Associate · Perspective Foundation Circle</span></div><a href="/contact" data-link class="button">Work With Me ${arrow}</a></div><div class="portrait"><img src="/assets/olawale-taofeek-portrait.jpg" alt="Portrait of Olawale Taofeek, TAO Business Growth" width="1254" height="1254" loading="lazy" decoding="async"><span class="image-label">DESIGN · MARKETING · TECHNOLOGY</span></div></div></section><section class="section surface"><div class="container"><span class="kicker">HOW I THINK</span><h2>A practical approach to <em>digital presence.</em></h2><div class="principle-grid">${[['Clarity','Make the offer easy to understand.'],['Credibility','Build visual and structural trust.'],['Connection','Make channels work together.'],['Iteration','Improve using what the audience teaches us.']].map((x,i)=>`<div class="principle"><b>0${i+1}</b><h3>${x[0]}</h3><p>${x[1]}</p></div>`).join('')}</div></div></section>`}
function servicesPage(){return `<section class="page-hero"><div class="container"><span class="kicker">SERVICES</span><h1>Digital services designed to help your brand <em>show up better online.</em></h1><p class="intro">From the first visual impression to the systems behind the scenes, I work across the digital experience.</p></div></section><section class="section"><div class="container">${services.map((s,i)=>`<div class="service-row"><span class="service-no">0${i+1}</span><div><h2>${s[1]}</h2><div class="tag-row">${s[4].map(t=>`<span class="tag">${t}</span>`).join('')}</div></div><div><p><strong>${s[2]}</strong></p><p>${s[3]}</p><div class="card-links"><a href="/portfolio/${s[0]}" data-link>View Concept Work ${arrow}</a><a href="/contact" data-link>Discuss a Project ${arrow}</a></div></div></div>`).join('')}</div></section>`}
function portfolio(cat){if(cat&&!names[cat])return notFound();let title=cat?cats.find(c=>c[0]===cat)[1]:'Portfolio';return `<section class="page-hero"><div class="container"><span class="kicker">CONCEPT PORTFOLIO</span><h1>${cat?`20 original ${title.toLowerCase()} <em>showcase concepts.</em>`:`Ideas designed to demonstrate <em>what's possible.</em>`}</h1><p class="intro">These are original concept projects created to demonstrate capability and creative direction. They are not presented as completed client engagements.</p></div></section><section class="section"><div class="container"><div class="category-nav">${cats.map(c=>`<a href="/portfolio/${c[0]}" data-link>${c[1]}</a>`).join('')}</div>${cat?`<div class="project-grid">${projectCards(cat)}</div>`:cats.map(c=>`<section style="margin-bottom:80px"><div class="section-head"><div><span class="kicker">${c[1]}</span><h2>${c[1]} <em>concepts.</em></h2></div><a href="/portfolio/${c[0]}" data-link class="text-link">View all 20 ${arrow}</a></div><div class="project-grid">${projectCards(c[0],3)}</div></section>`).join('')}</div></section>`}
function articleCard(a){return `<a class="article-card reveal" href="/articles/${a[0]}" data-link><small>${a[1]}</small><h3>${a[2]}</h3><p>${a[3]}</p><span class="text-link">Read Article ${arrow}</span></a>`}
function articlesPage(){return `<section class="page-hero"><div class="container"><span class="kicker">ARTICLES & INSIGHTS</span><h1>Practical thinking for a stronger <em>online presence.</em></h1><p class="intro">Useful explanations for business owners, creators and authors who want to understand the digital decisions behind growth.</p></div></section><section class="section"><div class="container article-grid">${articles.map(a=>articleCard(a)).join('')}</div></section>`}
function article(slug){const a=articles.find(x=>x[0]===slug);if(!a)return notFound();return `<section class="page-hero"><div class="container article-body"><a href="/articles" data-link class="text-link">← Back to Articles</a><div style="margin-top:35px"><span class="kicker">${a[1]}</span><h1>${a[2]}</h1><p class="intro">${a[3]}</p></div></div></section><article class="section"><div class="container article-body">${a[4].map(p=>`<p>${p}</p>`).join('')}<div class="callout"><h3>Need help applying this to your business?</h3><p>Tell me what you are building and I can help you think through the right digital experience.</p><a href="/contact" data-link class="button">Start a Conversation ${arrow}</a></div></div></article>`}
function contact(){return `<section class="page-hero"><div class="container"><span class="kicker">CONTACT</span><h1>Let's talk about what you're <em>building.</em></h1><p class="intro">Tell me where you are now, what you want to improve and what a successful project would look like.</p></div></section><section class="section"><div class="container contact-layout"><div><h2>Start a <em>conversation.</em></h2><p class="intro">You can use the project form or contact me directly through the channels below.</p><div class="contact-links"><a target="_blank" href="https://wa.me/2348109238464">◉ WhatsApp — 08109238464</a><a target="_blank" href="https://www.linkedin.com/in/olawale-taofeek-118651433">in LinkedIn — Olawale Taofeek</a><a target="_blank" href="https://web.facebook.com/profile.php?id=61593415721636">f Facebook — Connect with me</a><a href="mailto:wearecrativebuildertao@gmail.com">✉ wearecrativebuildertao@gmail.com</a></div></div><form class="form" id="contactForm"><div class="form-grid"><label>Full Name<input name="name" required placeholder="Your name"></label><label>Email Address<input name="email" type="email" required placeholder="you@example.com"></label></div><div class="form-grid"><label>Phone Number<input name="phone" placeholder="Optional"></label><label>Service Needed<select name="service" required><option value="">Select a service</option>${services.map(s=>`<option>${s[1]}</option>`).join('')}<option>Something Else</option></select></label></div><label>Budget Range<select name="budget"><option>Not sure yet</option><option>Under $500</option><option>$500 – $1,500</option><option>$1,500 – $3,000</option><option>$3,000+</option></select></label><label>Tell me about your project<textarea name="message" rows="7" required placeholder="What are you building, what do you need help with, and what would a successful outcome look like?"></textarea></label><button class="button" type="submit">Send Project Enquiry ${arrow}</button></form></div></section>`}
function notFound(){return `<section class="page-hero"><div class="container"><span class="kicker">404</span><h1>That page couldn't be <em>found.</em></h1><a href="/" data-link class="button">Return Home</a></div></section>`}
function render() {
  const p = location.pathname.replace(/\/$/, '') || '/';
  let body;
  if (p === '/') body = home();
  else if (p === '/about') body = about();
  else if (p === '/services') body = servicesPage();
  else if (p === '/portfolio') body = portfolio();
  else if (p.startsWith('/portfolio/')) body = portfolio(p.split('/')[2]);
  else if (p === '/articles') body = articlesPage();
  else if (p.startsWith('/articles/')) body = article(p.split('/')[2]);
  else if (p === '/contact') body = contact();
  else body = notFound();
  document.getElementById('app').innerHTML = header() + `<main id="main-content" tabindex="-1">${body}</main>` + footer();
  bind();
  reveal();
  const titles = {'/about':'About Olawale', '/services':'Services', '/portfolio':'Concept Portfolio', '/articles':'Articles & Insights', '/contact':'Discuss Your Project'};
  const category = cats.find(c => p === '/portfolio/' + c[0]);
  const post = articles.find(a => p === '/articles/' + a[0]);
  const pageTitle = titles[p] || category?.[1] || post?.[2] || 'Page Not Found';
  document.title = p === '/' ? 'TAO Business Growth — Websites, Design & Digital Marketing' : `${pageTitle} — TAO Business Growth`;
  document.querySelectorAll('#nav a').forEach(a => {
    if (a.pathname === p || (a.pathname !== '/' && p.startsWith(a.pathname + '/'))) a.setAttribute('aria-current', 'page');
  });
}
function updateThemeControl() {
  const dark = document.documentElement.dataset.theme === 'dark';
  const button = document.getElementById('theme');
  if (button) {
    button.setAttribute('aria-pressed', String(dark));
    button.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
  }
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#0a192e' : '#faf8f3');
}
function bind() {
  document.querySelectorAll('[data-link]').forEach(a => a.onclick = e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    go(a.getAttribute('href'));
  });
  const theme = document.getElementById('theme');
  if (theme) theme.onclick = () => {
    const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (_) {}
    updateThemeControl();
  };
  updateThemeControl();
  const menu = document.getElementById('menu');
  const nav = document.getElementById('nav');
  function closeMenu() {
    nav?.classList.remove('open');
    menu?.setAttribute('aria-expanded', 'false');
    menu?.setAttribute('aria-label', 'Open navigation');
  }
  if (menu && nav) menu.onclick = () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  };
  document.onkeydown = e => {
    if (e.key === 'Escape' && nav?.classList.contains('open')) { closeMenu(); menu?.focus(); }
  };
  document.onclick = e => {
    if (nav?.classList.contains('open') && !nav.contains(e.target) && !menu.contains(e.target)) closeMenu();
  };
  const form = document.getElementById('contactForm');
  if (form) form.onsubmit = e => {
    e.preventDefault();
    const d = new FormData(form);
    const subject = encodeURIComponent(`Portfolio enquiry: ${d.get('service')}`);
    const body = encodeURIComponent(`Name: ${d.get('name')}\nEmail: ${d.get('email')}\nPhone: ${d.get('phone')}\nService: ${d.get('service')}\nBudget: ${d.get('budget')}\n\nProject details:\n${d.get('message')}`);
    location.href = `mailto:wearecrativebuildertao@gmail.com?subject=${subject}&body=${body}`;
  };
}
let revealObserver;
function reveal() {
  revealObserver?.disconnect();
  const elements = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    elements.forEach(el => el.classList.add('show'));
    return;
  }
  revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('show'); revealObserver.unobserve(entry.target); }
  }), {threshold:.08});
  elements.forEach(el => revealObserver.observe(el));
}
window.onpopstate = render;
if (!['light','dark'].includes(document.documentElement.dataset.theme)) document.documentElement.dataset.theme = 'light';
render();
