'use client';

import { memo, useCallback, useState, type ReactNode } from 'react';
import dynamic from 'next/dynamic';
import { MotionConfig } from 'motion/react';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import { LanguageProvider } from '@/components/LanguageProvider';

// Dynamically code-split below-the-fold sections while keeping full SSR HTML for SEO
const ServicesSection = dynamic(() => import('@/components/ServicesSection'), {
  ssr: true,
});
const ProjectsSection = dynamic(() => import('@/components/ProjectsSection'), {
  ssr: true,
});
const OurWorkSection = dynamic(() => import('@/components/OurWorkSection'), {
  ssr: true,
});
const ComparisonSection = dynamic(
  () => import('@/components/ComparisonSection'),
  { ssr: true }
);
const AboutSection = dynamic(() => import('@/components/AboutSection'), {
  ssr: true,
});
const ProcessSection = dynamic(() => import('@/components/ProcessSection'), {
  ssr: true,
});
const IndustriesSection = dynamic(
  () => import('@/components/IndustriesSection'),
  { ssr: true }
);
const TestimonialsSection = dynamic(
  () => import('@/components/TestimonialsSection'),
  { ssr: true }
);
const ContactSection = dynamic(() => import('@/components/ContactSection'), {
  ssr: true,
});

const MemoNavbar = memo(Navbar);
const MemoHeroSection = memo(HeroSection);
const MemoServicesSection = memo(ServicesSection);
const MemoProjectsSection = memo(ProjectsSection);
const MemoComparisonSection = memo(ComparisonSection);
const MemoAboutSection = memo(AboutSection);
const MemoProcessSection = memo(ProcessSection);
const MemoIndustriesSection = memo(IndustriesSection);
const MemoTestimonialsSection = memo(TestimonialsSection);

export type ContactFormValues = {
  name: string;
  phone: string;
  email: string;
  businessName: string;
  service: string;
  details: string;
};

const EMPTY_FORM: ContactFormValues = {
  name: '',
  phone: '',
  email: '',
  businessName: '',
  service: '',
  details: '',
};

type AgencySiteClientProps = {
  logoCarousel: ReactNode;
  footer: ReactNode;
};

export default function AgencySiteClient({
  logoCarousel,
  footer,
}: AgencySiteClientProps) {
  const [formValues, setFormValues] = useState<ContactFormValues>(EMPTY_FORM);
  const [resetSignal, setResetSignal] = useState(0);

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectServiceForInquiry = useCallback((serviceTitle: string) => {
    setFormValues((prev) => ({
      ...prev,
      service: serviceTitle,
      details: `I am interested in learning more about ${serviceTitle} for my business.`,
    }));
    setResetSignal((count) => count + 1);
    scrollToContact();
  }, []);

  const handleSelectProjectInquiry = useCallback((projectTitle: string) => {
    setFormValues((prev) => ({
      ...prev,
      service: 'Website Development',
      details: `I would like to discuss a project inspired by ${projectTitle}.`,
    }));
    setResetSignal((count) => count + 1);
    scrollToContact();
  }, []);

  const handleFieldChange = useCallback(
    (field: keyof ContactFormValues, value: string) => {
      setFormValues((prev) => ({ ...prev, [field]: value }));
    },
    []
  );

  const handleResetForm = useCallback(() => {
    setFormValues(EMPTY_FORM);
  }, []);

  return (
    <LanguageProvider>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen bg-white text-[#111827]">
          <MemoNavbar />
          <main>
            <MemoHeroSection />
            {logoCarousel}
            <MemoServicesSection
              onSelectServiceForInquiry={handleSelectServiceForInquiry}
            />
            <MemoProjectsSection
              onSelectProjectInquiry={handleSelectProjectInquiry}
            />
            <OurWorkSection onRequestDemo={handleSelectProjectInquiry} />
            <MemoComparisonSection />
            <MemoAboutSection />
            <MemoProcessSection />
            <MemoIndustriesSection />
            <MemoTestimonialsSection />
            <ContactSection
              values={formValues}
              resetSignal={resetSignal}
              onFieldChange={handleFieldChange}
              onResetForm={handleResetForm}
            />
          </main>
          {footer}
        </div>
      </MotionConfig>
    </LanguageProvider>
  );
}
