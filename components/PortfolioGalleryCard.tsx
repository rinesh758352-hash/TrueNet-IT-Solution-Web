'use client';

import { memo, useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ArrowUpRight, Eye, Play, Film } from 'lucide-react';
import {
  isSafeHttpOrRelativeUrl,
  type WorkProject,
} from '@/lib/our-work-data';
import { useLanguage } from '@/components/LanguageProvider';

type PortfolioGalleryCardProps = {
  project: WorkProject;
  index: number;
  variant: 'video' | 'image';
  onOpen: (project: WorkProject) => void;
};

const FLOAT_DURATIONS = [6.3, 7.0, 6.6, 7.4, 6.8, 7.2];
const FLOAT_DELAYS = [0, -1.6, -2.9, -0.8, -2.3, -3.6];

function PortfolioGalleryCardComponent({
  project,
  index,
  variant,
  onOpen,
}: PortfolioGalleryCardProps) {
  const { t } = useLanguage();
  const cardRef = useRef<HTMLElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const surfaceRef = useRef<HTMLButtonElement>(null);
  const surfaceRectRef = useRef<DOMRect | null>(null);
  const canHoverRef = useRef(false);
  const quickRef = useRef<{
    rotX: gsap.QuickToFunc;
    rotY: gsap.QuickToFunc;
    z: gsap.QuickToFunc;
    scale: gsap.QuickToFunc;
  } | null>(null);

  const [inViewport, setInViewport] = useState(index < 3);

  const resetCard = useCallback(() => {
    const tiltNode = tiltRef.current;
    const surfaceNode = surfaceRef.current;
    surfaceRectRef.current = null;

    if (surfaceNode) {
      surfaceNode.dataset.hovered = 'false';
      surfaceNode.style.setProperty('--glow-opacity', '0');
      surfaceNode.style.setProperty('--parallax-x', '0');
      surfaceNode.style.setProperty('--parallax-y', '0');
    }

    if (tiltNode) {
      tiltNode.dataset.tilting = 'false';
    }

    if (quickRef.current) {
      quickRef.current.rotX(0);
      quickRef.current.rotY(0);
      quickRef.current.z(0);
      quickRef.current.scale(1);
    }
  }, []);

  useEffect(() => {
    const tiltNode = tiltRef.current;
    if (!tiltNode) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const hoverQuery = window.matchMedia('(hover: hover) and (pointer: fine)');

    const sync = () => {
      canHoverRef.current = hoverQuery.matches && !motionQuery.matches;
      if (!canHoverRef.current) {
        resetCard();
      }
    };
    const clearCachedRect = () => {
      surfaceRectRef.current = null;
    };
    sync();

    quickRef.current = {
      rotX: gsap.quickTo(tiltNode, 'rotationX', {
        duration: 0.4,
        ease: 'power3.out',
      }),
      rotY: gsap.quickTo(tiltNode, 'rotationY', {
        duration: 0.4,
        ease: 'power3.out',
      }),
      z: gsap.quickTo(tiltNode, 'z', {
        duration: 0.44,
        ease: 'power3.out',
      }),
      scale: gsap.quickTo(tiltNode, 'scale', {
        duration: 0.44,
        ease: 'power3.out',
      }),
    };

    hoverQuery.addEventListener('change', sync);
    motionQuery.addEventListener('change', sync);
    window.addEventListener('scroll', clearCachedRect, { passive: true });
    window.addEventListener('resize', clearCachedRect, { passive: true });

    return () => {
      hoverQuery.removeEventListener('change', sync);
      motionQuery.removeEventListener('change', sync);
      window.removeEventListener('scroll', clearCachedRect);
      window.removeEventListener('resize', clearCachedRect);
      gsap.killTweensOf(tiltNode);
      quickRef.current = null;
    };
  }, [resetCard]);

  useEffect(() => {
    const node = cardRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => setInViewport(Boolean(entries[0]?.isIntersecting)),
      { rootMargin: '120px 0px', threshold: 0.01 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const updatePointerEffect = useCallback((clientX: number, clientY: number) => {
    const rectNode = surfaceRef.current ?? tiltRef.current;
    if (!rectNode || !quickRef.current) return;
    const rect = surfaceRectRef.current ?? rectNode.getBoundingClientRect();
    surfaceRectRef.current = rect;
    if (rect.width <= 0 || rect.height <= 0) return;

    const px = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    const py = Math.min(1, Math.max(0, (clientY - rect.top) / rect.height));
    const nx = px * 2 - 1;
    const ny = py * 2 - 1;
    const maxTilt = window.innerWidth < 1024 ? 3.5 : 6.2;

    quickRef.current.rotY(nx * maxTilt);
    quickRef.current.rotX(-ny * maxTilt);

    if (surfaceRef.current) {
      surfaceRef.current.style.setProperty('--glow-x', `${(px * 100).toFixed(1)}%`);
      surfaceRef.current.style.setProperty('--glow-y', `${(py * 100).toFixed(1)}%`);
      surfaceRef.current.style.setProperty('--parallax-x', (nx * 3.5).toFixed(2));
      surfaceRef.current.style.setProperty('--parallax-y', (ny * 3).toFixed(2));
    }
  }, []);

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!canHoverRef.current) return;
    const tiltNode = tiltRef.current;
    if (tiltNode) {
      tiltNode.dataset.tilting = 'true';
    }
    const surfaceNode = surfaceRef.current;
    if (surfaceNode) {
      surfaceRectRef.current = surfaceNode.getBoundingClientRect();
      surfaceNode.dataset.hovered = 'true';
      surfaceNode.style.setProperty('--glow-opacity', '1');
    }
    if (quickRef.current) {
      const isTablet = window.innerWidth < 1024;
      quickRef.current.z(isTablet ? 14 : 26);
      quickRef.current.scale(isTablet ? 1.012 : 1.024);
    }
    updatePointerEffect(e.clientX, e.clientY);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!canHoverRef.current) return;
    updatePointerEffect(e.clientX, e.clientY);
  };

  const handlePointerLeave = () => {
    resetCard();
  };

  const hasSafeThumb = isSafeHttpOrRelativeUrl(project.thumbnailUrl);
  const floatStyle = {
    '--float-duration': `${FLOAT_DURATIONS[index % FLOAT_DURATIONS.length]}s`,
    '--float-delay': `${FLOAT_DELAYS[index % FLOAT_DELAYS.length]}s`,
  } as React.CSSProperties;

  return (
    <motion.article
      ref={cardRef}
      layout
      initial={{ y: 18, scale: 0.985 }}
      whileInView={{ y: 0, scale: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{
        duration: 0.5,
        delay: Math.min(index * 0.05, 0.2),
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group truenet-work-perspective"
    >
      <div
        data-float-paused={inViewport ? 'false' : 'true'}
        style={floatStyle}
        className="truenet-card-float-layer"
      >
        <div
          ref={tiltRef}
          onPointerEnter={handlePointerEnter}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className="truenet-card-tilt-layer"
        >
          <button
            ref={surfaceRef}
            data-hovered="false"
            type="button"
            onClick={() => onOpen(project)}
            className="truenet-card-panel-glow relative block w-full overflow-hidden rounded-[22px] border border-[#E5E7EB] bg-white text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-4"
          >
            {/* Thumbnail Area */}
            <div
              className={`relative w-full overflow-hidden bg-[#F5F7FA] ${
                variant === 'video' ? 'aspect-[9/16]' : 'aspect-[4/3]'
              }`}
            >
              {hasSafeThumb && project.thumbnailUrl ? (
                project.thumbnailUrl.startsWith('data:') ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={project.thumbnailUrl}
                    alt={project.imageAlt || project.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                  />
                ) : (
                  <Image
                    src={project.thumbnailUrl}
                    alt={project.imageAlt || project.title}
                    fill
                    loading="lazy"
                    sizes={
                      variant === 'video'
                        ? '(max-width: 768px) 50vw, 33vw'
                        : '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw'
                    }
                    referrerPolicy="no-referrer"
                    unoptimized={project.thumbnailUrl.startsWith('http')}
                    className={`object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      project.id === 'branding-the-dessert-boxx'
                        ? 'scale-[1.18] object-[18%_76%] group-hover:scale-[1.23]'
                        : `${project.imagePosition ?? 'object-center'} group-hover:scale-[1.045]`
                    }`}
                  />
                )
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F5F7FA] to-[#DBEAFE]/45 p-6 text-center">
                  <Film className="h-7 w-7 text-[#2563EB]" />
                  <p className="mt-2 text-xs font-medium text-[#64748B]">
                    {project.title}
                  </p>
                </div>
              )}

              {/* Play overlay for vertical 9:16 Reels */}
              {variant === 'video' && (
                <div className="absolute inset-0 flex items-center justify-center bg-[#111827]/15 transition-colors duration-300 group-hover:bg-[#111827]/28">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/95 text-[#2563EB] shadow-[0_12px_30px_-8px_rgba(17,24,39,0.45)] transition-transform duration-300 group-hover:scale-110 sm:h-14 sm:w-14">
                    <Play className="h-5 w-5 translate-x-0.5 fill-current" />
                  </span>
                </div>
              )}

              {/* Top-left subtle number badge */}
              <span className="absolute top-3 left-3 rounded-md bg-white/92 px-2 py-0.5 font-mono text-[10px] font-medium tabular-nums text-[#111827] shadow-sm">
                {project.number}
              </span>

              {/* Duration badge for reels when available */}
              {variant === 'video' && project.duration && (
                <span className="absolute right-3 bottom-3 rounded-md bg-[#111827]/85 px-2 py-0.5 font-mono text-[10px] font-medium text-white">
                  {project.duration}
                </span>
              )}

              {/* Optional campaign platform badge for real ads */}
              {variant === 'image' && project.campaignPlatform && (
                <span className="absolute top-3 right-3 rounded-md bg-[#111827]/85 px-2 py-0.5 font-mono text-[10px] font-medium text-white">
                  {project.campaignPlatform}
                </span>
              )}
            </div>

            {/* Card Copy Footer */}
            <div className="p-4 sm:p-5">
              <p className="text-[10px] font-semibold tracking-[0.12em] text-[#2563EB] uppercase">
                {project.category}
              </p>

              <div className="mt-1 flex items-start justify-between gap-2">
                <h3 className="font-display text-base font-bold tracking-[-0.02em] text-[#111827] transition-colors group-hover:text-[#2563EB] sm:text-lg">
                  {project.title}
                </h3>
                <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-[#64748B] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#2563EB]" aria-hidden="true" />
              </div>

              {project.description && (
                <p className="mt-1.5 line-clamp-2 text-xs leading-[1.6] text-[#64748B] sm:text-[13px]">
                  {project.description}
                </p>
              )}

              <span className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#111827] transition-colors group-hover:text-[#2563EB]">
                {variant === 'video' ? (
                  <>
                    <Play className="h-3 w-3" />
                    {t.ourWork.watchReel}
                  </>
                ) : (
                  <>
                    <Eye className="h-3.5 w-3.5" />
                    {t.ourWork.viewCreative}
                  </>
                )}
              </span>
            </div>

            {/* Cursor-tracked electric-blue ambient bloom, sheen & rim spotlight */}
            <div
              aria-hidden="true"
              className="truenet-card-glow pointer-events-none absolute inset-0 z-20"
            />
            <div
              aria-hidden="true"
              className="truenet-card-glow-sheen pointer-events-none absolute inset-0 z-20"
            />
            <div
              aria-hidden="true"
              className="truenet-card-glow-border pointer-events-none absolute inset-0 z-30"
            />
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export default memo(PortfolioGalleryCardComponent);
