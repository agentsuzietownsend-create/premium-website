/* A local, grounded website guide. No API calls, account keys or message storage. */
(function (global) {
  'use strict';

  const CONTACT = {
    whatsapp: 'https://wa.me/2348109238464',
    email: 'mailto:wearecrativebuildertao@gmail.com'
  };
  const SERVICE_INFO = {
    'website-design': {
      name: 'Website design',
      text: 'Website design is a good starting point if your business needs a clear online home or an existing site needs a stronger design. The focus is on explaining your offer, building credibility and making the next step easy.',
      question: 'Is this a new website, or are you improving an existing one?'
    },
    'graphic-design': {
      name: 'Graphic & Canva design',
      text: 'Graphic and Canva design covers social graphics, presentations, flyers, promotional assets, lead magnets and reusable branded templates. A consistent visual system helps your marketing feel connected.',
      question: 'Which design would help most right now: social content, a presentation or a brand refresh?'
    },
    ecommerce: {
      name: 'Ecommerce',
      text: 'Ecommerce work focuses on storefront design, product presentation and a clear shopping journey. Shopify and Etsy are among the platforms described on this site. Payment, shipping and product requirements are discussed before the scope is agreed.',
      question: 'Do you already have products and a store, or are you starting from scratch?'
    },
    'ai-videos': {
      name: 'AI Video Creation',
      text: 'AI-assisted video creation includes ecommerce product showcases, promotional adverts for businesses and services, brand storytelling and short-form video concepts for social media. Share your product images, brand direction and the platform where the video will appear to discuss a suitable scope.',
      question: 'Do you need a product showcase, a business advert or a short social media video?'
    },
    automation: {
      name: 'Automation & funnels',
      text: 'Automation and funnel work helps organise lead capture, enquiries, follow-up and repetitive steps in a customer journey. The first step is to identify one bottleneck and map what should happen next.',
      question: 'Where do enquiries currently get stuck: capture, follow-up, booking or onboarding?'
    },
    marketing: {
      name: 'Digital marketing',
      text: 'Digital marketing connects your message, content, website and customer journey. The work starts with the audience and business objective so the channels and next steps make sense together.',
      question: 'Are you trying to improve visibility, make your offer clearer or turn more enquiries into conversations?'
    },
    authors: {
      name: 'Author & personal brand presence',
      text: 'Author and personal brand support can include a website, book or offer landing page, promotional graphics and clearer positioning. The aim is to make your work easier to discover and give interested people a clear next step.',
      question: 'Are you preparing a book or offer launch, or improving an existing personal brand?'
    }
  };

  const initialChoices = [
    { label: 'Help me choose a service', question: 'Help me choose a service' },
    { label: 'Show me examples', question: 'Show me examples' },
    { label: 'AI-powered discovery', question: 'What is AI-powered discovery?' },
    { label: 'Request a quote', question: 'Request a quote' },
    { label: 'How do we start?', question: 'How do we start?' }
  ];
  const serviceChoices = [
    { label: 'Website or redesign', question: 'I need a website or redesign' },
    { label: 'Graphics & Canva', question: 'I need graphic design and Canva templates' },
    { label: 'An online store', question: 'I want an ecommerce store' },
    { label: 'AI product & promo videos', question: 'I need AI videos to showcase my products or business' },
    { label: 'Automation & funnels', question: 'I need automation and lead follow-up' },
    { label: 'Digital marketing', question: 'I need digital marketing' },
    { label: 'Author / personal brand', question: 'I need an author website and personal brand' }
  ];
  const guidedSteps = {
    'website-design': [
      { label: 'A new website', question: 'I am starting a new website', pattern: /\b(new|starting|scratch)\b/, text: 'For a new website, start with your audience, your main offer and the action you want visitors to take. List the pages you need and gather your logo, text and photos. The examples can help you describe the visual direction before you request a scope.' },
      { label: 'An existing website', question: 'I have an existing website to redesign', pattern: /\b(existing|redesign|already)\b/, text: 'For a redesign, share the current website link in your enquiry and explain what feels unclear or is not working well. Useful priorities include the first impression, mobile layout, service information and how visitors contact you. Olawale can review those needs before proposing the scope.' }
    ],
    'graphic-design': [
      { label: 'Social content', question: 'I need social graphics', pattern: /\b(social|posts|content)\b/, text: 'For social graphics, identify the platform, the audience and the message each post should communicate. Gather your brand colours, logo and any approved photos. Mention whether you need individual graphics or an editable Canva template system.' },
      { label: 'A presentation', question: 'I need a presentation design', pattern: /\b(presentation|slides|deck)\b/, text: 'For a presentation, prepare the audience, purpose and slide outline first. Share the text, data and brand assets you want included, and explain whether the final file needs to stay editable. That makes it easier to scope the design work.' }
    ],
    ecommerce: [
      { label: 'Starting a store', question: 'I am starting an online store from scratch', pattern: /\b(starting|new|scratch)\b/, text: 'For a new store, gather product names, descriptions, photos and prices. Think through how customers should browse, pay and receive their orders. Share those requirements with Olawale so the platform and store scope can be discussed.' },
      { label: 'Improving a store', question: 'I already have an ecommerce store', pattern: /\b(existing|already|improving)\b/, text: 'For an existing store, include the platform and store link in your enquiry. Point out the friction you want to fix, such as product discovery, unclear product information or the checkout journey. That helps focus the redesign on the right parts of the experience.' }
    ],
    'ai-videos': [
      { label: 'A product showcase', question: 'I need a product showcase video', pattern: /\b(product|products|showcase)\b/, text: 'For a product showcase video, gather clear product images, key features and your brand assets. Share the platform where the video will appear and the message you want viewers to take away so Olawale can discuss a suitable scope.' },
      { label: 'A business advert', question: 'I need a business advert video', pattern: /\b(business|advert|adverts|promo|promotional|promotion)\b/, text: 'For a business advert video, share your offer, audience, brand assets and the action you want viewers to take. Mention where the video will appear and any launch date so the format and scope can be discussed.' },
      { label: 'A social media video', question: 'I need a short social media video', pattern: /\b(social|reel|reels|instagram|tiktok|short form)\b/, text: 'For a short social media video, identify the platform, audience and main message. Bring your brand assets and any product or service details, and discuss the format and scope with Olawale.' }
    ],
    automation: [
      { label: 'Capturing enquiries', question: 'My leads need better capture', pattern: /\b(capture|capturing|enquiries|inquiries)\b/, text: 'Start by mapping where enquiries arrive and where the information should go. A possible workflow is enquiry form → organised lead record → an appropriate next action. The exact tools, fields and handoff depend on your business and should be agreed in the scope.' },
      { label: 'Following up leads', question: 'My leads need a better follow-up workflow', pattern: /\b(follow up|following up)\b/, text: 'For follow-up, define what triggers a message, when it should happen and which steps still need a person. Then map the content and handoff. The automation concept in the portfolio shows a before-and-after workflow you can explore.' }
    ],
    marketing: [
      { label: 'Improve visibility', question: 'I want to improve my brand visibility', pattern: /\b(visibility|awareness)\b/, text: 'For visibility, clarify who you want to reach, what they need and where they currently discover businesses like yours. Review your message and content before choosing channels. Bring that goal to the project discussion so the plan fits your audience.' },
      { label: 'Explain my offer', question: 'I need my offer to be clearer', pattern: /\b(offer|clearer|message|messaging)\b/, text: 'A clearer offer starts with who you help, the problem you address and the next step you want people to take. Your website, graphics and content should express that consistently. Share your current message and what customers usually ask about.' }
    ],
    authors: [
      { label: 'A book launch', question: 'I am preparing a book launch', pattern: /\b(book|launch)\b/, text: 'For a book launch, gather your book cover, description, author biography, purchase links and any confirmed launch details. These can support an author page, landing page and coordinated promotional assets. Discuss the assets and channels you need before agreeing the project.' },
      { label: 'My existing brand', question: 'I want to improve my existing personal brand', pattern: /\b(existing|improve|brand)\b/, text: 'For an existing personal brand, gather your biography, portrait, current website or social links and the work or offer you want to highlight. The next step is to clarify the audience, message and action visitors should take.' }
    ]
  };
  const contactLinks = () => [
    { label: 'Discuss your project', href: '/contact' },
    { label: 'WhatsApp Olawale', href: CONTACT.whatsapp }
  ];
  const detailsChoices = () => [
    { label: 'What should I prepare?', question: 'What should I prepare for this project?' },
    { label: 'Pricing & timeline', question: 'How much will it cost and how long will it take?' },
    { label: 'Contact Olawale', question: 'How can I contact Olawale?' }
  ];

  function normalise(value) {
    return String(value || '').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[’']/g, '').replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
  }

  function serviceFrom(question) {
    if (/\b(videos?|reels?)\b/.test(question)) return 'ai-videos';
    if (/\b(author|authors|book|books|writer|writers|personal brand|creator)\b/.test(question)) return 'authors';
    if (/\b(ecommerce|e commerce|shopify|etsy|online store|online shop|sell products|selling products|storefront|product page|aesop|smilewears|hingees)\b/.test(question)) return 'ecommerce';
    if (/\b(automation|automate|automated|funnel|funnels|crm|follow up|workflow|workflows|lead capture|onboarding)\b/.test(question)) return 'automation';
    if (/\b(graphic|graphics|canva|flyer|flyers|presentation|presentations|logo|logos|visual identity|branding|brand refresh|social graphics|social design)\b/.test(question)) return 'graphic-design';
    if (/\b(marketing|seo|content strategy|social media|ads|advertising|visibility|awareness)\b/.test(question)) return 'marketing';
    if (/\b(website|websites|web design|web development|site|redesign|wix|squarespace|webflow|duda|odoo|wordpress|landing page)\b/.test(question)) return 'website-design';
    return null;
  }

  function serviceLinks(service) {
    const category = service === 'authors' ? 'marketing' : service;
    return [
      { label: 'Explore the services', href: '/services' },
      { label: 'See related examples', href: '/portfolio/' + category }
    ];
  }

  /** Pure FAQ resolver, also available as window.answerVisitorQuestion for verification. */
  function answerVisitorQuestion(input, context) {
    context = context || {};
    const q = normalise(input);
    const foundService = serviceFrom(q);
    const service = foundService || (SERVICE_INFO[context.service] ? context.service : null);
    const nextContext = service ? { service: service } : {};
    const reply = (text, links, choices) => ({ text: text, links: links || [], choices: choices || [], context: nextContext });


    if (/\b(ai powered discovery|ai search|geo|generative engine optimization|generative engine optimisation|perplexity|gemini|claude|chatgpt visibility)\b/.test(q)) {
      return reply('AI-powered discovery is about making your business information clear, consistent and accessible to search and AI systems. TBG can discuss improvements to your website content, business listings, structured data and service information. No provider can guarantee inclusion in AI answers. What is your business type, and do you already have a website?', contactLinks(), [{label:'Discuss my visibility',question:'I want to discuss my AI discovery project'}]);
    }
    if (/\b(restaurant|cafe|bakery|hotel|shortlet|real estate|school|clinic)\b/.test(q) && !/\b(price|cost|budget|contact|portfolio|example)\b/.test(q)) {
      return {text:'For your business, a mobile-friendly website with clear services, location information and a simple enquiry or booking journey is a useful starting point. The exact features depend on your customers and operations. Do you already have a website, or are you starting from scratch?',links:serviceLinks('website-design'),choices:guidedSteps['website-design'].map(x=>({label:x.label,question:x.question})),context:{service:'website-design'}};
    }
    if (/\b(project brief|request a quote|discuss my ai discovery project|discuss my project)\b/.test(q)) {
      return reply('To prepare a useful project brief, include your business name, current website if any, desired outcome, approximate budget and preferred launch date. You can send these directly to our team using the links below. Please do not share passwords or payment details in this chat.',contactLinks());
    }

    if (!q) return reply('What would you like help with?', [], initialChoices);
    if (/^(hi|hello|hey|good morning|good afternoon|good evening|hello there|hey there)$/.test(q)) {
      return reply('Hello! I can help you explore TBG Solution’s services, find example work or prepare a project enquiry. Where would you like to start?', [], initialChoices);
    }
    if (/\b(thank you|thanks|thank u|cheers)\b/.test(q) && q.length < 50) {
      return reply('You’re welcome. When you’re ready, share a little about your project with Olawale.', contactLinks(), initialChoices.slice(0, 2));
    }
    if (/\b(privacy|private|save|saved|store|stored|record|recorded|remember|data)\b/.test(q) && /\b(chat|conversation|messages|guide|my information|my data)\b/.test(q)) {
      return reply('This guide keeps the current conversation only in this page’s memory. It does not send your questions to Olawale or an AI service, and the conversation resets when you reload the page. Use the contact links when you want to send an actual enquiry.', contactLinks());
    }
    if (/\b(are you a real person|are you human|are you ai|chatgpt|chat bot|chatbot|robot|who am i talking to|who are you)\b/.test(q)) {
      return reply('I’m TBG Solution’s automated website guide, using the information provided on this site. I can explain services and help you find the right page. Olawale can answer questions that need a personal response.', contactLinks());
    }
    if (/\b(human|real person|speak to|talk to|contact|whatsapp|email|phone|call you|call him|number)\b/.test(q) && !/\b(follow up|automation|funnel)\b/.test(q)) {
      return reply('You can reach Olawale directly on WhatsApp at +234 810 923 8464 or email wearecrativebuildertao@gmail.com. Share your business, what you need and your preferred timing. The contact form prepares an email in your own email app.', [
        { label: 'Open WhatsApp', href: CONTACT.whatsapp },
        { label: 'Email Olawale', href: CONTACT.email },
        { label: 'Open project form', href: '/contact' }
      ]);
    }
    if (/\b(help me choose|which service|what service|not sure|dont know what|walk me|walkthrough|guide me|where should i start|where do i start)\b/.test(q)) {
      return reply('Let’s start with what you want to improve. Choose the closest goal below, and I’ll point you to a relevant service and example.', [], serviceChoices);
    }
    if (/\b(what do you do|what do you offer|what services do you (offer|provide|have)|what services can you (offer|provide)|your services|all services|list( your)? services)\b/.test(q)) {
      return reply('TBG Solution offers seven connected services: website design, graphic and Canva design, ecommerce, AI video creation, automation and funnels, digital marketing, and author or personal brand presence. Which would you like to explore?', [{ label: 'View all seven services', href: '/services' }], serviceChoices);
    }
    if (/\b(aesop|smilewears|hingees)\b/.test(q)) {
      return reply('Aesop, Smilewears and Hingees are included as live ecommerce references for browsing storefront design and product presentation. They are external stores, with their own shopping and checkout terms, and are not presented as TBG Solution client projects or affiliated businesses. Aesop and Smilewears also appear in Selected Work on the homepage. Explore the Ecommerce category or discuss the direction you want for your store with Olawale.', [{ label: 'Explore ecommerce references', href: '/portfolio/ecommerce' }, { label: 'Discuss your store', href: '/contact' }]);
    }
    if (/\b(buy|purchase|checkout|place an order|cart)\b/.test(q) && (String(context.route || '').startsWith('/work/') || String(context.route || '').startsWith('/portfolio/ecommerce') || /\b(demo|example|sample|portfolio)\b/.test(q))) {
      return reply('The Ecommerce portfolio links to Aesop, Smilewears and Hingees as external storefront references, with no claim of TBG Solution client work or affiliation. Shopping, checkout and payment are handled by each business on its own website under its own terms. The portfolio itself does not take orders or payments. To discuss a store for your business, contact Olawale.', [{ label: 'Explore ecommerce references', href: '/portfolio/ecommerce' }, { label: 'Discuss an online store', href: '/contact' }]);
    }
    if (/\b(portfolio|example|examples|demo|demos|sample|samples|previous work|past work|case stud|real clients|client projects|completed projects|before and after|before after)\b/.test(q)) {
      const specific = service ? serviceLinks(service).slice(1) : [{ label: 'Open the portfolio', href: '/portfolio' }];
      const automationNote = service === 'automation' ? ' The automation example compares a manual process with a proposed organised workflow; it is illustrative, not a measured client result.' : '';
      const ecommerceNote = service === 'ecommerce' ? ' The Ecommerce category links to Aesop, Smilewears and Hingees as external storefront references, with no claim of TBG Solution client work or affiliation.' : '';
      return reply('The portfolio includes live website projects, selected website and ecommerce references, an uploaded graphic design gallery you can click to enlarge, two AI video examples, and clearly labelled automation and brand concepts. The concept previews illustrate possible directions, not measured client results. Explore a category to see the work and examples available.' + ecommerceNote + automationNote, specific, [
        { label: 'Website examples', question: 'Show me website examples' },
        { label: 'Store examples', question: 'Show me ecommerce examples' },
        { label: 'Design examples', question: 'Show me graphic design examples' },
        { label: 'AI video examples', question: 'Show me AI video examples' }
      ]);
    }

    const answers = [];
    if (/\b(price|prices|pricing|cost|costs|quote|quotation|budget|affordable|expensive|how much|fees|rate|rates)\b/.test(q)) {
      answers.push('Pricing is quoted after the scope is understood. Share the pages or deliverables you need, any existing site or content, your deadline and an approximate budget. Olawale can then discuss a suitable scope; this guide cannot confirm a price.');
    }
    if (/\b(how long|timeline|timelines|deadline|turnaround|duration|days|weeks|when can|urgent|quickly|delivery time)\b/.test(q)) {
      answers.push('The timeline is confirmed after reviewing the scope, content and availability. If you have a launch date, include it in your enquiry so it can be discussed before work starts.');
    }
    if (/\b(revision|revisions|changes|edits|unlimited|review rounds|feedback rounds)\b/.test(q)) {
      answers.push('Review stages and revision limits should be agreed in the project scope before work begins. Share your feedback together at each review, and discuss new requirements separately if the scope changes.');
    }
    if (/\b(pay|payment|payments|deposit|invoice|refund|refunds|cancel|cancellation|instalment|installment)\b/.test(q)) {
      if (/\b(customer|customers|shop|store|checkout|ecommerce|products)\b/.test(q)) {
        answers.push('An ecommerce payment setup depends on the platform, your business location and the payment provider’s requirements. Describe the checkout options you need so Olawale can confirm what fits the project.');
      } else {
        answers.push('Payment methods, the payment schedule and any cancellation or refund terms are discussed directly with Olawale and agreed before the project starts. The website guide cannot take payments or confirm payment terms.');
      }
    }
    if (/\b(hosting|domain|dns|subscription|subscriptions|domain name)\b/.test(q)) {
      answers.push('Domain registration, hosting and any platform subscriptions should be confirmed in the project scope. Tell Olawale what accounts or domain you already have so setup and any separate costs can be explained.');
    }
    if (/\b(maintenance|maintain|support|after launch|ongoing|updates|handover|training|manage it myself|edit it myself)\b/.test(q)) {
      answers.push('Ask about the handover you will need and whether ongoing updates or maintenance should be part of your scope. Training, responsibilities and any continued support should be agreed for your particular project.');
    }
    if (/\b(prepare|need from me|send you|send him|requirements|brief|what information|provide|content|copywriting|photos|images|text|logo files)\b/.test(q)) {
      answers.push('A useful brief includes your business and audience, the goal, the services or products to feature, any existing website, brand assets and example styles you like. Add your preferred deadline and budget range. If content or images are missing, mention that so the scope can account for them.');
    }
    if (/\b(own|ownership|copyright|source files|editable|access|password|login|credentials)\b/.test(q)) {
      answers.push('Agree which final files, account access and handover materials are included before starting. Use your own business accounts where appropriate, and share access through the platform’s collaborator tools rather than sending passwords in this chat.');
    }
    if (/\b(guarantee|guaranteed|sales|results|rank|ranking|first page|number one|number 1|conversion|leads)\b/.test(q) && /\b(guarantee|guaranteed|promise|how many|how much|rank|ranking|first page|number one|number 1|results)\b/.test(q)) {
      answers.push('The work aims to improve clarity, credibility and the customer journey. A design or marketing project cannot promise a fixed number of sales, leads or search rankings. Discuss your goal and how success will be evaluated with Olawale.');
    }
    if (/\b(platform|platforms|wix|squarespace|webflow|shopify|odoo|duda|wordpress|etsy|canva)\b/.test(q) && !/\bi (need|want)\b/.test(q)) {
      answers.push('The website services listed here cover Wix, Squarespace, Webflow, Shopify, Odoo and Duda, with Canva for visual design and Etsy included in ecommerce work. The choice depends on your needs. For WordPress or another unlisted platform, ask Olawale to confirm fit before agreeing the scope.');
    }
    if (answers.length) {
      return reply(answers.slice(0, 3).join('\n\n'), contactLinks(), detailsChoices().filter(c => !q.includes(normalise(c.question))));
    }
    if (context.service && (!foundService || foundService === context.service)) {
      const step = (guidedSteps[context.service] || []).find(item => item.pattern.test(q));
      if (step) return reply(step.text, serviceLinks(context.service).concat([{ label: 'Discuss this project', href: '/contact' }]), detailsChoices());
    }
    if (/\b(how do we start|how to start|how do i start|start a project|start working|process|steps|how does it work|hire|book a call|consultation|work with you)\b/.test(q)) {
      return reply('Start with a short project enquiry.\n\n1. Share your business, goal and current situation.\n2. Discuss the deliverables, content, budget and timing with Olawale.\n3. Agree the scope and review stages before work starts.\n\nThe contact form opens your email app with the brief, or you can begin on WhatsApp.', contactLinks(), [{ label: 'What should I prepare?', question: 'What should I prepare for a project?' }]);
    }
    if (/\b(who is|what is tbg|what is tao|about olawale|about tbg|about tao|your experience|your background|your name)\b/.test(q)) {
      return reply('TBG Solution is led by Olawale Taofeek. His work connects website design, visual communication, digital marketing and practical systems to help businesses create a clearer online presence. The About page explains his approach.', [{ label: 'Meet Olawale', href: '/about' }], initialChoices);
    }
    if (/\b(where are you|where is|location|based|country|countries|international|abroad|remote|time zone|timezone|available|availability|hours|weekend)\b/.test(q)) {
      return reply('Use WhatsApp or email to discuss your project and confirm availability, time zone and any local requirements with Olawale. This guide does not have a live calendar or a confirmed response-time promise.', contactLinks());
    }
    if (foundService) {
      const info = SERVICE_INFO[foundService];
      const followups = (guidedSteps[foundService] || []).map(step => ({ label: step.label, question: step.question }));
      return reply(info.text + '\n\n' + info.question, serviceLinks(foundService), followups.concat([{ label: 'Pricing & timeline', question: 'How much will it cost and how long will it take?' }]));
    }
    return reply('I can help with TBG Solution’s services, live website and ecommerce references, the graphic design gallery, AI video examples, labelled concepts and the steps for starting a project. I don’t have a reliable answer to that question in the website information. Olawale can give you a tailored answer directly.', contactLinks(), initialChoices);
  }

  let host = null;
  let panel = null;
  let toggle = null;
  let transcript = null;
  let input = null;
  let previousFocus = null;
  let conversationContext = {};
  let messageCount = 0;

  function node(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  }

  function navigateFromGuide(event, href) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    setOpen(false, false);
    if (typeof global.go === 'function') global.go(href);
    else global.location.assign(href);
  }

  function appendMessage(role, content) {
    const article = node('div', 'tao-guide-message tao-guide-message--' + role);
    article.setAttribute('aria-label', role === 'user' ? 'You' : 'TBG Solution website guide');
    const body = node('div', 'tao-guide-message-copy');
    String(content.text).split('\n\n').forEach(paragraph => body.appendChild(node('p', '', paragraph)));
    if (role === 'assistant') {
      const sender = node('div','tao-guide-sender');
      const logo = node('img','tao-guide-sender-logo'); logo.src = '/assets/tao-logo.webp'; logo.alt = ''; sender.appendChild(logo);
      sender.appendChild(node('strong','','TBG')); article.appendChild(sender);
    }
    article.appendChild(body);
    if (content.links && content.links.length) {
      const links = node('div', 'tao-guide-links');
      content.links.forEach(link => {
        const a = node('a', 'tao-guide-link', link.label);
        a.href = link.href;
        if (link.href.startsWith('/')) a.addEventListener('click', event => navigateFromGuide(event, link.href));
        else if (link.href.startsWith('https://')) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
        links.appendChild(a);
      });
      article.appendChild(links);
    }
    if (content.choices && content.choices.length) {
      const choices = node('div', 'tao-guide-choices');
      content.choices.forEach(choice => {
        const button = node('button', 'tao-guide-choice', choice.label);
        button.type = 'button';
        button.addEventListener('click', () => sendQuestion(choice.question));
        choices.appendChild(button);
      });
      article.appendChild(choices);
    }
    transcript.appendChild(article);
    messageCount++;
    while (messageCount > 24 && transcript.firstElementChild) {
      transcript.firstElementChild.remove();
      messageCount--;
    }
    transcript.scrollTop = transcript.scrollHeight;
  }

  let pendingReply = null;
  function sendQuestion(question) {
    const text = String(question || '').trim().slice(0, 500);
    if (!text || pendingReply !== null) return;
    appendMessage('user', { text });
    if (input) { input.value = ''; input.disabled = true; }
    const typing = node('div', 'tao-guide-typing');
    typing.setAttribute('role','status');
    typing.setAttribute('aria-label','TBG is preparing a response');
    const dots = node('span','tao-guide-dots');
    dots.setAttribute('aria-hidden','true');
    for(let i=0;i<3;i++) dots.appendChild(node('i'));
    const typingLogo = node('img','tao-guide-sender-logo'); typingLogo.src = '/assets/tao-logo.webp'; typingLogo.alt = ''; typing.appendChild(typingLogo);
    typing.appendChild(dots);
    typing.appendChild(node('span','','TBG is typing…'));
    transcript.appendChild(typing);
    transcript.scrollTop = transcript.scrollHeight;
    pendingReply = global.setTimeout(() => {
      pendingReply = null;
      typing.remove();
      if (input) input.disabled = false;
      const answer = answerVisitorQuestion(text, Object.assign({}, conversationContext, { route: global.location.pathname }));
      conversationContext = answer.context || {};
      appendMessage('assistant', answer);
    }, 850 + Math.min(text.length * 8, 1000));
  }

  function resetConversation() {
    if (pendingReply !== null) { global.clearTimeout(pendingReply); pendingReply = null; }
    if (input) input.disabled = false;
    conversationContext = {};
    messageCount = 0;
    transcript.replaceChildren();
    appendMessage('assistant', {
      text: 'Hello! I’m TBG, your automated business assistant. Tell me what you want to achieve, and I’ll help you explore the right service.',
      choices: initialChoices
    });
  }

  function setOpen(open, restoreFocus) {
    if (!host || !panel) return;
    if (open) previousFocus = document.activeElement;
    panel.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close TBG Solution website guide' : 'Open TBG Solution website guide');
    host.classList.toggle('tao-guide--open', open);
    if (open) {
      transcript.scrollTop = transcript.scrollHeight;
      panel.querySelector('.tao-guide-close').focus({ preventScroll: true });
    } else if (restoreFocus !== false) {
      const focusTarget = previousFocus && previousFocus.isConnected ? previousFocus : toggle;
      focusTarget.focus({ preventScroll: true });
    }
  }

  function mountVisitorChat() {
    if (typeof document === 'undefined') return;
    if (host && host.isConnected) return;
    host = node('aside', 'tao-guide');
    host.id = 'tao-visitor-guide';
    host.setAttribute('aria-label', 'Website help');

    panel = node('section', 'tao-guide-panel');
    panel.id = 'tao-guide-panel';
    panel.hidden = true;
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-labelledby', 'tao-guide-title');
    panel.setAttribute('aria-describedby', 'tao-guide-description');
    panel.setAttribute('aria-modal', 'false');

    const head = node('header', 'tao-guide-head');
    const mark = node('span', 'tao-guide-mark');
    const avatar = node('img','tao-guide-avatar'); avatar.src = '/assets/tao-logo.webp'; avatar.alt = ''; mark.appendChild(avatar);
    mark.setAttribute('aria-hidden', 'true');
    head.appendChild(mark);
    const heading = node('div', 'tao-guide-heading');
    const title = node('h2', '', 'TBG');
    title.id = 'tao-guide-title';
    heading.appendChild(title);
    heading.appendChild(node('p', '', 'Available 24/7'));
    head.appendChild(heading);
    const reset = node('button', 'tao-guide-reset', 'Reset');
    reset.type = 'button';
    reset.title = 'Start a new conversation';
    reset.setAttribute('aria-label', 'Start a new conversation');
    reset.addEventListener('click', resetConversation);
    head.appendChild(reset);
    const close = node('button', 'tao-guide-close', '×');
    close.type = 'button';
    close.setAttribute('aria-label', 'Close website guide');
    close.addEventListener('click', () => setOpen(false));
    head.appendChild(close);
    panel.appendChild(head);

    const description = node('p', 'tao-guide-description', 'Instant answers about services and this website. For a tailored answer, contact Olawale.');
    description.id = 'tao-guide-description';
    panel.appendChild(description);
    transcript = node('div', 'tao-guide-transcript');
    transcript.setAttribute('role', 'log');
    transcript.setAttribute('aria-live', 'polite');
    transcript.setAttribute('aria-relevant', 'additions text');
    transcript.setAttribute('aria-label', 'Conversation');
    transcript.tabIndex = 0;
    panel.appendChild(transcript);

    const form = node('form', 'tao-guide-form');
    const label = node('label', 'tao-guide-input-label', 'Your question');
    label.htmlFor = 'tao-guide-question';
    form.appendChild(label);
    const row = node('div', 'tao-guide-input-row');
    input = node('input', 'tao-guide-input');
    input.id = 'tao-guide-question';
    input.name = 'question';
    input.type = 'text';
    input.maxLength = 500;
    input.placeholder = 'Ask about services, pricing or next steps…';
    input.autocomplete = 'off';
    row.appendChild(input);
    const send = node('button', 'tao-guide-send', '→');
    send.type = 'submit';
    send.setAttribute('aria-label', 'Send question');
    row.appendChild(send);
    form.appendChild(row);
    form.addEventListener('submit', event => { event.preventDefault(); sendQuestion(input.value); });
    form.appendChild(node('p', 'tao-guide-privacy', 'Keep questions general. No messages are sent to Olawale from this guide.'));
    panel.appendChild(form);
    host.appendChild(panel);

    toggle = node('button', 'tao-guide-toggle');
    toggle.type = 'button';
    toggle.id = 'tao-guide-toggle';
    toggle.setAttribute('aria-label', 'Open TBG Solution website guide');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-controls', 'tao-guide-panel');
    const icon = node('span', 'tao-guide-toggle-icon');
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = '✦';
    toggle.appendChild(icon);
    toggle.appendChild(node('span', '', 'Ask TBG'));
    toggle.addEventListener('click', () => setOpen(panel.hidden));
    host.appendChild(toggle);
    document.body.appendChild(host);
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && !panel.hidden) {
        event.preventDefault();
        setOpen(false);
      }
    });
    resetConversation();
  }

  global.answerVisitorQuestion = answerVisitorQuestion;
  global.mountVisitorChat = mountVisitorChat;
})(typeof window !== 'undefined' ? window : globalThis);
