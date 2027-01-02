import type { SiteLocale } from '@/lib/geo';

export const LOCALE_COOKIE = 'truenet_lang';
export const LOCALE_STORAGE_KEY = 'truenet_lang_preference';

export const TRANSLATIONS = {
  en: {
    nav: {
      home: 'Home',
      services: 'Services',
      ourWork: 'Our Work',
      about: 'About Us',
      contact: 'Contact',
      cta: 'Get Started',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      langLabel: 'Switch language',
    },
    hero: {
      eyebrowSuffix: 'Digital Agency & Technology',
      subtitle:
        'From powerful websites to performance-driven marketing, we help ambitious businesses grow in the digital world.',
      primaryCta: 'Start a Project',
      secondaryCta: 'Explore Our Work',
    },
    clients: {
      eyebrow: 'Trusted by Growing Brands',
    },
    services: {
      eyebrow: '01. Services',
      heading: 'Capabilities Built for Digital Growth.',
      subtitle:
        'Four core verticals working together—from websites, mobile apps, and custom software to performance-driven marketing and branding.',
      exploreCta: 'Explore details & request',
      modalLabel: 'Service',
      modalDeliverables: 'Typical Deliverables',
      modalIdealFor: 'Well suited for:',
      modalRequestCta: 'Request This Service',
      modalClose: 'Close',
      items: {
        'website-development': {
          title: 'Website Development',
          summary:
            'Custom, responsive, fast-loading websites engineered around clarity, aesthetics, and conversion.',
          description:
            'We craft modern business websites, e-commerce storefronts, custom web platforms, and high-converting landing pages built on clean architecture. Every layout adapts seamlessly across desktop, tablet, and mobile devices with ongoing maintenance support.',
          idealFor:
            'Growing brands, hospitality venues, retail stores, and service firms',
        },
        'app-development': {
          title: 'App Development',
          summary:
            'Intuitive native and cross-platform mobile applications designed for performance and everyday usability.',
          description:
            'From initial UI/UX wireframes to full deployment and maintenance, we design and build smooth Android, iOS, and cross-platform mobile apps tailored to your customers, booking flows, or internal team operations.',
          idealFor:
            'Startups, delivery services, booking platforms, and consumer brands',
        },
        'software-development': {
          title: 'Software Development',
          summary:
            'Tailored business software, CRM, ERP, and web applications built to streamline daily operations.',
          description:
            'Replace scattered spreadsheets and manual registers with reliable custom software. We engineer CRMs, ERPs, billing and inventory systems, and business management dashboards that match how your team actually works.',
          idealFor:
            'Service centers, distributors, showrooms, clinics, and growing enterprises',
        },
        'digital-marketing-branding': {
          title: 'Digital Marketing & Branding',
          summary:
            'Strategic social media, paid advertising, SEO, and content systems built to turn attention into inquiries.',
          description:
            'We connect your brand identity directly with measurable growth—combining cohesive social media management, Google & Meta Ads, SEO, creative content production, and direct WhatsApp lead-generation workflows.',
          idealFor:
            'Retail brands, hospitality, travel operators, clinics, and local businesses',
        },
      },
    },
    projects: {
      eyebrow: '02. Featured Work',
      heading: 'Selected Client Case Studies.',
      subtitle:
        'A curated selection of real e-commerce, marketplace, booking, and custom SaaS projects built for growing businesses.',
      exploreCta: 'Explore Case Study',
      liveCta: 'Visit Live Site',
      scopeTitle: 'Scope of Work',
      approachTitle: 'Creative Approach',
      startSimilarCta: 'Start a Similar Project',
      closeCta: 'Close',
    },
    ourWork: {
      eyebrowPrefix: '03. Our Work',
      publishedSuffix: 'Published Projects',
      headingMain: 'Our Work',
      headingSub: 'Turning Ideas Into Powerful Digital Experiences.',
      subtitle:
        'From stunning websites and engaging reels to creative branding and digital marketing campaigns, explore the work we create to help businesses grow.',
      sampleCta: 'Request Sample Work',
      videoHeadingEyebrow: 'Reels & Video Editing',
      videoHeading: 'Vertical Video Showcase',
      imageHeadingEyebrow: 'Creative Gallery',
      imageHeading: 'Branding, Creatives & Campaigns',
      viewLive: 'View Live Website',
      requestWalkthrough: 'Request Product Walkthrough',
      watchReel: 'Watch Reel',
      viewCreative: 'View Creative',
    },
    comparison: {
      badge: 'Built for Business Growth',
      heading: 'Your Business Deserves More Than Just a Website.',
      subtitle:
        'From your first online impression to your next customer enquiry, we help your business move forward.',
      colDifference: 'The Difference',
      colPartner: 'Strategic Partner',
      colWithout: 'Without a Strategy',
      mobileCompare: 'Compare',
      rows: [
        {
          label: 'Online Presence',
          truenet: 'Websites designed to turn visitors into customers.',
          withoutStrategy: 'Basic online presence without a clear direction.',
        },
        {
          label: 'Brand Identity',
          truenet: 'Consistent and professional brand presentation.',
          withoutStrategy: 'Inconsistent visuals and messaging.',
        },
        {
          label: 'Customer Reach',
          truenet: 'Reach the right audience through digital platforms.',
          withoutStrategy: 'Random posting without audience targeting.',
        },
        {
          label: 'Lead Generation',
          truenet: 'Campaigns focused on quality enquiries and conversions.',
          withoutStrategy: 'Marketing without measurable business goals.',
        },
        {
          label: 'Technology',
          truenet: 'Modern, responsive and scalable web solutions.',
          withoutStrategy: 'Outdated or limited digital experiences.',
        },
        {
          label: 'Business Support',
          truenet: 'Direct communication and ongoing technical assistance.',
          withoutStrategy: 'No clear direction for future improvements.',
        },
      ],
    },
    about: {
      eyebrow: '04. Why Choose TrueNet',
      heading: 'Clarity, Craft, and Accountable Delivery.',
      subtitle:
        'TrueNet IT Solutions partners with business owners and marketing teams who value thoughtful design, clean engineering, and direct communication over inflated agency promises.',
      strengths: [
        {
          title: 'Creative Thinking',
          description:
            'We approach every brief as an original design problem—crafting distinctive digital identities grounded in Swiss clarity rather than recycled templates.',
        },
        {
          title: 'Modern Technology',
          description:
            'Built on fast, maintainable modern web stacks with clean TypeScript architecture, responsive layouts, and search-friendly semantic foundations.',
        },
        {
          title: 'Business-Focused Solutions',
          description:
            'Every headline, page flow, and campaign is tied directly to how your business earns trust, captures qualified inquiries, and serves customers.',
        },
        {
          title: 'Transparent Communication',
          description:
            'Clear project scopes, honest timelines, plain-language updates, and zero jargon—so you always know what is being built and why.',
        },
        {
          title: 'Dedicated Support',
          description:
            'Our relationship does not end at launch. We remain available for refinements, content updates, campaign adjustments, and evolving digital needs.',
        },
      ],
    },
    process: {
      eyebrow: '05. Our Process',
      heading: 'Four Clear Steps from Brief to Launch.',
      subtitle:
        'A structured, collaborative workflow designed to keep strategy sharp, milestones predictable, and every stakeholder aligned.',
      stepPrefix: 'Step',
      outputsTitle: 'Key Outputs',
      steps: [
        {
          title: 'Discover',
          summary:
            'Understand your business, audience, goals, and current digital footprint.',
          details:
            'We begin with a focused conversation to learn how your business operates, who your best customers are, what sets you apart, and where friction currently sits across your website or marketing.',
          outputs: [
            'Business & audience brief',
            'Current channel review',
            'Project scope alignment',
          ],
        },
        {
          title: 'Strategize',
          summary:
            'Define the sitemap, messaging hierarchy, visual direction, and growth plan.',
          details:
            'Before writing code or launching ads, we map out clear page structures, user journeys, content priorities, and channel recommendations so every decision supports a defined purpose.',
          outputs: [
            'Information architecture',
            'Creative & brand direction',
            'Milestone timeline',
          ],
        },
        {
          title: 'Create',
          summary:
            'Design, build, and refine every pixel, interaction, and campaign asset.',
          details:
            'Our design and engineering workflow brings the strategy to life with responsive interfaces, smooth micro-interactions, accessible forms, cohesive visuals, and thorough cross-device testing.',
          outputs: [
            'Responsive web & UI build',
            'Campaign & brand assets',
            'Quality & mobile verification',
          ],
        },
        {
          title: 'Grow',
          summary:
            'Launch cleanly, gather real audience insights, and continuously improve.',
          details:
            'After launch, we support smooth handoff, refine messaging and ad creative based on genuine audience response, and collaborate on ongoing digital marketing as your business evolves.',
          outputs: [
            'Live launch & handoff',
            'Ongoing support & updates',
            'Iterative campaign refinement',
          ],
        },
      ],
    },
    industries: {
      eyebrow: '06. Industries We Serve',
      heading: 'Digital Expertise Across Real-World Sectors.',
      subtitle:
        'We tailor user journeys, design tone, and marketing channels to the way customers actually research and buy inside each industry.',
      items: [
        {
          title: 'Healthcare',
          description:
            'Clear, trustworthy websites and local discovery strategies for clinics, dental practices, wellness centers, and specialists.',
        },
        {
          title: 'Travel & Tourism',
          description:
            'Inspiring destination storytelling, itinerary showcases, and inquiry-ready platforms for tour operators and travel brands.',
        },
        {
          title: 'Retail & E-commerce',
          description:
            'Crisp product catalogs, visual merchandising layouts, and performance advertising built for modern online and omni-channel stores.',
        },
        {
          title: 'Education',
          description:
            'Accessible portals, course highlights, and admission-focused lead generation campaigns for schools, academies, and institutes.',
        },
        {
          title: 'Hospitality',
          description:
            'Atmospheric digital experiences and direct booking inquiry flows for boutique hotels, heritage villas, resorts, and cafés.',
        },
        {
          title: 'Local Businesses',
          description:
            'High-credibility websites, social presence, and targeted neighborhood advertising helping regional businesses stand out online.',
        },
      ],
    },
    testimonials: {
      eyebrow: '07. Client Feedback',
      heading: 'Space Reserved for Real Voices.',
      subtitle:
        'We publish only authentic, verified reviews from businesses we have worked with—never placeholder endorsements. Verified client feedback will appear here as engagements conclude.',
      cta: 'Worked with us? Share feedback',
      pendingText: 'Client review pending publication',
      prompt:
        'Reserved for verified client commentary following project launch and review.',
    },
    contact: {
      eyebrow: '08. Contact',
      heading: "Let's Build Something Great Together.",
      subtitle:
        'Tell us about your website, campaign, or brand goals. Share a few details below or start an instant conversation on WhatsApp.',
      emailLabel: 'Email',
      phoneLabel: 'Phone / WhatsApp',
      websiteLabel: 'Website',
      quickChatTitle: 'Prefer a quick chat?',
      quickChatDesc:
        'Open WhatsApp with your project details pre-filled for a direct conversation with our team.',
      whatsappCta: 'Chat on WhatsApp',
      nameLabel: 'Name *',
      namePlaceholder: 'Your full name',
      phoneFieldLabel: 'Phone Number *',
      phonePlaceholder: '+91 98765 43210',
      emailFieldLabel: 'Email *',
      emailPlaceholder: 'you@company.com',
      businessLabel: 'Business Name',
      businessPlaceholder: 'Your brand or company',
      serviceLabel: 'Service of Interest',
      servicePlaceholder: 'Select a service (optional)',
      multipleServices: 'Multiple Services / Full Growth Plan',
      detailsLabel: 'Project Details *',
      detailsPlaceholder:
        'Share your goals, timeline, or links you would like us to review.',
      submitCta: 'Send Project Inquiry',
      submittingCta: 'Sending Brief...',
      requiredNote: 'Fields marked * are required.',
      receivedTitle: 'Inquiry Received.',
      sendBriefWhatsApp: 'Send Brief on WhatsApp',
      sendAnother: 'Send Another Inquiry',
      refLabel: 'Reference',
      dtName: 'Name',
      dtEmail: 'Email',
      dtBusiness: 'Business',
      dtFocus: 'Focus',
    },
    footer: {
      bio: 'Modern websites, custom apps, business software, and performance-driven marketing built to help ambitious brands scale with clarity.',
      socialHeading: 'Social Media',
      exploreHeading: 'Explore',
      contactHeading: 'Get in Touch',
      whatsappBtn: 'Start a Conversation on WhatsApp',
      servicesEyebrow: 'Services',
      servicesHeading: 'End-to-End Digital Capabilities',
      viewAllServices: 'View all capabilities',
      privacy: 'Privacy Policy',
      terms: 'Terms & Conditions',
      sitemap: 'Sitemap',
    },
  },
  hinglish: {
    nav: {
      home: 'Home',
      services: 'Services',
      ourWork: 'Hamara Kaam',
      about: 'About Us',
      contact: 'Contact',
      cta: 'Shuru Karein',
      openMenu: 'Navigation menu kholein',
      closeMenu: 'Navigation menu band karein',
      langLabel: 'Bhasha badlein',
    },
    hero: {
      eyebrowSuffix: 'Digital Agency & Technology',
      subtitle:
        'Shandaar websites se lekar result-oriented digital marketing tak, hum aapke business ko online tezi se grow karne mein madad karte hain.',
      primaryCta: 'Project Shuru Karein',
      secondaryCta: 'Hamara Kaam Dekhein',
    },
    clients: {
      eyebrow: 'Chhattisgarh aur India ke Growing Brands ka Bharosa',
    },
    services: {
      eyebrow: '01. Services',
      heading: 'Aapke Business ki Digital Growth ke Liye.',
      subtitle:
        'Chaar main services ek saath—websites, mobile apps aur custom software se lekar result-dene wali marketing aur branding tak.',
      exploreCta: 'Details dekhein aur request karein',
      modalLabel: 'Service',
      modalDeliverables: 'Ismein Kya Milega',
      modalIdealFor: 'Best hai inke liye:',
      modalRequestCta: 'Yeh Service Chahiye',
      modalClose: 'Band Karein',
      items: {
        'website-development': {
          title: 'Website Development',
          summary:
            'Fast, mobile-friendly aur modern websites jo visitors ko aapke real customers mein badalti hain.',
          description:
            'Hum business websites, e-commerce stores, custom web platforms aur high-converting landing pages banate hain. Har website mobile, tablet aur desktop par bilkul smooth chalti hai, full maintenance support ke saath.',
          idealFor:
            'Growing brands, hotels, retail dukaan, showrooms aur service businesses',
        },
        'app-development': {
          title: 'App Development',
          summary:
            'Smooth aur easy-to-use Android aur iOS mobile apps jo aapke customers ke kaam ko aasan banati hain.',
          description:
            'UI/UX design se lekar Play Store aur App Store launch tak, hum aapke business, booking flow ya team management ke liye fast aur reliable mobile apps banate hain.',
          idealFor:
            'Startups, delivery businesses, booking platforms aur consumer brands',
        },
        'software-development': {
          title: 'Software Development',
          summary:
            'Custom business software, CRM, ERP aur billing tools jo roz ke kaam ko automatic aur simple banate hain.',
          description:
            'Excel sheets aur manual register ko chhodiye. Hum aapki team ke hisaab se CRM, ERP, billing & inventory systems aur management dashboards banate hain.',
          idealFor:
            'Service centers, distributors, showrooms, clinics aur growing enterprises',
        },
        'digital-marketing-branding': {
          title: 'Digital Marketing & Branding',
          summary:
            'Smart social media, Google/Meta Ads, SEO aur reels jo logon ka dhyan direct inquiries mein badalti hain.',
          description:
            'Hum aapki brand identity ko real growth se jodte hain—social media management, paid ads, SEO, creative reels/posters aur direct WhatsApp lead-generation ke saath.',
          idealFor:
            'Retail stores, restaurants, hotels, travel agencies, clinics aur local businesses',
        },
      },
    },
    projects: {
      eyebrow: '02. Featured Work',
      heading: 'Kuch Chune Hue Client Projects.',
      subtitle:
        'Real e-commerce, marketplace, booking aur custom software projects jo humne growing businesses ke liye banaye hain.',
      exploreCta: 'Case Study Dekhein',
      liveCta: 'Live Site Dekhein',
      scopeTitle: 'Kaam ka Scope',
      approachTitle: 'Hamara Approach',
      startSimilarCta: 'Aisa Project Banwayein',
      closeCta: 'Band Karein',
    },
    ourWork: {
      eyebrowPrefix: '03. Hamara Kaam',
      publishedSuffix: 'Published Projects',
      headingMain: 'Hamara Kaam',
      headingSub: 'Ideas ko Shandaar Digital Experiences mein Badalte Hain.',
      subtitle:
        'Modern websites aur engaging reels se lekar branding aur digital marketing campaigns tak—dekhiye hum businesses ko grow karne mein kaise madad karte hain.',
      sampleCta: 'Sample Work Maangein',
      videoHeadingEyebrow: 'Reels & Video Editing',
      videoHeading: 'Vertical Video Showcase',
      imageHeadingEyebrow: 'Creative Gallery',
      imageHeading: 'Branding, Creatives & Campaigns',
      viewLive: 'Live Website Dekhein',
      requestWalkthrough: 'Product Demo Maangein',
      watchReel: 'Reel Dekhein',
      viewCreative: 'Creative Dekhein',
    },
    comparison: {
      badge: 'Business Growth ke Liye Bana',
      heading: 'Aapka Business Sirf Ek Website se Kahin Zyada Deserve Karta Hai.',
      subtitle:
        'Pehle online impression se lekar aapki agli customer inquiry tak, hum aapke business ko aage badhate hain.',
      colDifference: 'Fark Kya Hai',
      colPartner: 'TrueNet ke Saath',
      colWithout: 'Bina Strategy ke',
      mobileCompare: 'Compare',
      rows: [
        {
          label: 'Online Presence',
          truenet: 'Aisi websites jo visitors ko real customers mein badalti hain.',
          withoutStrategy: 'Basic website bina kisi clear goal ya direction ke.',
        },
        {
          label: 'Brand Identity',
          truenet: 'Har jagah consistent aur professional brand look.',
          withoutStrategy: 'Alag-alag designs aur confusing messaging.',
        },
        {
          label: 'Customer Reach',
          truenet: 'Sahi audience tak pahunchna smart digital platforms ke through.',
          withoutStrategy: 'Bina targeting ke random posts karna.',
        },
        {
          label: 'Lead Generation',
          truenet: 'Quality inquiries aur real sales par focused campaigns.',
          withoutStrategy: 'Marketing bina kisi measurable business goal ke.',
        },
        {
          label: 'Technology',
          truenet: 'Modern, fast aur mobile-ready scalable web solutions.',
          withoutStrategy: 'Purani ya slow website jo customers kho deti hai.',
        },
        {
          label: 'Business Support',
          truenet: 'Direct baat-cheet aur launch ke baad bhi poora tech support.',
          withoutStrategy: 'Aage ke updates aur improvements ka koi roadmap nahi.',
        },
      ],
    },
    about: {
      eyebrow: '04. TrueNet Hi Kyun?',
      heading: 'Saaf Kaam, Creative Soch aur Bharosemand Delivery.',
      subtitle:
        'TrueNet IT Solutions un business owners ke saath kaam karta hai jo bade vaadon se zyada acche design, clean tech aur seedhi baat-cheet ko importance dete hain.',
      strengths: [
        {
          title: 'Creative Soch',
          description:
            'Hum har project ko bilkul fresh nazar se dekhte hain—copy-paste templates nahi, balki aapke brand ke hisaab se unique aur clean identity banate hain.',
        },
        {
          title: 'Modern Technology',
          description:
            'Fast aur reliable modern web tech, clean architecture, mobile-friendly design aur SEO-ready foundation—taaki aapki site Google mein bhi chamke.',
        },
        {
          title: 'Business-Focused Solutions',
          description:
            'Har page, headline aur ad campaign seedhe is goal se juda hota hai ki aapka business trust jeete aur zyada genuine inquiries laaye.',
        },
        {
          title: 'Saaf & Seedhi Baat',
          description:
            'Clear scope, honest timeline, aasaan bhasha mein updates—bina kisi technical jargon ke. Aapko hamesha pata rahega kya ban raha hai aur kyun.',
        },
        {
          title: 'Launch ke Baad Bhi Support',
          description:
            'Hamara rishta launch par khatam nahi hota. Updates, campaign changes aur naye digital plans ke liye hum hamesha aapke saath hain.',
        },
      ],
    },
    process: {
      eyebrow: '05. Hamara Process',
      heading: 'Brief se Launch tak 4 Aasaan Steps.',
      subtitle:
        'Ek simple aur clear workflow taaki aapka kaam time par poora ho aur har step par sabko clarity rahe.',
      stepPrefix: 'Step',
      outputsTitle: 'Is Step ka Result',
      steps: [
        {
          title: 'Samjhein',
          summary:
            'Aapke business, audience, goals aur current online presence ko samajhna.',
          details:
            'Hum ek seedhi baat-cheet se shuru karte hain—aapka business kaise chalta hai, aapke best customers kaun hain, aur abhi website ya marketing mein kahan improvement ki zaroorat hai.',
          outputs: [
            'Business & audience brief',
            'Current online review',
            'Clear project scope',
          ],
        },
        {
          title: 'Plan Banayein',
          summary:
            'Sitemap, messaging, visual direction aur growth roadmap finalize karna.',
          details:
            'Code likhne ya ads chalane se pehle hum page structure, customer journey, content priorities aur marketing channels map karte hain taaki har step ka ek clear maksad ho.',
          outputs: [
            'Page & content structure',
            'Brand & design direction',
            'Delivery timeline',
          ],
        },
        {
          title: 'Banayein',
          summary:
            'Har design, interaction, website aur campaign asset ko craft karna.',
          details:
            'Ab hum plan ko reality mein badalte hain—responsive website, smooth animations, easy contact forms, attractive creatives aur mobile testing ke saath.',
          outputs: [
            'Responsive website & UI',
            'Campaign & brand creatives',
            'Mobile & quality check',
          ],
        },
        {
          title: 'Grow Karein',
          summary:
            'Smooth launch, real audience feedback aur lagatar improvement.',
          details:
            'Launch ke baad hum proper handoff dete hain, real customer response dekh kar ads aur content improve karte hain, aur aapke business ke saath digital growth ko aage badhate hain.',
          outputs: [
            'Live launch & handoff',
            'Ongoing tech support',
            'Campaign optimization',
          ],
        },
      ],
    },
    industries: {
      eyebrow: '06. Kin Industries ke Saath Kaam',
      heading: 'Alag-Alag Business Sectors ka Real Experience.',
      subtitle:
        'Har sector ke customers alag tarike se search aur shopping karte hain—hum aapki website aur marketing usi hisaab se taiyaar karte hain.',
      items: [
        {
          title: 'Healthcare',
          description:
            'Clinics, dental centers, hospitals aur specialists ke liye bharosemand websites aur local Google visibility.',
        },
        {
          title: 'Travel & Tourism',
          description:
            'Tour operators aur travel brands ke liye attractive packages, itinerary showcase aur instant inquiry setup.',
        },
        {
          title: 'Retail & E-commerce',
          description:
            'Online dukaan aur showrooms ke liye clean product catalogs, easy checkout aur sales-focused ads.',
        },
        {
          title: 'Education',
          description:
            'Schools, coaching aur institutes ke liye clear portals, course details aur admission lead campaigns.',
        },
        {
          title: 'Hospitality',
          description:
            'Hotels, resorts, villas aur cafés ke liye shandaar visual presence aur direct booking inquiry flows.',
        },
        {
          title: 'Local Businesses',
          description:
            'Aapke shahar aur aas-paas ke area mein strong identity banane ke liye credible websites aur local ads.',
        },
      ],
    },
    testimonials: {
      eyebrow: '07. Client Feedback',
      heading: 'Yeh Jagah Sirf Asli Reviews ke Liye Hai.',
      subtitle:
        'Hum kabhi fake ya dummy reviews nahi daalte. Sirf un businesses ka verified feedback yahan dikhaya jayega jinke saath humne kaam kiya hai.',
      cta: 'Hamare saath kaam kiya? Review share karein',
      pendingText: 'Verified client review jald hi add hoga',
      prompt:
        'Project launch aur review ke baad asli client feedback ke liye reserved space.',
    },
    contact: {
      eyebrow: '08. Contact',
      heading: 'Chaliye Milkar Kuch Bada Banate Hain.',
      subtitle:
        'Apni website, app, software ya marketing goal ke baare mein batayein. Niche form bharein ya seedhe WhatsApp par message karein.',
      emailLabel: 'Email',
      phoneLabel: 'Phone / WhatsApp',
      websiteLabel: 'Website',
      quickChatTitle: 'Seedhi baat karni hai?',
      quickChatDesc:
        'WhatsApp kholein—aapki project details pehle se ready milengi aur humari team turant reply karegi.',
      whatsappCta: 'WhatsApp par Baat Karein',
      nameLabel: 'Aapka Naam *',
      namePlaceholder: 'Apna poora naam likhein',
      phoneFieldLabel: 'Phone Number *',
      phonePlaceholder: '+91 98765 43210',
      emailFieldLabel: 'Email *',
      emailPlaceholder: 'aap@business.com',
      businessLabel: 'Business ka Naam',
      businessPlaceholder: 'Aapki brand ya dukaan ka naam',
      serviceLabel: 'Kis Service ki Zaroorat Hai',
      servicePlaceholder: 'Service chunein (optional)',
      multipleServices: 'Multiple Services / Full Growth Plan',
      detailsLabel: 'Project Details *',
      detailsPlaceholder:
        'Apne goals, budget, timeline ya links share karein jo aap humein dikhana chahte hain.',
      submitCta: 'Inquiry Bhejein',
      submittingCta: 'Bhej Rahe Hain...',
      requiredNote: '* wale fields bharna zaroori hai.',
      receivedTitle: 'Aapki Inquiry Mil Gayi!',
      sendBriefWhatsApp: 'WhatsApp par Brief Bhejein',
      sendAnother: 'Ek Aur Inquiry Bhejein',
      refLabel: 'Reference',
      dtName: 'Naam',
      dtEmail: 'Email',
      dtBusiness: 'Business',
      dtFocus: 'Focus',
    },
    footer: {
      bio: 'Modern websites, custom apps, business software aur result-oriented marketing—taaki aapka business online bharose ke saath grow kare.',
      socialHeading: 'Social Media',
      exploreHeading: 'Explore',
      contactHeading: 'Sampark Karein',
      whatsappBtn: 'WhatsApp par Baat Shuru Karein',
      servicesEyebrow: 'Services',
      servicesHeading: 'Complete Digital Solutions',
      viewAllServices: 'Saari services dekhein',
      privacy: 'Privacy Policy',
      terms: 'Terms & Conditions',
      sitemap: 'Sitemap',
    },
  },
} as const;

export type TranslationBundle = (typeof TRANSLATIONS)['en'] | (typeof TRANSLATIONS)['hinglish'];

export function getTranslations(locale: SiteLocale): TranslationBundle {
  return TRANSLATIONS[locale];
}
