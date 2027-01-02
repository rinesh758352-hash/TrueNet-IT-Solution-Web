'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Check, ExternalLink, Lock, X } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '@/lib/site-data';
import dynamic from 'next/dynamic';
import { useLanguage } from '@/components/LanguageProvider';

const RepairHubsPreview = dynamic(
  () => import('@/components/RepairHubsPreview'),
  { ssr: true }
);

const FILTER_OPTIONS = [
  'All',
  'E-Commerce',
  'Automotive',
  'Travel & Mobility',
  'Custom SaaS',
] as const;
type FilterOption = (typeof FILTER_OPTIONS)[number];

type ProjectsSectionProps = {
  onSelectProjectInquiry: (projectTitle: string) => void;
};

export default function ProjectsSection({
  onSelectProjectInquiry,
}: ProjectsSectionProps) {
  const { t } = useLanguage();
  const [selectedFilter, setSelectedFilter] = useState<FilterOption>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const visibleProjects =
    selectedFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedFilter);

  useEffect(() => {
    if (!activeProject) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeProject]);

  return (
    <section id="work" className="bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Centered Header + Interactive Filter Controls */}
        <div className="flex flex-col items-center gap-7 border-b border-[#E5E7EB] pb-10 text-center">
          <div className="mx-auto max-w-2xl">
            <p className="mb-3 font-mono text-xs tabular-nums text-[#2563EB]">
              {t.projects.eyebrow}
            </p>
            <h2 className="font-display text-[clamp(2rem,3.6vw,3.15rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#111827]">
              {t.projects.heading}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-[1.65] text-[#64748B]">
              {t.projects.subtitle}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter featured projects"
            className="inline-flex w-fit max-w-full flex-wrap items-center justify-center gap-1 rounded-2xl border border-[#E2E8F0]/90 bg-[#F8FAFC]/90 p-1.5 shadow-[0_8px_28px_-20px_rgba(15,23,42,0.16)] lg:rounded-full"
          >
            {FILTER_OPTIONS.map((option) => {
              const isSelected = selectedFilter === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedFilter(option)}
                  className={`relative min-h-[38px] shrink-0 rounded-xl px-4 py-1.5 text-xs font-medium whitespace-nowrap transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] lg:rounded-full ${
                    isSelected
                      ? 'text-white'
                      : 'text-[#475569] hover:bg-white/90 hover:text-[#0F172A]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="featured-work-filter-pill"
                      transition={{
                        type: 'spring',
                        stiffness: 420,
                        damping: 36,
                      }}
                      className="absolute inset-0 rounded-xl liquid-glass-pill-active lg:rounded-full"
                    />
                  )}
                  <span className="relative z-10">{option}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Large Editorial Project Previews */}
        <div className="mt-14 space-y-16 lg:space-y-24">
          <AnimatePresence mode="popLayout" initial={false}>
            {visibleProjects.map((project, index) => {
              const isReversed = index % 2 === 1;
              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
                >
                  {/* Large Project Showcase Frame */}
                  <div
                    className={`group relative aspect-[4/3] w-full overflow-hidden rounded-[2rem] border border-[#E5E7EB] bg-[#F5F7FA] shadow-[0_20px_50px_-28px_rgba(15,23,42,0.16)] lg:col-span-7 ${
                      isReversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    {/* Minimal browser header strip for authentic live case study framing */}
                    <div className="flex h-9 items-center justify-between border-b border-[#E5E7EB] bg-white/95 px-4">
                      <div className="flex items-center gap-1.5" aria-hidden="true">
                        <span className="h-2 w-2 rounded-full bg-[#CBD5E1]" />
                        <span className="h-2 w-2 rounded-full bg-[#DBEAFE]" />
                        <span className="h-2 w-2 rounded-full bg-[#E5E7EB]" />
                      </div>
                      <span className="flex items-center gap-1.5 truncate text-[11px] font-medium text-[#64748B]">
                        <Lock className="h-3 w-3 text-[#64748B]" aria-hidden="true" />
                        {project.domain ?? 'RepairHubs-Pro · Internal SaaS'}
                      </span>
                      <span className="w-8" aria-hidden="true" />
                    </div>

                    {project.isInternalPreview ? (
                      <div className="truenet-browser-scroll h-[calc(100%-2.25rem)] w-full overflow-y-auto overflow-x-hidden overscroll-y-auto bg-white">
                        <RepairHubsPreview />
                      </div>
                    ) : project.image ? (
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        aria-label={`View case study details for ${project.title}`}
                        className="relative block h-[calc(100%-2.25rem)] w-full overflow-hidden bg-white text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#2563EB]"
                      >
                        <Image
                          src={project.image}
                          alt={project.imageAlt}
                          fill
                          loading="lazy"
                          decoding="async"
                          sizes="(max-width: 1024px) 100vw, 56vw"
                          referrerPolicy="no-referrer"
                          className={`object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] ${
                            project.imagePosition ?? 'object-top'
                          }`}
                        />
                      </button>
                    ) : null}
                  </div>

                  {/* Editorial Project Description */}
                  <div
                    className={`lg:col-span-5 ${
                      isReversed ? 'lg:order-1 lg:pr-4' : 'lg:order-2 lg:pl-4'
                    }`}
                  >
                    <p className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#64748B]">
                      <span className="font-mono tabular-nums text-[#2563EB]">
                        0{PROJECTS.findIndex((p) => p.id === project.id) + 1}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{project.category}</span>
                    </p>

                    <h3 className="mt-4 font-display text-3xl font-bold tracking-[-0.028em] text-[#111827] lg:text-[2.2rem]">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-xs text-[#64748B]">
                      {project.discipline}
                    </p>

                    <p className="mt-5 text-[15px] leading-[1.7] text-[#64748B]">
                      {project.summary}
                    </p>

                    <div className="mt-7 flex flex-wrap items-center gap-5 border-t border-[#E5E7EB] pt-6">
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="group inline-flex min-h-[44px] items-center gap-2.5 rounded-sm text-sm font-medium text-[#111827] transition-colors hover:text-[#2563EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-4"
                      >
                        {t.projects.exploreCta}
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#E5E7EB] transition-all duration-200 group-hover:border-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white">
                          <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </button>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full liquid-glass-btn-secondary px-4 py-1.5 text-xs font-medium text-[#111827] hover:text-[#2563EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                        >
                          {t.projects.liveCta}
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* Project Case Study Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/40 p-4 backdrop-blur-sm sm:p-6"
            onClick={() => setActiveProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[#E5E7EB] bg-white shadow-[0_32px_90px_-24px_rgba(17,24,39,0.28)]"
            >
              <button
                type="button"
                aria-label="Close project preview"
                onClick={() => setActiveProject(null)}
                className="sticky top-4 float-right mr-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E5E7EB] bg-white/95 text-[#111827] shadow-sm backdrop-blur-sm transition-colors hover:bg-[#F5F7FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F5F7FA] clear-both -mt-14">
                {activeProject.isInternalPreview ? (
                  <div className="truenet-browser-scroll h-full w-full overflow-y-auto overflow-x-hidden bg-white pt-4">
                    <RepairHubsPreview />
                  </div>
                ) : activeProject.image ? (
                  <Image
                    src={activeProject.image}
                    alt={activeProject.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 768px"
                    referrerPolicy="no-referrer"
                    className={`object-cover ${
                      activeProject.imagePosition ?? 'object-top'
                    }`}
                  />
                ) : null}
              </div>

              <div className="p-7 sm:p-10">
                <p className="flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
                  <span className="text-[#2563EB] font-medium">
                    {activeProject.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeProject.discipline}</span>
                </p>

                <h3
                  id="project-modal-title"
                  className="mt-2 font-display text-2xl font-bold tracking-[-0.025em] text-[#111827] sm:text-3xl"
                >
                  {activeProject.title}
                </h3>

                <p className="mt-4 text-sm leading-[1.7] text-[#64748B] sm:text-[15px]">
                  {activeProject.overview}
                </p>

                <div className="mt-7 grid gap-6 border-t border-[#E5E7EB] pt-6 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-semibold text-[#111827]">
                      {t.projects.scopeTitle}
                    </p>
                    <ul className="mt-3 space-y-2.5">
                      {activeProject.scope.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[#111827]"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-[#111827]">
                      {t.projects.approachTitle}
                    </p>
                    <p className="mt-3 text-sm leading-[1.68] text-[#64748B]">
                      {activeProject.approach}
                    </p>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#E5E7EB] pt-6">
                  <button
                    type="button"
                    onClick={() => {
                      const projectTitle = activeProject.title;
                      setActiveProject(null);
                      onSelectProjectInquiry(projectTitle);
                    }}
                    className="inline-flex min-h-[46px] items-center justify-center rounded-full liquid-glass-btn-primary px-6 py-2.5 text-sm font-medium text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
                  >
                    {t.projects.startSimilarCta}
                  </button>
                  {activeProject.liveUrl && (
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-full liquid-glass-btn-secondary px-5 py-2.5 text-sm font-medium text-[#111827] hover:text-[#2563EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                    >
                      {t.projects.liveCta}
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setActiveProject(null)}
                    className="inline-flex min-h-[46px] items-center justify-center rounded-full liquid-glass-btn-secondary px-6 py-2.5 text-sm font-medium text-[#111827] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                  >
                    {t.projects.closeCta}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
