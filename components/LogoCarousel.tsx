import {
  Bike,
  CakeSlice,
  Car,
  Globe,
  Megaphone,
  MessageCircle,
  Sparkles,
  Wrench,
} from 'lucide-react';

type CarouselLogoItem = {
  id: string;
  name: string;
  tag: string;
  iconKey:
    | 'cakeSlice'
    | 'bike'
    | 'car'
    | 'wrench'
    | 'megaphone'
    | 'globe'
    | 'messageCircle'
    | 'sparkles';
  badgeClass: string;
  tagColorClass: string;
};

const ICON_MAP = {
  cakeSlice: CakeSlice,
  bike: Bike,
  car: Car,
  wrench: Wrench,
  megaphone: Megaphone,
  globe: Globe,
  messageCircle: MessageCircle,
  sparkles: Sparkles,
};

const CAROUSEL_ITEMS: CarouselLogoItem[] = [
  {
    id: 'ok-bakery',
    name: 'OK Bakery',
    tag: 'E-Commerce Client',
    iconKey: 'cakeSlice',
    badgeClass: 'border-rose-200 bg-rose-50 text-rose-600',
    tagColorClass: 'text-rose-600',
  },
  {
    id: 'goyal-motors',
    name: 'Goyal Motors',
    tag: 'Automotive Client',
    iconKey: 'bike',
    badgeClass: 'border-indigo-200 bg-indigo-50 text-indigo-600',
    tagColorClass: 'text-indigo-600',
  },
  {
    id: 'gogobee-travels',
    name: 'GoGoBee Travels',
    tag: 'Travel Client',
    iconKey: 'car',
    badgeClass: 'border-amber-200 bg-amber-50 text-amber-700',
    tagColorClass: 'text-amber-700',
  },
  {
    id: 'repairhubs-pro',
    name: 'RepairHubs-Pro',
    tag: 'Custom SaaS',
    iconKey: 'wrench',
    badgeClass: 'border-violet-200 bg-violet-50 text-violet-600',
    tagColorClass: 'text-violet-600',
  },
  {
    id: 'google-ads',
    name: 'Google Ads',
    tag: 'Platform',
    iconKey: 'megaphone',
    badgeClass: 'border-blue-200 bg-blue-50 text-[#2563EB]',
    tagColorClass: 'text-[#2563EB]',
  },
  {
    id: 'meta-ads',
    name: 'Meta Business',
    tag: 'Platform',
    iconKey: 'sparkles',
    badgeClass: 'border-sky-200 bg-sky-50 text-sky-600',
    tagColorClass: 'text-sky-600',
  },
  {
    id: 'nextjs',
    name: 'Next.js Web',
    tag: 'Stack',
    iconKey: 'globe',
    badgeClass: 'border-slate-300 bg-slate-100 text-[#111827]',
    tagColorClass: 'text-slate-600',
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp Business',
    tag: 'Integration',
    iconKey: 'messageCircle',
    badgeClass: 'border-emerald-200 bg-emerald-50 text-emerald-600',
    tagColorClass: 'text-emerald-600',
  },
];

function LogoTrack({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <div
      aria-hidden={duplicate || undefined}
      className="flex shrink-0 items-center gap-12 pr-12 sm:gap-16 sm:pr-16"
    >
      {CAROUSEL_ITEMS.map((item) => {
        const Icon = ICON_MAP[item.iconKey];
        return (
          <div
            key={`${duplicate ? 'dup' : 'main'}-${item.id}`}
            className="flex items-center gap-3 whitespace-nowrap shrink-0 select-none"
          >
            <span
              className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${item.badgeClass}`}
            >
              <Icon className="h-[18px] w-[18px]" strokeWidth={1.9} />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-display text-sm font-semibold tracking-[-0.015em] text-[#111827] sm:text-[15px]">
                {item.name}
              </span>
              <span className={`text-[11px] font-medium ${item.tagColorClass}`}>
                {item.tag}
              </span>
            </span>
          </div>
        );
      })}
    </div>
  );
}

export default function LogoCarousel() {
  return (
    <section
      aria-label="Featured clients and digital platforms"
      className="relative overflow-hidden border-y border-[#E5E7EB] bg-white py-6 lg:py-7"
    >
      <div className="relative overflow-hidden">
        {/* Soft left/right edge fade scrims */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-white to-transparent sm:w-20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-white to-transparent sm:w-20"
        />

        {/* Infinite slow smooth horizontal marquee */}
        <div className="animate-truenet-marquee">
          <LogoTrack />
          <LogoTrack duplicate />
        </div>
      </div>
    </section>
  );
}
