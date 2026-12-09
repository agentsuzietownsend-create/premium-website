function articleCard(a){return `<a class="article-card reveal" href="/articles/${a[0]}" data-link><small>${a[1]}</small><h3>${a[2]}</h3><p>${a[3]}</p><span class="text-link">Read Article ${arrow}</span></a>`}
function articlesPage(){return `${innerBanner({eyebrow:'ARTICLES & INSIGHTS',title:'Practical thinking for your online presence.',description:'Clear explanations to help you make informed decisions about websites, design and digital marketing.',image:'/assets/service-webdesign.webp'})}<section class="section"><div class="container article-grid">${articles.map(a=>articleCard(a)).join('')}</div></section>`}
function article(slug){const a=articles.find(x=>x[0]===slug);if(!a)return notFound();return `${innerBanner({eyebrow:a[1],title:a[2],description:a[3],image:'/assets/tao-hero-workspace.webp'})}<article class="section"><div class="container article-body"><a href="/articles" data-link class="text-link article-back">← Back to articles</a>${a[4].map(p=>`<p>${p}</p>`).join('')}<div class="callout"><h3>Need help applying this to your business?</h3><p>Tell me what you are building and we can discuss a useful next step.</p><a href="/contact" data-link class="button">Start a conversation ${arrow}</a></div></div></article>`}
function notFound(){return `${innerBanner({eyebrow:'PAGE NOT FOUND',title:'Let’s get you back on track.',description:'The page you requested is not available. Explore the services or start from the homepage.',image:'/assets/tao-hero-workspace.webp'})}<section class="section"><div class="container"><a href="/" data-link class="button">Return home ${arrow}</a></div></section>`}
function render() {
  const p = location.pathname.replace(/\/$/, '') || '/';
  let body;
  if (p === '/') body = home();
  else if (p === '/about') body = aboutPage();
  else if (p === '/services') body = servicesPageNew();
  else if (p === '/portfolio') body = portfolioPage();
  else if (p.startsWith('/portfolio/')) body = portfolioPage(p.split('/')[2]);
  else if (p.startsWith('/work/')) body = workDetail(p.split('/')[2]);
  else if (p === '/articles') body = articlesPage();
  else if (p.startsWith('/articles/')) body = article(p.split('/')[2]);
  else if (p === '/contact') body = contactPage();
  else body = notFound();
  document.getElementById('app').innerHTML = header() + `<main id="main-content" tabindex="-1">${body}</main>` + footer();
  bind();
  reveal();
  bindWorkDemo();
  mountVisitorChat();
  const titles = {'/about':'About Olawale', '/services':'Services', '/portfolio':'Portfolio', '/articles':'Articles & Insights', '/contact':'Discuss Your Project'};
  const category = cats.find(c => p === '/portfolio/' + c[0]);
  const post = articles.find(a => p === '/articles/' + a[0]);
  const project = TAO_PROJECTS.find(item => p === '/work/' + item.slug);
  const archivedCategory = typeof PF_ARCHIVED_ROUTES !== 'undefined' && p.startsWith('/work/') ? PF_CATEGORIES.find(c => c[0] === PF_ARCHIVED_ROUTES[p.split('/')[2]]) : null;
  const pageTitle = titles[p] || category?.[1] || post?.[2] || project?.title || archivedCategory?.[1] || 'Page Not Found';
  document.title = p === '/' ? 'TAO Business Growth — Websites, Design & Digital Marketing' : `${pageTitle} — TAO Business Growth`;
  document.querySelectorAll('#nav a').forEach(a => {
    if (a.pathname === p || (a.pathname !== '/' && p.startsWith(a.pathname + '/')) || (a.pathname === '/portfolio' && p.startsWith('/work/'))) a.setAttribute('aria-current', 'page');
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
