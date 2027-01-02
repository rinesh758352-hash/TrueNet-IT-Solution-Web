export const SITE_CONFIG = {
  name: 'TrueNet IT Solutions',
  shortName: 'TrueNet',
  tagline: 'Your Digital Growth Partner.',
  website: 'truenetitsolution.com',
  email: 'hello@truenetitsolution.com',
  whatsappNumber: '918818970026',
  whatsappFormatted: '+91 88189 70026',
  whatsappDisplay: 'Chat on WhatsApp',
  socialLinks: [
    {
      label: 'Instagram',
      href: 'https://www.instagram.com/truenet_it_solution/',
      iconKey: 'instagram' as const,
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/company/truenet-it-solution/',
      iconKey: 'linkedin' as const,
    },
    {
      label: 'Facebook',
      href: 'https://www.facebook.com/share/1DewZ53rKs/',
      iconKey: 'facebook' as const,
    },
  ],
};

export type ServiceItem = {
  id: string;
  index: string;
  title: string;
  summary: string;
  description: string;
  deliverables: string[];
  idealFor: string;
  iconKey: 'globe' | 'smartphone' | 'code2' | 'megaphone';
  spanClass: string;
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'website-development',
    index: '01',
    title: 'Website Development',
    summary:
      'Custom, responsive, fast-loading websites engineered around clarity, aesthetics, and conversion.',
    description:
      'We craft modern business websites, e-commerce storefronts, custom web platforms, and high-converting landing pages built on clean architecture. Every layout adapts seamlessly across desktop, tablet, and mobile devices with ongoing maintenance support.',
    deliverables: [
      'Business Website',
      'E-commerce',
      'Custom Website',
      'Landing Page',
      'WordPress',
      'Website Maintenance',
    ],
    idealFor: 'Growing brands, hospitality venues, retail stores, and service firms',
    iconKey: 'globe',
    spanClass: 'lg:col-span-6',
  },
  {
    id: 'app-development',
    index: '02',
    title: 'App Development',
    summary:
      'Intuitive native and cross-platform mobile applications designed for performance and everyday usability.',
    description:
      'From initial UI/UX wireframes to full deployment and maintenance, we design and build smooth Android, iOS, and cross-platform mobile apps tailored to your customers, booking flows, or internal team operations.',
    deliverables: [
      'Android App',
      'iOS App',
      'Cross-Platform App',
      'Custom Mobile App',
      'UI/UX Design',
      'App Maintenance',
    ],
    idealFor: 'Startups, delivery services, booking platforms, and consumer brands',
    iconKey: 'smartphone',
    spanClass: 'lg:col-span-6',
  },
  {
    id: 'software-development',
    index: '03',
    title: 'Software Development',
    summary:
      'Tailored business software, CRM, ERP, and web applications built to streamline daily operations.',
    description:
      'Replace scattered spreadsheets and manual registers with reliable custom software. We engineer CRMs, ERPs, billing and inventory systems, and business management dashboards that match how your team actually works.',
    deliverables: [
      'Custom Software',
      'CRM',
      'ERP',
      'Billing & Inventory',
      'Business Management',
      'Web Applications',
    ],
    idealFor: 'Service centers, distributors, showrooms, clinics, and growing enterprises',
    iconKey: 'code2',
    spanClass: 'lg:col-span-6',
  },
  {
    id: 'digital-marketing-branding',
    index: '04',
    title: 'Digital Marketing & Branding',
    summary:
      'Strategic social media, paid advertising, SEO, and content systems built to turn attention into inquiries.',
    description:
      'We connect your brand identity directly with measurable growth—combining cohesive social media management, Google & Meta Ads, SEO, creative content production, and direct WhatsApp lead-generation workflows.',
    deliverables: [
      'Social Media Management',
      'Google & Meta Ads',
      'SEO',
      'Content Creation',
      'Lead Generation',
      'WhatsApp Marketing',
    ],
    idealFor: 'Retail brands, hospitality, travel operators, clinics, and local businesses',
    iconKey: 'megaphone',
    spanClass: 'lg:col-span-6',
  },
];

export type ProjectItem = {
  id: string;
  title: string;
  category: 'E-Commerce' | 'Automotive' | 'Travel & Mobility' | 'Custom SaaS';
  discipline: string;
  image?: string;
  imageAlt: string;
  imagePosition?: string;
  isInternalPreview?: boolean;
  liveUrl?: string;
  domain?: string;
  summary: string;
  overview: string;
  scope: string[];
  approach: string;
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ok-bakery',
    title: 'OK Bakery',
    category: 'E-Commerce',
    discipline: 'Shopify Storefront · Custom Cake Ordering · WhatsApp Flow',
    image: '/images/previews/ok-bakery-full.jpg',
    imageAlt:
      'Live storefront preview of OK Bakery featuring fresh cakes, bakery items, and custom cake ordering.',
    imagePosition: 'object-top',
    liveUrl: 'https://okbakery.in/',
    domain: 'okbakery.in',
    summary:
      'A warm, conversion-focused online bakery storefront built for effortless cake browsing, custom order inquiries, and direct WhatsApp ordering.',
    overview:
      'OK Bakery needed an inviting digital storefront where local customers could browse birthday cakes, bakery items, and best sellers quickly on mobile and place custom or bulk orders without friction. We built a clean Shopify storefront structured around visual product discovery, clear pricing, and direct WhatsApp enquiry handoffs.',
    scope: [
      'Shopify storefront setup & responsive theme styling',
      'Categorized cakes, best sellers & bakery items catalog',
      'Custom cake & wholesale bulk enquiry form',
      'Direct WhatsApp ordering integration for faster confirmation',
    ],
    approach:
      'Warm cream surfaces, appetite-led photography, and clear category pills make selecting cakes intuitive from any phone screen, while dedicated custom and bulk inquiry sections turn website visits directly into orders.',
  },
  {
    id: 'goyal-motors',
    title: 'Goyal Motors',
    category: 'Automotive',
    discipline: 'Inventory Marketplace · Search & Filters · Lead Flow',
    image: '/images/previews/goyal-motors-full.jpg',
    imageAlt:
      'Live website preview of Goyal Motors Ambikapur pre-owned motorcycle and scooter showroom.',
    imagePosition: 'object-top',
    liveUrl: 'https://www.goyalmotorsambikapur.com/',
    domain: 'goyalmotorsambikapur.com',
    summary:
      'A certified pre-owned two-wheeler showroom website designed for quick vehicle filtering, transparent budget browsing, and instant WhatsApp test-ride inquiries.',
    overview:
      'Goyal Motors wanted to bring its physical Ambikapur motorcycle showroom online with a credible, modern buying experience. We crafted a searchable digital inventory where shoppers can filter bikes by vehicle type, brand, and price bracket before booking a showroom visit or WhatsApp chat.',
    scope: [
      'Automotive marketplace layout & responsive UI',
      'Filterable inventory by brand, budget & vehicle type',
      'Showroom highlights & inspection trust sections',
      'Direct WhatsApp stock enquiry & showroom call actions',
    ],
    approach:
      'High-contrast hero hierarchy paired with structured price-bracket cards and crisp white inventory grids lets buyers compare verified two-wheelers immediately without digging through cluttered pages.',
  },
  {
    id: 'gogobee-travels',
    title: 'GoGoBee Travels',
    category: 'Travel & Mobility',
    discipline: 'Travel Booking Website · Fleet Showcase · WhatsApp Quotes',
    image: '/images/previews/gogobee-travels-full.jpg',
    imageAlt:
      'Live website preview of GoGoBee Travels car rental and outstation taxi booking service.',
    imagePosition: 'object-top',
    liveUrl: 'https://www.gogobeetravels.com/',
    domain: 'gogobeetravels.com',
    summary:
      'A clear, fast car rental and taxi booking platform designed around popular routes, transparent fleet browsing, and one-tap WhatsApp booking.',
    overview:
      'GoGoBee Travels serves local, airport, and outstation travelers across Chhattisgarh and needed a website that converts visitors into trip inquiries in seconds. We built a structured booking experience highlighting trip types, popular routes, and available vehicles right above the fold.',
    scope: [
      'One-way, round-trip, airport & local booking interface',
      'Categorized fleet cards with clear seating & feature tags',
      'Popular route highlights & quick fare enquiry flow',
      '24/7 helpline call & direct WhatsApp booking handoff',
    ],
    approach:
      'Placing the interactive trip inquiry widget directly below the hero headline removes guesswork for travelers, while distinct route and fleet cards answer common questions before a single message is sent.',
  },
  {
    id: 'repairhubs-pro',
    title: 'RepairHubs-Pro',
    category: 'Custom SaaS',
    discipline: 'Web Application · Workflow Tracking · Internal SaaS',
    isInternalPreview: true,
    imageAlt:
      'Interactive operations workspace preview of RepairHubs-Pro repair management web application.',
    summary:
      'A custom repair management web application engineered to streamline daily device intake, bench assignments, and handover status tracking.',
    overview:
      'RepairHubs-Pro was built as an internal operations product for computer and electronics service centers managing daily repair queues. Instead of scattered paper job slips and manual status checks, technicians and front-desk staff track every device cleanly from intake through quality check and customer handover.',
    scope: [
      'Ticket intake, repair stage & handover workflow architecture',
      'Real-time queue filtering by device & repair stage',
      'Clean sidebar workspace navigation & job sheet structure',
      'Role-friendly dashboard designed for speed at the service desk',
    ],
    approach:
      'Calm neutral tables, high-legibility status pills, and instant stage filtering keep busy repair teams focused on moving tickets forward without visual fatigue.',
  },
];

export const STRENGTHS = [
  {
    index: '01',
    title: 'Creative Thinking',
    description:
      'We approach every brief as an original design problem—crafting distinctive digital identities grounded in Swiss clarity rather than recycled templates.',
  },
  {
    index: '02',
    title: 'Modern Technology',
    description:
      'Built on fast, maintainable modern web stacks with clean TypeScript architecture, responsive layouts, and search-friendly semantic foundations.',
  },
  {
    index: '03',
    title: 'Business-Focused Solutions',
    description:
      'Every headline, page flow, and campaign is tied directly to how your business earns trust, captures qualified inquiries, and serves customers.',
  },
  {
    index: '04',
    title: 'Transparent Communication',
    description:
      'Clear project scopes, honest timelines, plain-language updates, and zero jargon—so you always know what is being built and why.',
  },
  {
    index: '05',
    title: 'Dedicated Support',
    description:
      'Our relationship does not end at launch. We remain available for refinements, content updates, campaign adjustments, and evolving digital needs.',
  },
];

export type ComparisonRow = {
  index: string;
  label: string;
  truenet: string;
  withoutStrategy: string;
};

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    index: '01',
    label: 'Online Presence',
    truenet: 'Websites designed to turn visitors into customers.',
    withoutStrategy: 'Basic online presence without a clear direction.',
  },
  {
    index: '02',
    label: 'Brand Identity',
    truenet: 'Consistent and professional brand presentation.',
    withoutStrategy: 'Inconsistent visuals and messaging.',
  },
  {
    index: '03',
    label: 'Customer Reach',
    truenet: 'Reach the right audience through digital platforms.',
    withoutStrategy: 'Random posting without audience targeting.',
  },
  {
    index: '04',
    label: 'Lead Generation',
    truenet: 'Campaigns focused on quality enquiries and conversions.',
    withoutStrategy: 'Marketing without measurable business goals.',
  },
  {
    index: '05',
    label: 'Technology',
    truenet: 'Modern, responsive and scalable web solutions.',
    withoutStrategy: 'Outdated or limited digital experiences.',
  },
  {
    index: '06',
    label: 'Business Support',
    truenet: 'Direct communication and ongoing technical assistance.',
    withoutStrategy: 'No clear direction for future improvements.',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discover',
    summary:
      'Understand your business, audience, goals, and current digital footprint.',
    details:
      'We begin with a focused conversation to learn how your business operates, who your best customers are, what sets you apart, and where friction currently sits across your website or marketing.',
    outputs: ['Business & audience brief', 'Current channel review', 'Project scope alignment'],
  },
  {
    step: '02',
    title: 'Strategize',
    summary:
      'Define the sitemap, messaging hierarchy, visual direction, and growth plan.',
    details:
      'Before writing code or launching ads, we map out clear page structures, user journeys, content priorities, and channel recommendations so every decision supports a defined purpose.',
    outputs: ['Information architecture', 'Creative & brand direction', 'Milestone timeline'],
  },
  {
    step: '03',
    title: 'Create',
    summary:
      'Design, build, and refine every pixel, interaction, and campaign asset.',
    details:
      'Our design and engineering workflow brings the strategy to life with responsive interfaces, smooth micro-interactions, accessible forms, cohesive visuals, and thorough cross-device testing.',
    outputs: ['Responsive web & UI build', 'Campaign & brand assets', 'Quality & mobile verification'],
  },
  {
    step: '04',
    title: 'Grow',
    summary:
      'Launch cleanly, gather real audience insights, and continuously improve.',
    details:
      'After launch, we support smooth handoff, refine messaging and ad creative based on genuine audience response, and collaborate on ongoing digital marketing as your business evolves.',
    outputs: ['Live launch & handoff', 'Ongoing support & updates', 'Iterative campaign refinement'],
  },
];

export const INDUSTRIES = [
  {
    title: 'Healthcare',
    description:
      'Clear, trustworthy websites and local discovery strategies for clinics, dental practices, wellness centers, and specialists.',
    iconKey: 'heartPulse' as const,
  },
  {
    title: 'Travel & Tourism',
    description:
      'Inspiring destination storytelling, itinerary showcases, and inquiry-ready platforms for tour operators and travel brands.',
    iconKey: 'compass' as const,
  },
  {
    title: 'Retail & E-commerce',
    description:
      'Crisp product catalogs, visual merchandising layouts, and performance advertising built for modern online and omni-channel stores.',
    iconKey: 'shoppingBag' as const,
  },
  {
    title: 'Education',
    description:
      'Accessible portals, course highlights, and admission-focused lead generation campaigns for schools, academies, and institutes.',
    iconKey: 'graduationCap' as const,
  },
  {
    title: 'Hospitality',
    description:
      'Atmospheric digital experiences and direct booking inquiry flows for boutique hotels, heritage villas, resorts, and cafés.',
    iconKey: 'building2' as const,
  },
  {
    title: 'Local Businesses',
    description:
      'High-credibility websites, social presence, and targeted neighborhood advertising helping regional businesses stand out online.',
    iconKey: 'store' as const,
  },
];

export const TESTIMONIAL_SLOTS = [
  {
    id: 'slot-01',
    slotLabel: 'Feedback Slot 01',
    projectTag: 'OK Bakery',
    prompt: 'Reserved for verified client commentary following project launch and review.',
  },
  {
    id: 'slot-02',
    slotLabel: 'Feedback Slot 02',
    projectTag: 'Goyal Motors',
    prompt: 'Reserved for verified client commentary following project launch and review.',
  },
  {
    id: 'slot-03',
    slotLabel: 'Feedback Slot 03',
    projectTag: 'GoGoBee Travels',
    prompt: 'Reserved for verified client commentary following project launch and review.',
  },
];

export function buildWhatsAppUrl(params: {
  name?: string;
  phone?: string;
  email?: string;
  businessName?: string;
  service?: string;
  details?: string;
}) {
  const lines = ['Hello TrueNet IT Solutions,'];

  if (params.name) {
    lines.push(`Name: ${params.name}`);
  }
  if (params.businessName) {
    lines.push(`Business: ${params.businessName}`);
  }
  if (params.service) {
    lines.push(`Interested in: ${params.service}`);
  }
  if (params.phone) {
    lines.push(`Phone: ${params.phone}`);
  }
  if (params.email) {
    lines.push(`Email: ${params.email}`);
  }
  if (params.details) {
    lines.push(`Project details: ${params.details}`);
  } else {
    lines.push('I would like to discuss a digital project for my business.');
  }

  const cleanNumber = SITE_CONFIG.whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
}
