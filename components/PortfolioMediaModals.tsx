'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight,
  Pause,
  Play,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  isSafeHttpOrRelativeUrl,
  parseEmbedVideoUrl,
  type WorkProject,
} from '@/lib/our-work-data';

type VideoModalProps = {
  project: WorkProject | null;
  onClose: () => void;
};

export function PortfolioVideoModal({ project, onClose }: VideoModalProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);

  const videoInfo = parseEmbedVideoUrl(project?.videoUrl);

  useEffect(() => {
    if (!project) return;
    const videoEl = videoRef.current;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = prevOverflow;
      if (videoEl) {
        videoEl.pause();
        videoEl.currentTime = 0;
      }
    };
  }, [project, onClose]);

  const handleTogglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      void vid.play();
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const handleToggleMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setIsMuted(vid.muted);
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="video-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/75 p-4 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-[420px] flex-col overflow-hidden rounded-[24px] border border-white/15 bg-[#111827] text-white shadow-[0_32px_90px_-20px_rgba(0,0,0,0.65)]"
          >
            {/* Top close bar */}
            <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3">
              <div className="min-w-0">
                <p className="truncate text-[10px] font-semibold tracking-[0.12em] text-[#93C5FD] uppercase">
                  {project.category}
                </p>
                <h3
                  id="video-modal-title"
                  className="truncate font-display text-sm font-bold text-white"
                >
                  {project.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close video preview"
                onClick={onClose}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Vertical 9:16 Video Player */}
            <div className="relative aspect-[9/16] max-h-[70vh] w-full bg-black">
              {videoInfo.kind === 'direct' && (
                <>
                  <video
                    ref={videoRef}
                    src={videoInfo.src}
                    poster={
                      isSafeHttpOrRelativeUrl(project.thumbnailUrl)
                        ? project.thumbnailUrl
                        : undefined
                    }
                    playsInline
                    autoPlay
                    muted={isMuted}
                    loop
                    onPlay={() => setIsPlaying(true)}
                    onPause={() => setIsPlaying(false)}
                    onClick={handleTogglePlay}
                    className="h-full w-full cursor-pointer object-contain"
                  />
                  {/* Custom playback controls */}
                  <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-gradient-to-t from-black/75 via-black/30 to-transparent px-4 pt-8 pb-4">
                    <button
                      type="button"
                      onClick={handleTogglePlay}
                      aria-label={isPlaying ? 'Pause video' : 'Play video'}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#111827] shadow-sm transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA]"
                    >
                      {isPlaying ? (
                        <Pause className="h-4 w-4" />
                      ) : (
                        <Play className="h-4 w-4 translate-x-0.5" />
                      )}
                    </button>

                    <div className="flex items-center gap-2">
                      {project.duration && (
                        <span className="rounded-md bg-black/50 px-2 py-1 font-mono text-[10px] text-white/90">
                          {project.duration}
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={handleToggleMute}
                        aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/55 text-white transition-colors hover:bg-black/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA]"
                      >
                        {isMuted ? (
                          <VolumeX className="h-4 w-4" />
                        ) : (
                          <Volume2 className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </div>
                </>
              )}

              {(videoInfo.kind === 'youtube' || videoInfo.kind === 'vimeo') && (
                <iframe
                  src={videoInfo.src}
                  title={project.title}
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                  referrerPolicy="no-referrer"
                  className="h-full w-full border-0"
                />
              )}

              {videoInfo.kind === 'invalid' && (
                <div className="flex h-full w-full items-center justify-center p-6 text-center text-sm text-white/75">
                  No playable video URL is configured for this reel yet.
                </div>
              )}
            </div>

            {project.description && (
              <div className="border-t border-white/10 px-4 py-3">
                <p className="text-xs leading-[1.6] text-white/80">
                  {project.description}
                </p>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

type ImageModalProps = {
  project: WorkProject | null;
  onClose: () => void;
};

export function PortfolioImageModal({ project, onClose }: ImageModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [project, onClose]);

  const hasSafeImage = isSafeHttpOrRelativeUrl(project?.thumbnailUrl);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="image-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/70 p-4 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-[24px] border border-[#E5E7EB] bg-white shadow-[0_32px_90px_-20px_rgba(17,24,39,0.35)]"
          >
            <button
              type="button"
              aria-label="Close creative preview"
              onClick={onClose}
              className="sticky top-4 z-10 float-right mr-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E5E7EB] bg-white/95 text-[#111827] shadow-sm transition-colors hover:bg-[#F5F7FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="clear-both -mt-14 relative aspect-[4/3] w-full overflow-hidden bg-[#F5F7FA] sm:aspect-[16/10]">
              {hasSafeImage && project.thumbnailUrl ? (
                project.thumbnailUrl.startsWith('data:') ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={project.thumbnailUrl}
                    alt={project.imageAlt || project.title}
                    className={`h-full w-full object-cover ${
                      project.imagePosition ?? 'object-center'
                    }`}
                  />
                ) : (
                  <Image
                    src={project.thumbnailUrl}
                    alt={project.imageAlt || project.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 896px"
                    referrerPolicy="no-referrer"
                    unoptimized={project.thumbnailUrl.startsWith('http')}
                    className={`object-cover ${
                      project.id === 'branding-the-dessert-boxx'
                        ? 'scale-[1.15] object-[18%_76%]'
                        : project.imagePosition ?? 'object-center'
                    }`}
                  />
                )
              ) : (
                <div className="flex h-full w-full items-center justify-center text-sm text-[#64748B]">
                  No preview image available
                </div>
              )}
            </div>

            <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-end sm:justify-between sm:p-8">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-semibold tracking-[0.12em] text-[#2563EB] uppercase">
                    {project.category}
                  </span>
                  {project.campaignPlatform && (
                    <span className="rounded-md bg-[#DBEAFE] px-2 py-0.5 font-mono text-[10px] font-medium text-[#1D4ED8]">
                      {project.campaignPlatform}
                    </span>
                  )}
                </div>

                <h3
                  id="image-modal-title"
                  className="mt-1.5 font-display text-2xl font-bold tracking-[-0.025em] text-[#111827]"
                >
                  {project.title}
                </h3>

                {project.description && (
                  <p className="mt-2 max-w-2xl text-sm leading-[1.65] text-[#64748B]">
                    {project.description}
                  </p>
                )}
              </div>

              {project.url && isSafeHttpOrRelativeUrl(project.url) && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#2563EB] px-5 py-2 text-xs font-medium text-white transition-colors hover:bg-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
                >
                  Open Link
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
