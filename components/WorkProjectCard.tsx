'use client';

import { memo, useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import gsap from 'gsap';
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  ArrowUpRight,
  ExternalLink,
  Globe,
  Layers,
  Lock,
  MousePointerClick,
  RefreshCw,
} from 'lucide-react';
import {
  isSafeHttpOrRelativeUrl,
  type WorkProject,
} from '@/lib/our-work-data';
import dynamic from 'next/dynamic';
import { useLanguage } from '@/components/LanguageProvider';

const RepairHubsPreview = dynamic(
  () => import('@/components/RepairHubsPreview'),
  { ssr: true }
);
const OkBakeryLivePreview = dynamic(
  () => import('@/components/OkBakeryLivePreview'),
  { ssr: false }
);

type WorkProjectCardProps = {
  project: WorkProject;
  index: number;
  onRequestDemo?: (projectTitle: string) => void;
  registerCardRef?: (index: number, node: HTMLDivElement | null) => void;
  onHoverCard?: (index: number | null) => void;
};

type PreviewState = 'idle' | 'loading' | 'loaded' | 'blocked-http' | 'timeout';

// Staggered organic float durations & offsets so cards move gently out of phase
const FLOAT_DURATIONS = [6.4, 7.1, 6.8, 7.5, 6.6, 7.3, 6.9, 7.4, 6.5, 7.2];
const FLOAT_DELAYS = [0, -1.8, -3.1, -0.9, -2.6, -4.0, -1.3, -2.9, -0.4, -3.5];

function PreviewPoster({
  project,
  mode,
  onRetry,
}: {
  project: WorkProject;
  mode: 'ready' | 'blocked-http' | 'timeout';
  onRetry?: () => void;
}) {
  const { t } = useLanguage();
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#F5F7FA] via-white to-[#DBEAFE]/35 p-4 sm:p-6">
      {/* Minimal wireframe silhouette suggesting real layout without fake screenshots */}
      <div aria-hidden="true" className="pointer-events-none space-y-2.5 opacity-60">
        <div className="flex items-center justify-between">
          <span className="h-2.5 w-20 rounded-full bg-[#E5E7EB]" />
          <div className="flex gap-2">
            <span className="h-2 w-10 rounded-full bg-[#E5E7EB]" />
            <span className="h-2 w-10 rounded-full bg-[#E5E7EB]" />
            <span className="h-2 w-12 rounded-full bg-[#DBEAFE]" />
          </div>
        </div>
        <div className="grid grid-cols-12 gap-3 pt-2">
          <div className="col-span-7 space-y-2">
            <span className="block h-3 w-4/5 rounded-full bg-[#E5E7EB]" />
            <span className="block h-2.5 w-3/5 rounded-full bg-[#F1F5F9]" />
          </div>
          <div className="col-span-5 h-10 rounded-lg bg-[#DBEAFE]/55 sm:h-14" />
        </div>
      </div>

      {/* Center crisp identity card (instant visual display, zero spinners) */}
      <div className="relative z-10 flex flex-col items-center text-center">
        <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#DBEAFE] bg-white text-[#2563EB] shadow-sm sm:h-11 sm:w-11">
          <Globe className="h-5 w-5" strokeWidth={1.75} />
        </div>
        <p className="mt-2.5 font-display text-base font-bold text-[#111827] sm:text-lg">
          {project.title}
        </p>
        <p className="mt-0.5 font-mono text-[11px] text-[#64748B]">
          {project.domain}
        </p>

        {mode === 'blocked-http' && (
          <>
            <p className="mt-2 max-w-sm text-xs leading-[1.55] text-[#64748B]">
              Browser HTTPS security restricts embedding HTTP websites. Open
              directly in a new tab to explore the live site.
            </p>
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex min-h-[38px] items-center gap-1.5 rounded-full liquid-glass-btn-primary px-4 py-2 text-xs font-medium text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 sm:px-5"
            >
              {t.ourWork.viewLive}
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </>
        )}

        {mode === 'timeout' && (
          <>
            <p className="mt-2 max-w-sm text-xs leading-[1.55] text-[#64748B]">
              This website restricts embedded previewing or took too long to
              respond. Open it directly in a new tab or retry.
            </p>
            <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full liquid-glass-btn-primary px-4 py-2 text-xs font-medium text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 sm:px-5"
              >
                {t.ourWork.viewLive}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              {onRetry && (
                <button
                  type="button"
                  onClick={onRetry}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full liquid-glass-btn-secondary px-4 py-2 text-xs font-medium text-[#111827] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                >
                  <RefreshCw className="h-3 w-3" />
                  Retry
                </button>
              )}
            </div>
          </>
        )}

        {mode === 'ready' && (
          <p className="mt-2 text-xs font-medium text-[#64748B]">
            Connecting live preview of {project.domain}
          </p>
        )}
      </div>

      {/* Bottom wireframe footer accent */}
      <div aria-hidden="true" className="pointer-events-none grid grid-cols-3 gap-2.5 opacity-45">
        <span className="h-6 rounded-md bg-[#E5E7EB]/70" />
        <span className="h-6 rounded-md bg-[#DBEAFE]/50" />
        <span className="h-6 rounded-md bg-[#E5E7EB]/70" />
      </div>
    </div>
  );
}

function WorkProjectCardComponent({
  project,
  index,
  onRequestDemo,
  registerCardRef,
  onHoverCard,
}: WorkProjectCardProps) {
  const { t } = useLanguage();
  const cardRef = useRef<HTMLElement>(null);
  const tiltLayerRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const floatLayerRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLDivElement>(null);
  const panelRectRef = useRef<DOMRect | null>(null);
  const canHoverRef = useRef(false);
  const quickTiltRef = useRef<{
    rotX: gsap.QuickToFunc;
    rotY: gsap.QuickToFunc;
    z: gsap.QuickToFunc;
    scale: gsap.QuickToFunc;
  } | null>(null);

  const [inViewNear, setInViewNear] = useState(index < 1);
  const [inViewportActive, setInViewportActive] = useState(index < 2);
  const [iframeKey, setIframeKey] = useState(0);
  const [previewState, setPreviewState] = useState<PreviewState>('idle');
  const previewStateRef = useRef<PreviewState>('idle');
  const [isInteractive, setIsInteractive] = useState(false);

  useEffect(() => {
    previewStateRef.current = previewState;
  }, [previewState]);

  const isInternal = project.type === 'internal' || !project.url;
  const isOkBakeryLive = project.id === 'ok-bakery';
  const hasStaticPreview =
    !isInternal &&
    Boolean(project.previewImage && isSafeHttpOrRelativeUrl(project.previewImage));
  const canTryLiveEmbed =
    !isInternal && (project.allowLiveEmbed !== false || isOkBakeryLive);
  const [liveEmbedActive, setLiveEmbedActive] = useState(false);
  const scrollPaneRef = useRef<HTMLDivElement>(null);
  const [atBottom, setAtBottom] = useState(false);

  const handleSnapshotScroll = useCallback(() => {
    const el = scrollPaneRef.current;
    if (!el) return;
    const remaining = el.scrollHeight - el.scrollTop - el.clientHeight;
    setAtBottom(remaining <= 24);
  }, []);

  const handleStepScroll = useCallback(() => {
    const el = scrollPaneRef.current;
    if (!el) return;
    const remaining = el.scrollHeight - el.scrollTop - el.clientHeight;
    if (remaining <= 24) {
      el.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      el.scrollBy({
        top: Math.max(Math.round(el.clientHeight * 0.85), 240),
        behavior: 'smooth',
      });
    }
  }, []);

  const setRepulsionNode = useCallback(
    (node: HTMLDivElement | null) => {
      measureRef.current = node;
      registerCardRef?.(index, node);
    },
    [index, registerCardRef]
  );

  const resetGlowAndTilt = useCallback(() => {
    const tiltNode = tiltLayerRef.current;
    const panelNode = panelRef.current;
    panelRectRef.current = null;

    if (panelNode) {
      panelNode.dataset.hovered = 'false';
      panelNode.style.setProperty('--glow-opacity', '0');
      panelNode.style.setProperty('--parallax-x', '0');
      panelNode.style.setProperty('--parallax-y', '0');
      panelNode.style.setProperty('--depth-z', '0');
    }

    if (tiltNode) {
      tiltNode.dataset.tilting = 'false';
    }

    if (quickTiltRef.current) {
      quickTiltRef.current.rotX(0);
      quickTiltRef.current.rotY(0);
      quickTiltRef.current.z(0);
      quickTiltRef.current.scale(1);
    }
  }, []);

  // Set up GSAP damped quickTo interpolators for silky 60fps 3D cursor tilt (desktop/tablet fine pointer)
  useEffect(() => {
    const tiltNode = tiltLayerRef.current;
    if (!tiltNode) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const hoverQuery = window.matchMedia('(hover: hover) and (pointer: fine)');

    const updateCapability = () => {
      canHoverRef.current = hoverQuery.matches && !motionQuery.matches;
      if (!canHoverRef.current) {
        resetGlowAndTilt();
      }
    };
    const clearCachedRect = () => {
      panelRectRef.current = null;
    };
    updateCapability();

    quickTiltRef.current = {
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

    hoverQuery.addEventListener('change', updateCapability);
    motionQuery.addEventListener('change', updateCapability);
    window.addEventListener('scroll', clearCachedRect, { passive: true });
    window.addEventListener('resize', clearCachedRect, { passive: true });

    return () => {
      hoverQuery.removeEventListener('change', updateCapability);
      motionQuery.removeEventListener('change', updateCapability);
      window.removeEventListener('scroll', clearCachedRect);
      window.removeEventListener('resize', clearCachedRect);
      gsap.killTweensOf(tiltNode);
      quickTiltRef.current = null;
    };
  }, [resetGlowAndTilt]);

  // Reset tilt gracefully whenever interactive iframe scrolling is enabled
  useEffect(() => {
    if (!isInteractive) return;
    resetGlowAndTilt();
    onHoverCard?.(null);
  }, [isInteractive, onHoverCard, resetGlowAndTilt]);

  // Progressive viewport observer: pauses float animation when off-screen
  useEffect(() => {
    const node = cardRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        setInViewportActive(Boolean(entry?.isIntersecting));
      },
      { rootMargin: '120px 0px', threshold: 0.01 }
    );

    visibilityObserver.observe(node);
    return () => visibilityObserver.disconnect();
  }, []);

  // Lazy-load external website iframes only when explicitly activated (if a snapshot exists) or when scrolled near (if no snapshot exists)
  useEffect(() => {
    if (isInternal || isOkBakeryLive || !canTryLiveEmbed || inViewNear) return;
    if (hasStaticPreview && !liveEmbedActive) return;

    const node = cardRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInViewNear(true);
          observer.disconnect();
        }
      },
      { rootMargin: '450px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [
    isInternal,
    isOkBakeryLive,
    canTryLiveEmbed,
    hasStaticPreview,
    liveEmbedActive,
    inViewNear,
  ]);

  useEffect(() => {
    if (isInternal || isOkBakeryLive || !canTryLiveEmbed || !project.url) return;
    if (hasStaticPreview && !liveEmbedActive) return;
    if (!hasStaticPreview && !inViewNear) return;

    const isHttpUnderHttps =
      typeof window !== 'undefined' &&
      window.location.protocol === 'https:' &&
      project.url.startsWith('http://');

    if (isHttpUnderHttps) {
      const frame = window.requestAnimationFrame(() => {
        setPreviewState('blocked-http');
      });
      return () => window.cancelAnimationFrame(frame);
    }

    const startFrame = window.requestAnimationFrame(() => {
      setPreviewState('loading');
    });

    const timeout = window.setTimeout(() => {
      if (previewStateRef.current !== 'loading') return;
      // Gracefully return to the crisp snapshot instead of trapping the user on an error screen
      if (hasStaticPreview) {
        setLiveEmbedActive(false);
        setIsInteractive(false);
        setPreviewState('idle');
      } else {
        setPreviewState('timeout');
      }
    }, 18000);

    return () => {
      window.cancelAnimationFrame(startFrame);
      window.clearTimeout(timeout);
    };
  }, [
    isInternal,
    isOkBakeryLive,
    canTryLiveEmbed,
    hasStaticPreview,
    liveEmbedActive,
    inViewNear,
    project.url,
    iframeKey,
  ]);

  // Release iframe scroll capture when clicking outside card or pressing Escape
  useEffect(() => {
    if (!isInteractive) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (cardRef.current && !cardRef.current.contains(event.target as Node)) {
        setIsInteractive(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsInteractive(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isInteractive]);

  const handleReload = () => {
    if (previewState === 'blocked-http') return;
    setPreviewState('loading');
    setIframeKey((key) => key + 1);
  };

  const updatePointerEffect = useCallback((clientX: number, clientY: number) => {
    const panelNode = panelRef.current;
    const refRectNode = panelNode ?? measureRef.current ?? tiltLayerRef.current;
    if (!refRectNode || !quickTiltRef.current) return;

    const rect = panelRectRef.current ?? refRectNode.getBoundingClientRect();
    panelRectRef.current = rect;
    if (rect.width <= 0 || rect.height <= 0) return;

    // Clamp relative coordinates gently so edges remain rock-steady
    const px = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    const py = Math.min(1, Math.max(0, (clientY - rect.top) / rect.height));
    const nx = px * 2 - 1;
    const ny = py * 2 - 1;

    const isTablet = window.innerWidth < 1024;
    const maxTilt = isTablet ? 3.2 : 5.6;

    quickTiltRef.current.rotY(nx * maxTilt);
    quickTiltRef.current.rotX(-ny * maxTilt);

    if (panelNode) {
      panelNode.style.setProperty('--glow-x', `${(px * 100).toFixed(1)}%`);
      panelNode.style.setProperty('--glow-y', `${(py * 100).toFixed(1)}%`);
      panelNode.style.setProperty('--parallax-x', (nx * 4.5).toFixed(2));
      panelNode.style.setProperty('--parallax-y', (ny * 3.5).toFixed(2));
    }
  }, []);

  const handlePointerEnter = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!canHoverRef.current || isInteractive) return;
    onHoverCard?.(index);

    const tiltNode = tiltLayerRef.current;
    if (tiltNode) {
      tiltNode.dataset.tilting = 'true';
    }

    const panelNode = panelRef.current;
    const isTablet = window.innerWidth < 1024;
    if (panelNode) {
      panelRectRef.current = panelNode.getBoundingClientRect();
      panelNode.dataset.hovered = 'true';
      panelNode.style.setProperty('--glow-opacity', '1');
      panelNode.style.setProperty('--depth-z', isTablet ? '8' : '14');
    }

    if (quickTiltRef.current) {
      quickTiltRef.current.z(isTablet ? 16 : 30);
      quickTiltRef.current.scale(isTablet ? 1.012 : 1.022);
    }

    // Seed glow position immediately at cursor entry so it never jumps from the center
    updatePointerEffect(event.clientX, event.clientY);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!canHoverRef.current || isInteractive) return;
    updatePointerEffect(event.clientX, event.clientY);
  };

  const handlePointerLeave = () => {
    onHoverCard?.(null);
    resetGlowAndTilt();
  };

  const floatPaused = !inViewportActive || isInteractive;
  const floatStyle = {
    '--float-duration': `${FLOAT_DURATIONS[index % FLOAT_DURATIONS.length]}s`,
    '--float-delay': `${FLOAT_DELAYS[index % FLOAT_DELAYS.length]}s`,
  } as React.CSSProperties;

  return (
    <motion.article
      ref={cardRef}
      initial={{ y: 20, scale: 0.985 }}
      whileInView={{ y: 0, scale: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{
        duration: 0.55,
        delay: Math.min(index * 0.04, 0.16),
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group truenet-work-perspective"
    >
      {/* Neighbor repulsion wrapper controlled directly via GSAP (zero re-renders) */}
      <div ref={setRepulsionNode}>
        {/* Continuous gentle floating wrapper (pauses offscreen & during interactive scrolling) */}
        <div
          ref={floatLayerRef}
          data-float-paused={floatPaused ? 'true' : 'false'}
          style={floatStyle}
          className="truenet-card-float-layer"
        >
          {/* Interactive 3D tilt, lift & electric-blue glow wrapper */}
          <div
            ref={tiltLayerRef}
            onPointerEnter={handlePointerEnter}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            className="truenet-card-tilt-layer"
          >
            {/* Soft Background Panel + Embedded Browser Frame (EXACT existing design) */}
            <div
              ref={panelRef}
              data-hovered="false"
              className="truenet-card-panel-glow relative overflow-hidden rounded-[20px] border border-[#E5E7EB] bg-white px-2.5 pt-3 shadow-[0_12px_32px_-24px_rgba(17,24,39,0.16)] sm:rounded-[24px] sm:px-4 sm:pt-4 lg:px-5 lg:pt-4"
            >
              {/* Cursor-tracked electric-blue ambient bloom across the card panel */}
              <div
                aria-hidden="true"
                className="truenet-card-glow pointer-events-none absolute inset-0 z-0"
              />

              {/* Subtle concentric architectural arc matching reference blueprint in TrueNet blue */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 left-1/2 h-[220px] w-[115%] -translate-x-1/2 rounded-[100%] border border-[#2563EB]/[0.09]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-8 left-1/2 h-[150px] w-[88%] -translate-x-1/2 rounded-[100%] bg-gradient-to-b from-[#DBEAFE]/40 to-transparent"
              />

              {/* Top Bar inside Soft Panel: Number (left) & Badge (right) */}
              <div
                style={{ '--depth-strength': '0.55' } as React.CSSProperties}
                className="truenet-card-depth-item relative z-10 mb-2.5 flex items-center justify-between gap-3 sm:mb-3"
              >
                <span className="font-display text-xl font-light tracking-[-0.04em] tabular-nums text-[#64748B] transition-colors duration-300 group-hover:text-[#2563EB] sm:text-2xl">
                  {project.number}
                </span>

                {isInternal ? (
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-[#2563EB]/20 bg-[#DBEAFE] px-2.5 py-1 font-mono text-[10px] font-medium tracking-[0.06em] text-[#1D4ED8] uppercase whitespace-nowrap shrink-0">
                    <Layers className="h-3 w-3" />
                    INTERNAL PRODUCT
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-[#111827] px-2.5 py-1 font-mono text-[10px] font-medium tracking-[0.08em] text-white uppercase whitespace-nowrap shrink-0">
                    <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#60A5FA] opacity-75" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#3B82F6]" />
                    </span>
                    LIVE SITE
                  </span>
                )}
              </div>

              {/* Browser Mockup Container */}
              <div
                style={{ '--depth-strength': '1' } as React.CSSProperties}
                className={`truenet-card-depth-item relative z-10 overflow-hidden rounded-t-xl border border-b-0 bg-white shadow-[0_-4px_20px_-12px_rgba(17,24,39,0.08),0_16px_40px_-24px_rgba(37,99,235,0.12)] transition-[border-color,box-shadow] duration-300 ${
                  isInteractive
                    ? 'border-[#2563EB]/50 ring-2 ring-[#2563EB]/15'
                    : 'border-[#E5E7EB] group-hover:border-[#2563EB]/35 group-hover:shadow-[0_-6px_26px_-12px_rgba(37,99,235,0.2),0_20px_46px_-22px_rgba(37,99,235,0.24)]'
                }`}
              >
                {/* Browser Header Chrome */}
                <div className="flex h-9 items-center justify-between gap-3 border-b border-[#E5E7EB] bg-[#F5F7FA]/90 px-3 sm:h-10 sm:px-4">
                  {/* Three small window dots */}
                  <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                    <span className="h-2 w-2 rounded-full bg-[#CBD5E1] transition-colors group-hover:bg-[#94A3B8]" />
                    <span className="h-2 w-2 rounded-full bg-[#DBEAFE] transition-colors group-hover:bg-[#60A5FA]" />
                    <span className="h-2 w-2 rounded-full bg-[#E5E7EB] transition-colors group-hover:bg-[#2563EB]" />
                  </div>

                  {/* Domain Label */}
                  <div className="flex min-w-0 items-center justify-center gap-1.5 truncate text-[11px] font-medium text-[#64748B] sm:text-xs">
                    {isInternal ? (
                      <Layers className="h-3 w-3 shrink-0 text-[#2563EB]" aria-hidden="true" />
                    ) : (
                      <Lock className="h-3 w-3 shrink-0 text-[#64748B]" aria-hidden="true" />
                    )}
                    <span className="truncate">
                      {isInternal ? 'RepairHubs-Pro · Internal App' : project.domain}
                    </span>
                  </div>

                  {/* Right Control: Scroll Inside Toggle / Live Preview Link */}
                  {isInternal ? (
                    <div className="flex items-center gap-1 shrink-0 font-mono text-[9px] tracking-[0.06em] text-[#64748B] uppercase sm:text-[10px]">
                      <ArrowUpDown className="h-3 w-3 text-[#2563EB]" />
                      <span className="hidden sm:inline">Scroll Inside</span>
                    </div>
                  ) : hasStaticPreview && !liveEmbedActive ? (
                    <button
                      type="button"
                      onClick={handleStepScroll}
                      className="inline-flex items-center gap-1 shrink-0 rounded px-1.5 py-0.5 font-mono text-[9px] tracking-[0.06em] text-[#64748B] uppercase transition-colors hover:bg-[#DBEAFE]/60 hover:text-[#1D4ED8] sm:text-[10px]"
                    >
                      <ArrowUpDown className="h-3 w-3 text-[#2563EB]" />
                      <span className="hidden sm:inline">
                        {atBottom ? 'Back to Top' : 'Scroll Inside'}
                      </span>
                    </button>
                  ) : hasStaticPreview && canTryLiveEmbed && liveEmbedActive ? (
                    <button
                      type="button"
                      onClick={() => {
                        setLiveEmbedActive(false);
                        setIsInteractive(false);
                        setPreviewState('idle');
                      }}
                      className="inline-flex items-center gap-1 shrink-0 rounded bg-[#2563EB] px-1.5 py-0.5 font-mono text-[9px] tracking-[0.06em] text-white uppercase transition-colors sm:text-[10px]"
                    >
                      <ArrowUpDown className="h-3 w-3" />
                      <span className="hidden sm:inline">Done</span>
                    </button>
                  ) : previewState === 'loaded' ? (
                    <button
                      type="button"
                      onClick={() => setIsInteractive((prev) => !prev)}
                      className={`inline-flex items-center gap-1 shrink-0 rounded px-1.5 py-0.5 font-mono text-[9px] tracking-[0.06em] uppercase transition-colors sm:text-[10px] ${
                        isInteractive
                          ? 'bg-[#2563EB] text-white'
                          : 'text-[#64748B] hover:bg-[#DBEAFE]/60 hover:text-[#1D4ED8]'
                      }`}
                    >
                      <ArrowUpDown className="h-3 w-3" />
                      <span className="hidden sm:inline">
                        {isInteractive ? 'Done' : 'Scroll Inside'}
                      </span>
                    </button>
                  ) : (
                    <div className="flex items-center gap-1 shrink-0 font-mono text-[9px] tracking-[0.06em] text-[#64748B] uppercase sm:text-[10px]">
                      <ArrowUpDown className="h-3 w-3 text-[#2563EB]" />
                      <span className="hidden sm:inline">Scroll Inside</span>
                    </div>
                  )}
                </div>

                {/* Embedded Website Preview Area */}
                <div className="relative h-[220px] w-full overflow-hidden bg-white sm:h-[300px] lg:h-[360px]">
                  {isInternal ? (
                    <div className="truenet-browser-scroll h-full w-full overflow-y-auto overflow-x-hidden overscroll-y-auto">
                      <RepairHubsPreview />
                    </div>
                  ) : hasStaticPreview && project.previewImage && !liveEmbedActive ? (
                    <div className="group/preview relative h-full w-full bg-white">
                      {/* Immediately scrollable full-page real website preview */}
                      <div
                        ref={scrollPaneRef}
                        onScroll={handleSnapshotScroll}
                        className="truenet-browser-scroll h-full w-full overflow-y-auto overflow-x-hidden overscroll-y-auto scroll-smooth bg-white"
                      >
                        <Image
                          src={project.previewImage}
                          alt={
                            project.imageAlt ||
                            `Full scrollable homepage preview of ${project.title}`
                          }
                          width={project.previewWidth ?? 1000}
                          height={project.previewHeight ?? 3600}
                          sizes="(max-width: 768px) 100vw, 768px"
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="block h-auto w-full select-none"
                        />
                      </div>

                      {/* Pinned bottom controls stay visible while the website scrolls smoothly underneath */}
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-end gap-2 bg-gradient-to-t from-[#111827]/22 via-transparent to-transparent p-3">
                        <button
                          type="button"
                          onClick={handleStepScroll}
                          aria-label={
                            atBottom
                              ? `Scroll ${project.title} preview back to top`
                              : `Scroll down inside ${project.title} preview`
                          }
                          className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full border border-[#E5E7EB] bg-white/95 px-3 py-1.5 text-[11px] font-medium text-[#111827] shadow-sm transition-all duration-200 hover:border-[#2563EB]/40 hover:bg-[#2563EB] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                        >
                          {atBottom ? (
                            <>
                              <ArrowUp className="h-3.5 w-3.5" />
                              Top
                            </>
                          ) : (
                            <>
                              <ArrowDown className="h-3.5 w-3.5" />
                              Scroll
                            </>
                          )}
                        </button>
                        {canTryLiveEmbed && (
                          <button
                            type="button"
                            onClick={() => {
                              setLiveEmbedActive(true);
                              setIsInteractive(true);
                            }}
                            className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full border border-[#E5E7EB] bg-white/95 px-3 py-1.5 text-[11px] font-medium text-[#111827] shadow-sm transition-all duration-200 hover:border-[#2563EB]/40 hover:bg-[#2563EB] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                          >
                            <MousePointerClick className="h-3.5 w-3.5" />
                            Live site
                          </button>
                        )}
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${project.title} live website in a new tab`}
                          className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full border border-[#E5E7EB] bg-white/95 px-3 py-1.5 text-[11px] font-medium text-[#111827] shadow-sm transition-all duration-200 hover:border-[#2563EB]/40 hover:bg-[#2563EB] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          Visit
                        </a>
                      </div>
                    </div>
                  ) : hasStaticPreview && project.previewImage && liveEmbedActive ? (
                    isOkBakeryLive ? (
                      <OkBakeryLivePreview />
                    ) : (
                    <>
                      {/* Snapshot stays softly visible behind until the live iframe finishes loading */}
                      <div
                        className={`absolute inset-0 z-10 overflow-hidden bg-white transition-opacity duration-500 ease-out ${
                          previewState === 'loaded'
                            ? 'pointer-events-none opacity-0'
                            : 'opacity-100'
                        }`}
                      >
                        <Image
                          src={project.previewImage}
                          alt={
                            project.imageAlt ||
                            `Live homepage preview of ${project.title}`
                          }
                          width={project.previewWidth ?? 1000}
                          height={project.previewHeight ?? 3600}
                          sizes="(max-width: 768px) 100vw, 768px"
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="block h-auto w-full"
                        />
                        <div className="absolute right-3 bottom-3 rounded-full border border-[#E5E7EB] bg-white/95 px-3 py-1.5 text-[11px] font-medium text-[#2563EB] shadow-sm">
                          Loading live interactive site...
                        </div>
                      </div>

                      <iframe
                        key={`${project.id}-live-${iframeKey}`}
                        src={project.url}
                        title={`${project.title} live website preview`}
                        loading="eager"
                        referrerPolicy="no-referrer"
                        sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
                        onLoad={() => setPreviewState('loaded')}
                        onError={() => {
                          setLiveEmbedActive(false);
                          setIsInteractive(false);
                          setPreviewState('idle');
                        }}
                        className={`h-full w-full border-0 bg-white transition-opacity duration-500 ease-out ${
                          previewState === 'loaded' ? 'opacity-100' : 'opacity-0'
                        } ${isInteractive ? 'pointer-events-auto' : 'pointer-events-none'}`}
                      />
                    </>
                    )
                  ) : previewState === 'blocked-http' ? (
                    <PreviewPoster project={project} mode="blocked-http" />
                  ) : previewState === 'timeout' ? (
                    <PreviewPoster
                      project={project}
                      mode="timeout"
                      onRetry={handleReload}
                    />
                  ) : (
                    <>
                      {/* Instant architectural poster rendered immediately with zero spinners or blank white space */}
                      <div
                        className={`absolute inset-0 z-10 transition-opacity duration-500 ease-out ${
                          previewState === 'loaded'
                            ? 'pointer-events-none opacity-0'
                            : 'opacity-100'
                        }`}
                      >
                        <PreviewPoster project={project} mode="ready" />
                      </div>

                      {/* Live Website Iframe — stays mounted permanently once triggered, fades in smoothly */}
                      {inViewNear && (
                        <iframe
                          key={`${project.id}-${iframeKey}`}
                          src={project.url}
                          title={`${project.title} live website preview`}
                          loading={index === 0 ? 'eager' : 'lazy'}
                          referrerPolicy="no-referrer"
                          sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
                          onLoad={() => setPreviewState('loaded')}
                          onError={() => setPreviewState('timeout')}
                          className={`h-full w-full border-0 bg-white transition-opacity duration-500 ease-out ${
                            previewState === 'loaded' ? 'opacity-100' : 'opacity-0'
                          } ${isInteractive ? 'pointer-events-auto' : 'pointer-events-none'}`}
                        />
                      )}

                      {/* Transparent scroll-guard overlay prevents accidental page scroll hijacking until clicked */}
                      {previewState === 'loaded' && !isInteractive && (
                        <button
                          type="button"
                          aria-label={`Activate interactive scrolling inside ${project.title}`}
                          onClick={() => setIsInteractive(true)}
                          className="group/guard absolute inset-0 z-20 flex items-end justify-end p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#2563EB]"
                        >
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E7EB] bg-white/95 px-3 py-1.5 text-[11px] font-medium text-[#111827] shadow-sm transition-all duration-200 group-hover/guard:border-[#2563EB]/40 group-hover/guard:bg-[#2563EB] group-hover/guard:text-white">
                            <MousePointerClick className="h-3.5 w-3.5" />
                            Click to scroll inside
                          </span>
                        </button>
                      )}
                    </>
                  )}
                </div>
              </div>

              {/* Cursor-tracked specular sheen & electric-blue rim spotlight hovering over the panel edge */}
              <div
                aria-hidden="true"
                className="truenet-card-glow-sheen pointer-events-none absolute inset-0 z-30"
              />
              <div
                aria-hidden="true"
                className="truenet-card-glow-border pointer-events-none absolute inset-0 z-30"
              />
            </div>

            {/* Project Details Below Browser Preview (Exact Reference Layout) */}
            <div className="mt-4 flex items-start justify-between gap-4 sm:mt-5">
              <div className="min-w-0 flex-1">
                <p className="text-[10px] font-semibold tracking-[0.12em] text-[#2563EB] uppercase sm:text-[11px]">
                  {isInternal
                    ? `INTERNAL PRODUCT / ${project.category}`
                    : `CLIENT WEBSITE / ${project.category}`}
                </p>

                <h3 className="mt-1.5 font-display text-xl font-bold tracking-[-0.025em] text-[#111827] transition-colors duration-200 group-hover:text-[#2563EB] sm:text-2xl lg:text-[1.65rem]">
                  {project.title}
                </h3>

                <p className="mt-1.5 max-w-xl text-sm leading-[1.6] text-[#64748B]">
                  {project.description}
                </p>

                <div className="mt-3">
                  {isInternal ? (
                    <button
                      type="button"
                      onClick={() => onRequestDemo?.(project.title)}
                      className="group/link inline-flex min-h-[36px] items-center gap-1.5 border-b border-[#111827] pb-0.5 text-xs font-semibold text-[#111827] transition-colors hover:border-[#2563EB] hover:text-[#2563EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-4 sm:text-sm"
                    >
                      {t.ourWork.requestWalkthrough}
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                    </button>
                  ) : (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/link inline-flex min-h-[36px] items-center gap-1.5 border-b border-[#111827] pb-0.5 text-xs font-semibold text-[#111827] transition-colors hover:border-[#2563EB] hover:text-[#2563EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-4 sm:text-sm"
                    >
                      {t.ourWork.viewLive}
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                    </a>
                  )}
                </div>
              </div>

              {/* Circular Arrow Action Button on Right */}
              {isInternal ? (
                <button
                  type="button"
                  aria-label={`Request walkthrough for ${project.title}`}
                  onClick={() => onRequestDemo?.(project.title)}
                  className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full liquid-glass-btn-secondary text-[#111827] hover:text-[#2563EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 sm:h-11 sm:w-11"
                >
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              ) : (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${project.title} live website in a new tab`}
                  className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full liquid-glass-btn-secondary text-[#111827] hover:text-[#2563EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 sm:h-11 sm:w-11"
                >
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default memo(WorkProjectCardComponent);
