import Image from 'next/image';

type CarouselLogoItem = {
  id: string;
  name: string;
  tag: string;
  image?: string;
  badgeClass: string;
  tagColorClass: string;
};

const CAROUSEL_ITEMS: CarouselLogoItem[] = [
  {
    id: 'ok-bakery',
    name: 'OK Bakery',
    tag: 'E-Commerce Client',
    image: '/images/previews/ok-bakery-full.jpg',
    badgeClass: 'border-rose-200 bg-rose-50 text-rose-600',
    tagColorClass: 'text-rose-600',
  },
  {
    id: 'goyal-motors',
    name: 'Goyal Motors',
    tag: 'Automotive Client',
    image: '/images/previews/goyal-motors-full.jpg',
    badgeClass: 'border-indigo-200 bg-indigo-50 text-indigo-600',
    tagColorClass: 'text-indigo-600',
  },
  {
    id: 'gogobee-travels',
    name: 'GoGoBee Travels',
    tag: 'Travel Client',
    image: '/images/previews/gogobee-travels-full.jpg',
    badgeClass: 'border-amber-200 bg-amber-50 text-amber-700',
    tagColorClass: 'text-amber-700',
  },
  {
    id: 'vision-consultancy',
    name: 'Vision Consultancy',
    tag: 'Consulting Client',
    image: '/images/previews/vision-consultancy-full.jpg',
    badgeClass: 'border-blue-200 bg-blue-50 text-blue-600',
    tagColorClass: 'text-blue-600',
  },
  {
    id: 'aadi-shakti',
    name: 'Aadi Shakti Travels',
    tag: 'Tour & Travel',
    image: '/images/previews/aadi-shakti-tour-travels-full.jpg',
    badgeClass: 'border-emerald-200 bg-emerald-50 text-emerald-600',
    tagColorClass: 'text-emerald-600',
  },
  {
    id: 'narayana-tours',
    name: 'Narayana Tours',
    tag: 'Travel & Mobility',
    image: '/images/previews/narayana-tours-travels-full.jpg',
    badgeClass: 'border-purple-200 bg-purple-50 text-purple-600',
    tagColorClass: 'text-purple-600',
  },
  {
    id: 'mandal-computer',
    name: 'Mandal Computer',
    tag: 'Electronics & Repairs',
    image: '/images/previews/mandal-computer-electronics-full.jpg',
    badgeClass: 'border-sky-200 bg-sky-50 text-sky-600',
    tagColorClass: 'text-sky-600',
  },
  {
    id: 'shri-ganesh-art',
    name: 'Shri Ganesh Art Gallery',
    tag: 'Retail & Art',
    image: '/images/previews/shri-ganesh-art-gallery-full.jpg',
    badgeClass: 'border-amber-200 bg-amber-50 text-amber-600',
    tagColorClass: 'text-amber-600',
  },
  {
    id: 'vikkionway',
    name: 'Vikkionway',
    tag: 'Digital Platform',
    image: '/images/previews/vikkionway-full.jpg',
    badgeClass: 'border-indigo-200 bg-indigo-50 text-indigo-600',
    tagColorClass: 'text-indigo-600',
  },
];

function LogoTrack({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <div
      aria-hidden={duplicate || undefined}
      className="flex shrink-0 items-center gap-6 pr-6 sm:gap-8 sm:pr-8"
    >
      {CAROUSEL_ITEMS.map((item) => {
        return (
          <div
            key={`${duplicate ? 'dup' : 'main'}-${item.id}`}
            className="flex items-center gap-3 whitespace-nowrap shrink-0 select-none rounded-2xl border border-[#E5E7EB] bg-white px-4 py-2.5 shadow-sm transition-all hover:border-[#2563EB]/40 hover:shadow-md"
          >
            {item.image ? (
              <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-xl border border-[#E5E7EB] bg-slate-50">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover object-top"
                  referrerPolicy="no-referrer"
                />
              </div>
            ) : null}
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

