'use client';

import { memo, useCallback, useState } from 'react';
import { MotionConfig } from 'motion/react';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import LogoCarousel from '@/components/LogoCarousel';
import ServicesSection from '@/components/ServicesSection';
import OurWorkSection from '@/components/OurWorkSection';
import ProjectsSection from '@/components/ProjectsSection';
import AboutSection from '@/components/AboutSection';
import ComparisonSection from '@/components/ComparisonSection';
import ProcessSection from '@/components/ProcessSection';
import IndustriesSection from '@/components/IndustriesSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

const MemoNavbar = memo(Navbar);
const MemoHeroSection = memo(HeroSection);
const MemoLogoCarousel = memo(LogoCarousel);
const MemoServicesSection = memo(ServicesSection);
const MemoProjectsSection = memo(ProjectsSection);
const MemoAboutSection = memo(AboutSection);
const MemoComparisonSection = memo(ComparisonSection);
const MemoProcessSection = memo(ProcessSection);
const MemoIndustriesSection = memo(IndustriesSection);
const MemoTestimonialsSection = memo(TestimonialsSection);
const MemoFooter = memo(Footer);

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

export default function AgencySiteClient() {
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
      service: 'Website Design & Development',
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
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#111827]">
        <MemoNavbar />
        <main>
          <MemoHeroSection />
          <MemoLogoCarousel />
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
        <MemoFooter />
      </div>
    </MotionConfig>
  );
}
