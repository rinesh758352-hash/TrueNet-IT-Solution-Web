'use client';

import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import gsap from 'gsap';
import {
  AppWindow,
  ArrowRight,
  Clapperboard,
  FolderOpen,
  Globe,
  LayoutGrid,
  Megaphone,
  Palette,
  Share2,
} from 'lucide-react';
import {
  DEFAULT_PORTFOLIO_PROJECTS,
  loadStoredPortfolio,
  PORTFOLIO_CATEGORIES,
  type PortfolioCategoryId,
  type WorkProject,
} from '@/lib/our-work-data';
import dynamic from 'next/dynamic';
import { useLanguage } from '@/components/LanguageProvider';
import WorkProjectCard from '@/components/WorkProjectCard';
import PortfolioGalleryCard from '@/components/PortfolioGalleryCard';

const PortfolioVideoModal = dynamic(
  () =>
    import('@/components/PortfolioMediaModals').then(
      (mod) => mod.PortfolioVideoModal
    ),
  { ssr: false }
);
const PortfolioImageModal = dynamic(
  () =>
    import('@/components/PortfolioMediaModals').then(
      (mod) => mod.PortfolioImageModal
    ),
  { ssr: false }
);

const CATEGORY_ICONS: Record<PortfolioCategoryId, React.ComponentType<{ className?: string }>> = {
  all: LayoutGrid,
  'website-development': Globe,
  'reels-video-editing': Clapperboard,
  'social-media-creatives': Share2,
  'branding-graphics': Palette,
  'digital-marketing-ads': Megaphone,
  'software-web-apps': AppWindow,
};

type OurWorkSectionProps = {
  onRequestDemo?: (projectTitle: string) => void;
};

function EmptyCategoryPanel({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  const { t } = useLanguage();
  return (
    <div className="mx-auto max-w-xl rounded-[24px] border border-dashed border-[#CBD5E1] bg-white px-6 py-12 text-center sm:px-10">
      <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#DBEAFE] bg-white text-[#2563EB] shadow-sm">
        <FolderOpen className="h-5 w-5" />
      </div>
      <h3 className="mt-4 font-display text-xl font-bold text-[#111827]">
        {title}
      </h3>
      <p className="mx-auto mt-2 max-w-md text-sm leading-[1.65] text-[#64748B]">
        {description}
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <a
          href="#contact"
          className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full liquid-glass-btn-primary px-5 py-2 text-xs font-medium text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
        >
          {t.ourWork.sampleCta}
          <ArrowRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}

function OurWorkSectionComponent({ onRequestDemo }: OurWorkSectionProps) {
  const { t } = useLanguage();
  const [allProjects, setAllProjects] = useState<WorkProject[]>(
    DEFAULT_PORTFOLIO_PROJECTS
  );
  const [activeCategory, setActiveCategory] =
    useState<PortfolioCategoryId>('all');
  const [activeVideo, setActiveVideo] = useState<WorkProject | null>(null);
  const [activeImage, setActiveImage] = useState<WorkProject | null>(null);

  const cardNodesRef = useRef<Array<HTMLDivElement | null>>([]);
  const canHoverRef = useRef(false);

  // Hydrate saved local edits safely after mount (zero SSR hydration mismatch)
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setAllProjects(loadStoredPortfolio());
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const hoverQuery = window.matchMedia('(hover: hover) and (pointer: fine)');

    const syncCapability = () => {
      canHoverRef.current = hoverQuery.matches && !motionQuery.matches;
    };
    syncCapability();

    hoverQuery.addEventListener('change', syncCapability);
    motionQuery.addEventListener('change', syncCapability);

    const nodes = cardNodesRef.current;
    return () => {
      hoverQuery.removeEventListener('change', syncCapability);
      motionQuery.removeEventListener('change', syncCapability);
      nodes.forEach((node) => {
        if (node) gsap.killTweensOf(node);
      });
    };
  }, []);

  // Only published projects appear on the public portfolio
  const publishedProjects = useMemo(
    () =>
      allProjects
        .filter((project) => project.published)
        .sort((a, b) => a.order - b.order),
    [allProjects]
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<PortfolioCategoryId, number> = {
      all: publishedProjects.length,
      'website-development': 0,
      'reels-video-editing': 0,
      'social-media-creatives': 0,
      'branding-graphics': 0,
      'digital-marketing-ads': 0,
      'software-web-apps': 0,
    };
    publishedProjects.forEach((item) => {
      counts[item.categoryId] += 1;
    });
    return counts;
  }, [publishedProjects]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') return publishedProjects;
    return publishedProjects.filter(
      (project) => project.categoryId === activeCategory
    );
  }, [activeCategory, publishedProjects]);

  // Split items cleanly into layout-appropriate media groups
  const browserProjects = useMemo(
    () =>
      filteredProjects.filter(
        (p) => p.type === 'live' || p.type === 'internal'
      ),
    [filteredProjects]
  );

  const videoProjects = useMemo(
    () => filteredProjects.filter((p) => p.type === 'video'),
    [filteredProjects]
  );

  const imageProjects = useMemo(
    () => filteredProjects.filter((p) => p.type === 'image'),
    [filteredProjects]
  );

  const activeCategoryMeta =
    PORTFOLIO_CATEGORIES.find((cat) => cat.id === activeCategory) ??
    PORTFOLIO_CATEGORIES[0];

  const registerCardRef = useCallback(
    (index: number, node: HTMLDivElement | null) => {
      cardNodesRef.current[index] = node;
    },
    []
  );

  // Subtle neighbor repulsion/parting driven directly via GSAP (zero React re-renders)
  const handleHoverCard = useCallback((activeIndex: number | null) => {
    if (!canHoverRef.current) return;

    const isTablet = window.innerWidth < 1024;
    const nodes = cardNodesRef.current;

    for (let i = 0; i < nodes.length; i++) {
      const node = nodes[i];
      if (!node) continue;

      gsap.killTweensOf(node);

      if (activeIndex === null) {
        gsap.to(node, {
          y: 0,
          scale: 1,
          duration: 0.72,
          ease: 'elastic.out(1, 0.78)',
          clearProps: 'transform',
        });
        continue;
      }

      const dist = i - activeIndex;
      if (dist === 0) {
        gsap.to(node, {
          y: isTablet ? -3 : -5,
          scale: 1,
          duration: 0.45,
          ease: 'power3.out',
        });
      } else if (Math.abs(dist) === 1) {
        const pushY = isTablet ? 6 : 11;
        gsap.to(node, {
          y: dist > 0 ? pushY : -pushY,
          scale: isTablet ? 0.996 : 0.992,
          duration: 0.55,
          ease: 'power3.out',
        });
      } else if (Math.abs(dist) === 2) {
        const pushY = isTablet ? 2.5 : 5;
        gsap.to(node, {
          y: dist > 0 ? pushY : -pushY,
          scale: 0.998,
          duration: 0.6,
          ease: 'power3.out',
        });
      } else {
        gsap.to(node, {
          y: 0,
          scale: 1,
          duration: 0.5,
          ease: 'power3.out',
        });
      }
    }
  }, []);

  const handleOpenMedia = useCallback((project: WorkProject) => {
    if (project.type === 'video') {
      setActiveVideo(project);
    } else {
      setActiveImage(project);
    }
  }, []);

  return (
    <section
      id="our-work"
      aria-labelledby="our-work-heading"
      className="border-t border-[#E5E7EB] bg-[#F5F7FA] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        {/* Centered Editorial Section Header */}
        <motion.div
          initial={{ y: 14 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="mb-3 font-mono text-xs tabular-nums text-[#2563EB]">
            {t.ourWork.eyebrowPrefix} · {publishedProjects.length}{' '}
            {t.ourWork.publishedSuffix}
          </p>

          <h2
            id="our-work-heading"
            className="font-display text-[clamp(2.25rem,4.6vw,3.65rem)] font-bold leading-[1.04] tracking-[-0.036em] text-[#111827]"
          >
            {t.ourWork.headingMain}
            <span className="mt-2.5 block text-[clamp(1.25rem,2.4vw,1.95rem)] font-medium leading-[1.2] tracking-[-0.025em] text-[#475569]">
              {t.ourWork.headingSub}
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-[1.7] text-[#475569] sm:text-base">
            {t.ourWork.subtitle}
          </p>
        </motion.div>

        {/* Responsive Aesthetic Category Filter Navigation */}
        <div className="mt-9 flex flex-col items-center gap-4 lg:mt-11">
          <div className="relative w-full max-w-full md:flex md:justify-center">
            {/* Subtle edge fades on mobile horizontal scroll strip */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-20 w-5 bg-gradient-to-r from-white to-transparent md:hidden"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-20 w-5 bg-gradient-to-l from-white to-transparent md:hidden"
            />

            <div
              role="tablist"
              aria-label="Filter portfolio by category"
              className="flex w-full snap-x snap-mandatory items-center justify-start gap-1 overflow-x-auto rounded-2xl border border-[#E2E8F0]/90 bg-[#F8FAFC]/90 p-1.5 shadow-[0_8px_28px_-20px_rgba(15,23,42,0.18),inset_0_1px_0_rgba(255,255,255,0.9)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:w-fit md:max-w-full md:flex-wrap md:justify-center md:overflow-visible lg:rounded-full lg:px-2 lg:py-1.5"
            >
              {PORTFOLIO_CATEGORIES.map((category) => {
                const isSelected = activeCategory === category.id;
                const count = categoryCounts[category.id];
                const Icon = CATEGORY_ICONS[category.id];
                const isEmpty = count === 0;
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    title={category.label}
                    onClick={(event) => {
                      cardNodesRef.current = [];
                      setActiveCategory(category.id);
                      if (window.innerWidth < 768) {
                        event.currentTarget.scrollIntoView({
                          behavior: 'smooth',
                          inline: 'center',
                          block: 'nearest',
                        });
                      }
                    }}
                    className={`group/tab relative inline-flex min-h-[38px] shrink-0 snap-center items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-1 lg:rounded-full lg:px-3.5 ${
                      isSelected
                        ? 'text-white'
                        : isEmpty
                          ? 'text-[#475569] hover:bg-white/75 hover:text-[#0F172A]'
                          : 'text-[#475569] hover:bg-white/90 hover:text-[#0F172A]'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="our-work-category-pill"
                        transition={{
                          type: 'spring',
                          stiffness: 420,
                          damping: 36,
                        }}
                        className="absolute inset-0 rounded-xl liquid-glass-pill-active lg:rounded-full"
                      />
                    )}
                    <Icon
                      className={`relative z-10 h-3.5 w-3.5 shrink-0 transition-colors ${
                        isSelected
                          ? 'text-white'
                          : isEmpty
                            ? 'text-[#64748B] group-hover/tab:text-[#2563EB]'
                            : 'text-[#64748B] group-hover/tab:text-[#2563EB]'
                      }`}
                    />
                    <span className="relative z-10 tracking-[-0.01em]">
                      {category.shortLabel}
                    </span>
                    <span
                      className={`relative z-10 inline-flex min-w-[20px] items-center justify-center rounded-full px-1.5 py-0.5 font-mono text-[10px] leading-none tabular-nums transition-colors ${
                        isSelected
                          ? 'bg-white/22 text-white'
                          : isEmpty
                            ? 'bg-[#E2E8F0] text-[#475569]'
                            : 'bg-white text-[#475569] shadow-[0_1px_2px_rgba(15,23,42,0.06)] ring-1 ring-[#E2E8F0]/80'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Dynamic Category Content with Smooth Transitions */}
        <div className="mt-10 lg:mt-12">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-16"
            >
              {filteredProjects.length === 0 ? (
                <EmptyCategoryPanel
                  title={activeCategoryMeta.emptyTitle}
                  description={activeCategoryMeta.emptyDescription}
                />
              ) : (
                <>
                  {/* Website Development & Software Browser-Style Cards (EXACT existing floating 3D stack) */}
                  {browserProjects.length > 0 && (
                    <div
                      className="mx-auto max-w-3xl space-y-10 sm:space-y-12 lg:space-y-14"
                      onPointerLeave={() => handleHoverCard(null)}
                    >
                      {browserProjects.map((project, index) => (
                        <WorkProjectCard
                          key={project.id}
                          project={project}
                          index={index}
                          onRequestDemo={onRequestDemo}
                          registerCardRef={registerCardRef}
                          onHoverCard={handleHoverCard}
                        />
                      ))}
                    </div>
                  )}

                  {/* Reels & Video Editing — Dedicated 9:16 Vertical Grid */}
                  {videoProjects.length > 0 && (
                    <div>
                      {activeCategory === 'all' && (
                        <div className="mx-auto mb-8 max-w-xl text-center">
                          <p className="font-mono text-xs text-[#2563EB]">
                            {t.ourWork.videoHeadingEyebrow}
                          </p>
                          <h3 className="mt-1 font-display text-2xl font-bold tracking-[-0.025em] text-[#111827]">
                            {t.ourWork.videoHeading}
                          </h3>
                        </div>
                      )}
                      <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3">
                        {videoProjects.map((project, index) => (
                          <PortfolioGalleryCard
                            key={project.id}
                            project={project}
                            index={index}
                            variant="video"
                            onOpen={handleOpenMedia}
                          />
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Social Media Creatives / Branding & Graphics / Digital Marketing & Ads Gallery */}
                  {imageProjects.length > 0 && (
                    <div>
                      {activeCategory === 'all' && (
                        <div className="mx-auto mb-8 max-w-xl text-center">
                          <p className="font-mono text-xs text-[#2563EB]">
                            {t.ourWork.imageHeadingEyebrow}
                          </p>
                          <h3 className="mt-1 font-display text-2xl font-bold tracking-[-0.025em] text-[#111827]">
                            {t.ourWork.imageHeading}
                          </h3>
                        </div>
                      )}
                      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {imageProjects.map((project, index) => (
                          <PortfolioGalleryCard
                            key={project.id}
                            project={project}
                            index={index}
                            variant="image"
                            onOpen={handleOpenMedia}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Video & Image Lightbox Modals (loaded lazily on demand) */}
      {activeVideo && (
        <PortfolioVideoModal
          project={activeVideo}
          onClose={() => setActiveVideo(null)}
        />
      )}
      {activeImage && (
        <PortfolioImageModal
          project={activeImage}
          onClose={() => setActiveImage(null)}
        />
      )}
    </section>
  );
}

export default memo(OurWorkSectionComponent);
