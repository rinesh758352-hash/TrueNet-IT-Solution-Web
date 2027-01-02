import Image from 'next/image';
import { ClientsEyebrowText } from '@/components/LocalizedText';

type ClientLogoItem = {
  id: string;
  name: string;
  category: string;
  image: string;
  width: number;
  height: number;
  frameClassName: string;
  imgClassName: string;
  accentDotClass: string;
};

const CLIENT_LOGOS: ClientLogoItem[] = [
  {
    id: 'ok-bakery',
    name: 'OK Bakery',
    category: 'Bakery & E-Commerce',
    image: '/images/client-logos/ok-bakery.png',
    width: 346,
    height: 400,
    frameClassName: 'h-12 w-12 bg-[#FAF7F2] ring-1 ring-[#E8DFD3]',
    imgClassName: 'h-10 w-10 object-contain',
    accentDotClass: 'bg-amber-600',
  },
  {
    id: 'gogobee-travels',
    name: 'GoGoBee Travels',
    category: 'Car Rental & Mobility',
    image: '/images/client-logos/gogobee-travels.png',
    width: 480,
    height: 377,
    frameClassName: 'h-12 w-14 bg-[#FFFDF5] ring-1 ring-[#F4E7B6]',
    imgClassName: 'h-9 w-auto object-contain mix-blend-multiply',
    accentDotClass: 'bg-amber-500',
  },
  {
    id: 'vision-consultancy',
    name: 'Vision Consultancy',
    category: 'Business Advisory',
    image: '/images/client-logos/vision-consultancy.png',
    width: 640,
    height: 132,
    frameClassName: 'h-12 w-28 bg-[#F4F8FF] ring-1 ring-[#DCE8FF] px-2',
    imgClassName: 'h-6 w-auto object-contain',
    accentDotClass: 'bg-[#2563EB]',
  },
  {
    id: 'narayana-tours-travels',
    name: 'Narayana Tours & Travels',
    category: 'Tours & Pilgrimage',
    image: '/images/client-logos/narayana-tours-travels.png',
    width: 420,
    height: 363,
    frameClassName: 'h-12 w-13 bg-[#F6F9FF] ring-1 ring-[#DBE7FA]',
    imgClassName: 'h-10 w-auto object-contain',
    accentDotClass: 'bg-sky-600',
  },
  {
    id: 'vikkionway',
    name: 'VikkionWay',
    category: 'Cab & Travel Network',
    image: '/images/client-logos/vikkionway.png',
    width: 400,
    height: 400,
    frameClassName: 'h-12 w-12 bg-[#111827]/5 ring-1 ring-[#E5E7EB]',
    imgClassName: 'h-10 w-10 object-contain',
    accentDotClass: 'bg-yellow-500',
  },
];

// Repeat logos inside each half-track so ultra-wide screens never show a gap
const TRACK_ITEMS: ClientLogoItem[] = [...CLIENT_LOGOS, ...CLIENT_LOGOS];

function LogoTrack({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <div
      aria-hidden={duplicate || undefined}
      className="flex shrink-0 items-center gap-5 pr-5 sm:gap-6 sm:pr-6"
    >
      {TRACK_ITEMS.map((item, idx) => (
        <div
          key={`${duplicate ? 'dup' : 'main'}-${item.id}-${idx}`}
          className="group relative flex shrink-0 items-center gap-3.5 rounded-2xl border border-[#E5E7EB]/90 bg-white/95 px-4 py-3 shadow-[0_8px_28px_-18px_rgba(17,24,39,0.18)] backdrop-blur-sm transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#2563EB]/35 hover:shadow-[0_18px_38px_-18px_rgba(37,99,235,0.24)] select-none"
        >
          {/* Subtle top specular highlight */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-[#2563EB]/0 to-transparent transition-all duration-300 group-hover:via-[#2563EB]/45"
          />

          {/* Framed Logo */}
          <div
            className={`relative flex shrink-0 items-center justify-center rounded-xl transition-transform duration-300 ease-out group-hover:scale-[1.04] ${item.frameClassName}`}
          >
            <Image
              src={item.image}
              alt={duplicate ? '' : item.name}
              width={item.width}
              height={item.height}
              sizes="112px"
              loading={duplicate ? 'lazy' : 'eager'}
              decoding="async"
              className={item.imgClassName}
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Client Name & Category */}
          <div className="flex flex-col pr-1 leading-tight">
            <span className="font-display text-[13.5px] font-semibold tracking-[-0.02em] text-[#111827] whitespace-nowrap sm:text-[14.5px]">
              {item.name}
            </span>
            <span className="mt-1 flex items-center gap-1.5 text-[11px] font-medium text-[#64748B] whitespace-nowrap transition-colors duration-300 group-hover:text-[#2563EB]">
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 rounded-full opacity-75 ${item.accentDotClass}`}
              />
              {item.category}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function LogoCarousel() {
  return (
    <section
      id="clients"
      aria-label="Our Clients"
      className="relative overflow-hidden border-y border-[#E5E7EB]/85 bg-gradient-to-b from-[#F8FAFF] via-white to-[#F8FAFC] py-8 lg:py-10"
    >
      {/* Subtle ambient electric-blue glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-40 w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.06)_0%,transparent_70%)]"
      />

      {/* Minimal Swiss-editorial eyebrow */}
      <div className="relative mx-auto mb-6 flex max-w-7xl items-center justify-center gap-4 px-6">
        <span
          aria-hidden="true"
          className="h-px w-10 bg-gradient-to-r from-transparent to-[#CBD5E1] sm:w-16"
        />
        <p className="font-mono text-[11px] font-medium tracking-[0.18em] text-[#64748B] uppercase">
          <ClientsEyebrowText />
        </p>
        <span
          aria-hidden="true"
          className="h-px w-10 bg-gradient-to-l from-transparent to-[#CBD5E1] sm:w-16"
        />
      </div>

      {/* Marquee Track */}
      <div className="relative overflow-hidden py-1.5">
        {/* Soft left/right edge fade scrims */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-14 bg-gradient-to-r from-[#FAFCFF] via-[#FAFCFF]/85 to-transparent sm:w-28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-14 bg-gradient-to-l from-[#FAFCFF] via-[#FAFCFF]/85 to-transparent sm:w-28"
        />

        {/* Infinite slow smooth horizontal marquee (pauses on hover) */}
        <div className="animate-truenet-marquee">
          <LogoTrack />
          <LogoTrack duplicate />
        </div>
      </div>
    </section>
  );
}

