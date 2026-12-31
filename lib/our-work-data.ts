export type PortfolioCategoryId =
  | 'all'
  | 'website-development'
  | 'reels-video-editing'
  | 'social-media-creatives'
  | 'branding-graphics'
  | 'digital-marketing-ads'
  | 'software-web-apps';

export type ProjectCategoryId = Exclude<PortfolioCategoryId, 'all'>;

export type WorkMediaType = 'live' | 'internal' | 'video' | 'image';

export type PortfolioCategoryMeta = {
  id: PortfolioCategoryId;
  label: string;
  shortLabel: string;
  emptyTitle: string;
  emptyDescription: string;
};

export const PORTFOLIO_CATEGORIES: PortfolioCategoryMeta[] = [
  {
    id: 'all',
    label: 'All Work',
    shortLabel: 'All Work',
    emptyTitle: 'No published projects yet',
    emptyDescription:
      'Publish a project in the Portfolio Manager to showcase it here.',
  },
  {
    id: 'website-development',
    label: 'Website Development',
    shortLabel: 'Websites',
    emptyTitle: 'No websites published yet',
    emptyDescription:
      'Add a live client website URL to showcase it in a browser preview frame.',
  },
  {
    id: 'reels-video-editing',
    label: 'Reels & Video Editing',
    shortLabel: 'Reels & Video',
    emptyTitle: 'No reels or videos published yet',
    emptyDescription:
      'Add real MP4, WebM, YouTube, or Vimeo reel URLs with thumbnails to feature your video editing work here.',
  },
  {
    id: 'social-media-creatives',
    label: 'Social Media Creatives',
    shortLabel: 'Social Media',
    emptyTitle: 'No social media creatives published yet',
    emptyDescription:
      'Upload real Instagram posts, festival creatives, or campaign graphics to populate this gallery.',
  },
  {
    id: 'branding-graphics',
    label: 'Branding & Graphics',
    shortLabel: 'Branding',
    emptyTitle: 'No branding projects published yet',
    emptyDescription:
      'Add real logo designs, brand identity previews, posters, or business cards to display here.',
  },
  {
    id: 'digital-marketing-ads',
    label: 'Digital Marketing & Ads',
    shortLabel: 'Marketing & Ads',
    emptyTitle: 'No ad creatives published yet',
    emptyDescription:
      'Add actual Google Ads or Meta Ads creative graphics and verified campaign notes to feature them here.',
  },
  {
    id: 'software-web-apps',
    label: 'Software & Web Applications',
    shortLabel: 'Software & Apps',
    emptyTitle: 'No software projects published yet',
    emptyDescription:
      'Add admin dashboards, SaaS products, or custom business applications to display here.',
  },
];

export type WorkProject = {
  number: string;
  id: string;
  title: string;
  category: string;
  categoryId: ProjectCategoryId;
  description: string;
  url?: string;
  domain?: string;
  type: WorkMediaType;
  previewImage?: string;
  previewWidth?: number;
  previewHeight?: number;
  allowLiveEmbed?: boolean;
  thumbnailUrl?: string;
  imageAlt?: string;
  imagePosition?: string;
  videoUrl?: string;
  duration?: string;
  campaignPlatform?: string;
  published: boolean;
  order: number;
};

export const DEFAULT_PORTFOLIO_PROJECTS: WorkProject[] = [
  {
    number: '01',
    id: 'ok-bakery',
    title: 'OK Bakery',
    category: 'E-commerce Website',
    categoryId: 'website-development',
    url: 'https://okbakery.in/',
    domain: 'okbakery.in',
    type: 'live',
    previewImage: '/images/previews/ok-bakery-full.jpg',
    previewWidth: 1000,
    previewHeight: 4800,
    allowLiveEmbed: false,
    imageAlt: 'Full scrollable homepage preview of OK Bakery online storefront.',
    description:
      'Modern bakery storefront built for effortless online browsing and orders.',
    published: true,
    order: 1,
  },
  {
    number: '02',
    id: 'shri-ganesh-art-gallery',
    title: 'Shri Ganesh Art Gallery',
    category: 'E-commerce Website',
    categoryId: 'website-development',
    url: 'https://shriganeshartgallery.in/',
    domain: 'shriganeshartgallery.in',
    type: 'live',
    previewImage: '/images/previews/shri-ganesh-art-gallery-full.jpg',
    previewWidth: 1000,
    previewHeight: 4800,
    allowLiveEmbed: true,
    imageAlt: 'Full scrollable homepage preview of Shri Ganesh Art Gallery.',
    description:
      'Online gallery showcasing traditional art and handcrafted creative pieces.',
    published: true,
    order: 2,
  },
  {
    number: '03',
    id: 'gogobee-travels',
    title: 'GoGoBee Travels',
    category: 'Travel & Taxi Website',
    categoryId: 'website-development',
    url: 'https://www.gogobeetravels.com/',
    domain: 'gogobeetravels.com',
    type: 'live',
    previewImage: '/images/previews/gogobee-travels-full.jpg',
    previewWidth: 1000,
    previewHeight: 4800,
    allowLiveEmbed: true,
    imageAlt: 'Full scrollable homepage preview of GoGoBee Travels.',
    description:
      'Simple, convenient website for taxi bookings and travel services.',
    published: true,
    order: 3,
  },
  {
    number: '04',
    id: 'vikkionway',
    title: 'VikkionWay',
    category: 'Car Rental Website',
    categoryId: 'website-development',
    url: 'https://vikkionway.com/',
    domain: 'vikkionway.com',
    type: 'live',
    previewImage: '/images/previews/vikkionway-full.jpg',
    previewWidth: 1000,
    previewHeight: 1000,
    allowLiveEmbed: true,
    imageAlt: 'Scrollable homepage preview of VikkionWay car rental website.',
    description:
      'Car rental platform built for quick browsing and customer enquiries.',
    published: true,
    order: 4,
  },
  {
    number: '05',
    id: 'mandal-computer-electronics',
    title: 'Mandal Computer & Electronics',
    category: 'Business Website / Repair Management',
    categoryId: 'website-development',
    url: 'https://mandalcomputer.com/',
    domain: 'mandalcomputer.com',
    type: 'live',
    previewImage: '/images/previews/mandal-computer-electronics-full.jpg',
    previewWidth: 1000,
    previewHeight: 3006,
    allowLiveEmbed: true,
    imageAlt: 'Full scrollable homepage preview of Mandal Computer & Electronics.',
    description:
      'Business website and repair system for computer and electronics services.',
    published: true,
    order: 5,
  },
  {
    number: '06',
    id: 'aadi-shakti-tour-travels',
    title: 'Aadi Shakti Tour & Travels',
    category: 'Travel Website',
    categoryId: 'website-development',
    url: 'https://www.aadishaktitourandtravels.com/',
    domain: 'aadishaktitourandtravels.com',
    type: 'live',
    previewImage: '/images/previews/aadi-shakti-tour-travels-full.jpg',
    previewWidth: 1000,
    previewHeight: 4800,
    allowLiveEmbed: true,
    imageAlt: 'Full scrollable homepage preview of Aadi Shakti Tour & Travels.',
    description:
      'Clean travel website highlighting tour packages and booking details.',
    published: true,
    order: 6,
  },
  {
    number: '07',
    id: 'narayana-tours-travels',
    title: 'Narayana Tours & Travels',
    category: 'Travel & Car Rental Website',
    categoryId: 'website-development',
    url: 'https://narayanatoursandtravels.in/',
    domain: 'narayanatoursandtravels.in',
    type: 'live',
    previewImage: '/images/previews/narayana-tours-travels-full.jpg',
    previewWidth: 1000,
    previewHeight: 1000,
    allowLiveEmbed: true,
    imageAlt: 'Scrollable homepage preview of Narayana Tours & Travels.',
    description:
      'Travel and car rental site designed for easy route and fleet discovery.',
    published: true,
    order: 7,
  },
  {
    number: '08',
    id: 'vision-consultancy',
    title: 'Vision Consultancy',
    category: 'Corporate Website',
    categoryId: 'website-development',
    url: 'https://www.visionconsultant.in/',
    domain: 'visionconsultant.in',
    type: 'live',
    previewImage: '/images/previews/vision-consultancy-full.jpg',
    previewWidth: 1000,
    previewHeight: 1000,
    allowLiveEmbed: true,
    imageAlt: 'Scrollable homepage preview of Vision Consultancy.',
    description:
      'Professional corporate website presenting consultancy services clearly.',
    published: true,
    order: 8,
  },
  {
    number: '09',
    id: 'goyal-motors',
    title: 'Goyal Motors',
    category: 'Automotive Business Website',
    categoryId: 'website-development',
    url: 'https://www.goyalmotorsambikapur.com/',
    domain: 'goyalmotorsambikapur.com',
    type: 'live',
    previewImage: '/images/previews/goyal-motors-full.jpg',
    previewWidth: 1000,
    previewHeight: 3588,
    allowLiveEmbed: true,
    imageAlt: 'Full scrollable homepage preview of Goyal Motors.',
    description:
      'Automotive business website establishing a clear digital presence.',
    published: true,
    order: 9,
  },
  {
    number: '10',
    id: 'repairhubs-pro',
    title: 'RepairHubs-Pro',
    category: 'Repair Management Web Application / SaaS',
    categoryId: 'software-web-apps',
    type: 'internal',
    description:
      'Repair management web app built to streamline daily service workflows.',
    published: true,
    order: 10,
  },
  // Existing studio brand & visual direction imagery from /public/images/
  {
    number: '11',
    id: 'branding-the-dessert-boxx',
    title: 'The Dessert Boxx',
    category: 'Brand Identity & Packaging Direction',
    categoryId: 'branding-graphics',
    type: 'image',
    thumbnailUrl: '/images/project_dessert_boxx_1798393494389.jpg',
    imageAlt:
      'Artisanal gourmet dessert box featuring handcrafted macarons, chocolate tarts, and pistachio pastries.',
    imagePosition: 'object-[22%_72%]',
    description:
      'Refined visual direction and gifting aesthetic crafted for an artisanal dessert label.',
    published: true,
    order: 11,
  },
  {
    number: '12',
    id: 'branding-rajasthali-craft',
    title: 'Rajasthali Art & Craft',
    category: 'Editorial Visual Direction',
    categoryId: 'branding-graphics',
    type: 'image',
    thumbnailUrl: '/images/project_rajasthali_craft_1798393563727.jpg',
    imageAlt:
      'Hand-painted Jaipur blue pottery vase, carved brass and rosewood box, and indigo block-print textile.',
    imagePosition: 'object-center',
    description:
      'Gallery-inspired visual identity framing heritage craft collections with modern restraint.',
    published: true,
    order: 12,
  },
  {
    number: '13',
    id: 'branding-aashiyana-villa',
    title: 'Aashiyana Villa Udaipur',
    category: 'Hospitality Brand Aesthetics',
    categoryId: 'branding-graphics',
    type: 'image',
    thumbnailUrl: '/images/project_aashiyana_villa_1798393494047.jpg',
    imageAlt:
      'Serene whitewashed heritage villa courtyard in Udaipur with sandstone balcony and reflection pool.',
    imagePosition: 'object-center',
    description:
      'Architectural visual presentation designed for a boutique heritage hospitality brand.',
    published: true,
    order: 13,
  },
];

// Keep backward-compatible export alias used elsewhere if referenced
export const OUR_WORK_PROJECTS: WorkProject[] = DEFAULT_PORTFOLIO_PROJECTS.filter(
  (project) =>
    project.categoryId === 'website-development' ||
    project.categoryId === 'software-web-apps'
);

export const PORTFOLIO_STORAGE_KEY = 'truenet_portfolio_items_v1';

export function extractDomainFromUrl(rawUrl: string): string {
  try {
    const parsed = new URL(rawUrl);
    return parsed.hostname.replace(/^www\./, '');
  } catch {
    return rawUrl.replace(/^https?:\/\/(www\.)?/, '').split('/')[0] ?? '';
  }
}

export function normalizeProjectNumbers(items: WorkProject[]): WorkProject[] {
  return [...items]
    .sort((a, b) => a.order - b.order)
    .map((item, idx) => ({
      ...item,
      order: idx + 1,
      number: String(idx + 1).padStart(2, '0'),
    }));
}

export function isSafeHttpOrRelativeUrl(url?: string): boolean {
  if (!url) return false;
  const trimmed = url.trim();
  if (trimmed.startsWith('/')) return true;
  if (trimmed.startsWith('data:image/')) return true;
  if (trimmed.startsWith('blob:')) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function parseEmbedVideoUrl(
  rawUrl?: string
): { kind: 'direct' | 'youtube' | 'vimeo' | 'invalid'; src: string } {
  if (!rawUrl) return { kind: 'invalid', src: '' };
  const trimmed = rawUrl.trim();

  if (trimmed.startsWith('blob:') || /\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(trimmed)) {
    return { kind: 'direct', src: trimmed };
  }

  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.replace(/^www\./, '');

    if (host === 'youtube.com' || host === 'm.youtube.com') {
      if (parsed.pathname.startsWith('/shorts/')) {
        const id = parsed.pathname.split('/shorts/')[1]?.split('/')[0];
        if (id) {
          return {
            kind: 'youtube',
            src: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0`,
          };
        }
      }
      const v = parsed.searchParams.get('v');
      if (v) {
        return {
          kind: 'youtube',
          src: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(v)}?autoplay=1&rel=0`,
        };
      }
      if (parsed.pathname.startsWith('/embed/')) {
        return { kind: 'youtube', src: trimmed };
      }
    }

    if (host === 'youtu.be') {
      const id = parsed.pathname.replace('/', '').split('/')[0];
      if (id) {
        return {
          kind: 'youtube',
          src: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0`,
        };
      }
    }

    if (host === 'vimeo.com') {
      const id = parsed.pathname.split('/').filter(Boolean)[0];
      if (id && /^\d+$/.test(id)) {
        return {
          kind: 'vimeo',
          src: `https://player.vimeo.com/video/${id}?autoplay=1`,
        };
      }
    }

    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return { kind: 'direct', src: trimmed };
    }
  } catch {
    return { kind: 'invalid', src: '' };
  }

  return { kind: 'invalid', src: '' };
}

export function loadStoredPortfolio(): WorkProject[] {
  if (typeof window === 'undefined') return DEFAULT_PORTFOLIO_PROJECTS;
  try {
    const raw = window.localStorage.getItem(PORTFOLIO_STORAGE_KEY);
    if (!raw) return DEFAULT_PORTFOLIO_PROJECTS;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return DEFAULT_PORTFOLIO_PROJECTS;
    }
    const valid = parsed
      .filter(
        (item): item is WorkProject =>
          Boolean(item) &&
          typeof item.id === 'string' &&
          typeof item.title === 'string' &&
          typeof item.categoryId === 'string' &&
          typeof item.type === 'string'
      )
      .map((item) => {
        const defaultMatch = DEFAULT_PORTFOLIO_PROJECTS.find(
          (def) => def.id === item.id
        );
        if (!defaultMatch) return item;

        // Upgrade legacy http:// URLs to verified https:// and attach default preview snapshot when missing
        const upgradedUrl =
          item.url &&
          defaultMatch.url?.startsWith('https://') &&
          item.url.startsWith('http://') &&
          item.url.replace(/^http:\/\//, 'https://') === defaultMatch.url
            ? defaultMatch.url
            : item.url;

        // Always upgrade built-in legacy crop previews to full-page scrollable snapshots
        const isLegacyPreview =
          !item.previewImage ||
          item.previewImage === '/images/okbakery-live-preview.jpg' ||
          (item.previewImage.startsWith('/images/previews/') &&
            !item.previewImage.endsWith('-full.jpg'));

        return {
          ...item,
          url: upgradedUrl,
          previewImage: isLegacyPreview
            ? defaultMatch.previewImage
            : item.previewImage,
          previewWidth: isLegacyPreview
            ? defaultMatch.previewWidth
            : item.previewWidth ?? defaultMatch.previewWidth,
          previewHeight: isLegacyPreview
            ? defaultMatch.previewHeight
            : item.previewHeight ?? defaultMatch.previewHeight,
          allowLiveEmbed:
            item.allowLiveEmbed !== undefined
              ? item.allowLiveEmbed
              : defaultMatch.allowLiveEmbed,
          imageAlt: item.imageAlt || defaultMatch.imageAlt,
        };
      });
    return valid.length > 0
      ? normalizeProjectNumbers(valid)
      : DEFAULT_PORTFOLIO_PROJECTS;
  } catch {
    return DEFAULT_PORTFOLIO_PROJECTS;
  }
}

export function saveStoredPortfolio(items: WorkProject[]): boolean {
  if (typeof window === 'undefined') return false;
  try {
    // Strip transient blob URLs before serializing to localStorage
    const persistable = items.map((item) => ({
      ...item,
      videoUrl: item.videoUrl?.startsWith('blob:') ? '' : item.videoUrl,
    }));
    window.localStorage.setItem(
      PORTFOLIO_STORAGE_KEY,
      JSON.stringify(persistable)
    );
    return true;
  } catch {
    return false;
  }
}
